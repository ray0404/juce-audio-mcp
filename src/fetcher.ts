import axios from 'axios';
import * as cheerio from 'cheerio';
import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import { 
  JUCE_DOCS_BASE, 
  JUCE_TUTORIALS_BASE, 
  SITE_MASTER_PATH,
  CLASSES_HTML,
  INDEX_HTML 
} from './constants.js';

export interface ClassInfo {
  name: string;
  fullName: string;
  module: string;
  href: string;
  description: string;
  namespace?: string;
  methods?: MethodInfo[];
  baseClasses?: string[];
}

export interface MethodInfo {
  name: string;
  signature: string;
  description: string;
}

export interface ModuleInfo {
  name: string;
  fullName: string;
  description: string;
  href: string;
  classes: string[];
}

/**
 * Simple in-memory cache with TTL
 */
class TimedCache<T> {
  private cache: Map<string, { data: T; expiry: number }> = new Map();
  private ttl: number;

  constructor(ttlMs: number = 5 * 60 * 1000) { // 5 minutes default
    this.ttl = ttlMs;
  }

  get(key: string): T | undefined {
    const entry = this.cache.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiry) {
      this.cache.delete(key);
      return undefined;
    }
    return entry.data;
  }

  set(key: string, data: T): void {
    this.cache.set(key, { data, expiry: Date.now() + this.ttl });
  }

  clear(): void {
    this.cache.clear();
  }
}

// Global caches
const classIndexCache = new TimedCache<Map<string, ClassInfo>>(10 * 60 * 1000); // 10 min
const moduleCache = new TimedCache<ModuleInfo[]>(10 * 60 * 1000);
const searchCache = new TimedCache<ClassInfo[]>(2 * 60 * 1000); // 2 min
const contentCache = new TimedCache<string>(5 * 60 * 1000); // 5 min

/**
 * Retry helper with exponential backoff
 */
async function withRetry<T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delay: number = 500
): Promise<T> {
  let lastError: Error | undefined;
  
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (i < retries - 1) {
        await new Promise(r => setTimeout(r, delay * Math.pow(2, i)));
      }
    }
  }
  throw lastError;
}

/**
 * Convert class name to Doxygen href format
 * Handles namespaces like dsp::SampleBuffer -> classjuce_1_1dsp_1_1SampleBuffer
 */
export function classNameToHref(className: string): string {
  // Handle namespace separators
  const parts = className.split(/::|__|->/);
  const href = parts.map((part, idx) => {
    if (idx === 0) return part;
    return part;
  }).join('_1_1');
  
  return `classjuce_1_1${href}.html`;
}

/**
 * Convert module name to namespace href
 */
export function moduleNameToHref(moduleName: string): string {
  const name = moduleName.startsWith('juce_') ? moduleName : `juce_${moduleName}`;
  return `namespace${name}.html`;
}

/**
 * Load local class index from HTML files
 */
export function loadLocalClassIndex(): Map<string, ClassInfo> {
  const cached = classIndexCache.get('local');
  if (cached) return cached;

  const classes = new Map<string, ClassInfo>();
  
  try {
    const classesPath = resolve(SITE_MASTER_PATH, CLASSES_HTML);
    if (!existsSync(classesPath)) {
      console.warn('Local classes.html not found, using online mode');
      return classes;
    }

    const html = readFileSync(classesPath, 'utf-8');
    const $ = cheerio.load(html);

    $('a.el').each((_, el) => {
      const $el = $(el);
      const href = $el.attr('href') || '';
      const text = $el.text().trim();
      
      if (href && href.endsWith('.html') && text) {
        const match = href.match(/classjuce_1_1(.+?)\.html/);
        if (match) {
          const className = match[1].replace(/_1_1/g, '::').replace(/_/g, '::');
          const displayName = className.split('::').pop() || className;
          
          let module = guessModule(className);
          
          // Extract namespace for nested classes
          let namespace = '';
          const nsMatch = className.match(/(.*)::/);
          if (nsMatch) namespace = nsMatch[1];

          classes.set(displayName, {
            name: displayName,
            fullName: className,
            module,
            href,
            description: '',
            namespace,
            baseClasses: [],
            methods: [],
          });
        }
      }
    });
  } catch (error) {
    console.warn('Error loading local index:', error);
  }

  classIndexCache.set('local', classes);
  return classes;
}

/**
 * Load local module index from HTML files
 */
export function loadLocalModuleIndex(): ModuleInfo[] {
  const cached = moduleCache.get('local');
  if (cached) return cached;

  const moduleList: ModuleInfo[] = [];
  
  try {
    const indexPath = resolve(SITE_MASTER_PATH, INDEX_HTML);
    if (!existsSync(indexPath)) {
      console.warn('Local index.html not found');
      return moduleList;
    }

    const html = readFileSync(indexPath, 'utf-8');
    const $ = cheerio.load(html);

    $('table.juce-module-toc-table tr').each((_, row) => {
      const $row = $(row);
      const $links = $row.find('a.juce-module-toc-module-name-link');
      const $desc = $row.find('td.juce-module-toc-module-decs');
      
      if ($links.length > 0) {
        const href = $links.attr('href') || '';
        const name = $links.text().trim().replace('juce_', '');
        const desc = $desc.text().trim();
        
        moduleList.push({
          name,
          fullName: href.replace('#', ''),
          description: desc,
          href,
          classes: [],
        });
      }
    });
  } catch (error) {
    console.warn('Error loading local module index:', error);
  }

  moduleCache.set('local', moduleList);
  return moduleList;
}

/**
 * Extract methods from local class HTML
 */
export function extractMethodsFromHtml(className: string): MethodInfo[] {
  const methods: MethodInfo[] = [];
  
  try {
    const href = classNameToHref(className);
    const filePath = resolve(SITE_MASTER_PATH, href);
    
    if (existsSync(filePath)) {
      const html = readFileSync(filePath, 'utf-8');
      const $ = cheerio.load(html);
      
      // Look for method definitions in documentation
      $('a[href*="_1_1"]').each((_, el) => {
        const $el = $(el);
        const hrefAttr = $el.attr('href') || '';
        const text = $el.text().trim();
        
        // Check if it's a method (has params or is insideclass)
        if (hrefAttr.includes(className.replace(/::/g, '_1_1')) && 
            (text.includes('(') || text.includes(')'))) {
          methods.push({
            name: text.split('(')[0].trim(),
            signature: text,
            description: '',
          });
        }
      });
    }
  } catch (error) {
    // Ignore extraction errors
  }
  
  return methods.slice(0, 50); // Limit methods
}

/**
 * Fetch class documentation from online source
 */
export async function fetchClassDocumentation(className: string): Promise<ClassInfo | null> {
  const cacheKey = `doc_${className}`;
  const cached = searchCache.get(cacheKey);
  if (cached) return cached[0];

  try {
    const searchUrl = `${JUCE_DOCS_BASE}search.html?q=${encodeURIComponent(className)}`;
    const response = await withRetry(() => axios.get(searchUrl, { timeout: 10000 }));
    const $ = cheerio.load(response.data);

    const classLink = $(`a[href*="${className}"]`).first();
    if (classLink.length === 0) {
      const classHref = classNameToHref(className);
      const result = {
        name: className,
        fullName: className,
        module: guessModule(className),
        href: classHref,
        description: `Documentation for ${className} - see online for full details`,
      };
      searchCache.set(cacheKey, [result]);
      return result;
    }

    const href = classLink.attr('href') || '';
    const result = {
      name: className,
      fullName: className,
      module: guessModule(className),
      href,
      description: '',
    };
    searchCache.set(cacheKey, [result]);
    return result;
  } catch (error) {
    console.warn(`Failed to fetch online docs for ${className}:`, error);
    return null;
  }
}

/**
 * Fetch documentation content for a specific class
 */
export async function fetchClassContent(className: string): Promise<string | null> {
  const cached = contentCache.get(className);
  if (cached) return cached;

  try {
    const classHref = classNameToHref(className);
    const url = `${JUCE_DOCS_BASE}${classHref}`;
    
    const response = await withRetry(() => axios.get(url, { timeout: 15000 }));
    const $ = cheerio.load(response.data);

    const content = $('#doc-content').html() || 
                   $('div.contents').html() || 
                   $('body').html();
    
    if (content) {
      contentCache.set(className, content);
    }
    return content ? cleanHtml(content) : null;
  } catch (error) {
    return loadLocalClassContent(className);
  }
}

/**
 * Load class content from local files
 */
export function loadLocalClassContent(className: string): string | null {
  try {
    const classHref = classNameToHref(className);
    const filePath = resolve(SITE_MASTER_PATH, classHref);
    
    if (existsSync(filePath)) {
      const html = readFileSync(filePath, 'utf-8');
      const $ = cheerio.load(html);
      const content = $('#doc-content').html() || $('div.contents').html();
      return content ? cleanHtml(content) : null;
    }
  } catch (error) {
    console.warn('Error loading local class content:', error);
  }
  return null;
}

/**
 * Search for classes matching a query
 */
export async function searchClassesOnline(query: string, limit: number = 20): Promise<ClassInfo[]> {
  const cacheKey = `search_${query}_${limit}`;
  const cached = searchCache.get(cacheKey);
  if (cached) return cached.slice(0, limit);

  const results: ClassInfo[] = [];
  
  try {
    const searchUrl = `${JUCE_DOCS_BASE}search.html?q=${encodeURIComponent(query)}`;
    const response = await withRetry(() => axios.get(searchUrl, { timeout: 10000 }));
    const $ = cheerio.load(response.data);

    $('a').each((i, el): boolean | void => {
      if (i >= limit) return false;
      
      const $el = $(el);
      const href = $el.attr('href') || '';
      const text = $el.text().trim();
      
      if (href.includes('classjuce') && text) {
        const className = text.split('.').pop() || text;
        results.push({
          name: className,
          fullName: text,
          module: guessModule(className),
          href,
          description: '',
        });
      }
    });
  } catch (error) {
    console.warn('Online search failed, using local index:', error);
  }

  if (results.length > 0) {
    searchCache.set(cacheKey, results);
  }
  return results;
}

/**
 * Guess the module a class belongs to
 */
export function guessModule(className: string): string {
  const lower = className.toLowerCase();
  
  if (lower.includes('dsp')) return 'juce_dsp';
  if (lower.includes('audio') && lower.includes('processor')) return 'juce_audio_processors';
  if (lower.includes('audio_processor') || lower.includes('plugin')) return 'juce_audio_processors';
  if (lower.includes('audio') || lower.includes('buffer') || lower.includes('source') || lower.includes('format')) return 'juce_audio_basics';
  if (lower.includes('midi')) return 'juce_audio_basics';
  if (lower.includes('gui') || lower.includes('component') || lower.includes('paint') || lower.includes('slider') || lower.includes('button')) return 'juce_gui_basics';
  if (lower.includes('opengl')) return 'juce_opengl';
  if (lower.includes('video')) return 'juce_video';
  if (lower.includes('animation')) return 'juce_animation';
  if (lower.includes('crypt')) return 'juce_cryptography';
  if (lower.includes('network') || lower.includes('socket') || lower.includes('url')) return 'juce_networking';
  
  return 'juce_core';
}

/**
 * Get modules list
 */
export async function fetchModules(): Promise<ModuleInfo[]> {
  const cached = moduleCache.get('online');
  if (cached) return cached;

  try {
    const response = await withRetry(() => axios.get(JUCE_DOCS_BASE, { timeout: 10000 }));
    const $ = cheerio.load(response.data);

    const modules: ModuleInfo[] = [];
    
    $('a[href*="namespacejuce"]').each((_, el) => {
      const $el = $(el);
      const href = $el.attr('href') || '';
      const text = $el.text().trim().replace('juce::', '');
      
      if (text && !modules.find(m => m.name === text)) {
        modules.push({
          name: text.replace('juce_', ''),
          fullName: text,
          description: '',
          href,
          classes: [],
        });
      }
    });

    if (modules.length > 0) {
      moduleCache.set('online', modules);
    }
    return modules;
  } catch (error) {
    console.warn('Failed to fetch modules online, using local:', error);
    return loadLocalModuleIndex();
  }
}

/**
 * Clean HTML for display
 */
export function cleanHtml(html: string): string {
  return html
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Build complete class index for offline use
 */
export function buildClassIndex(): Map<string, ClassInfo> {
  return loadLocalClassIndex();
}

/**
 * Get tutorial links
 */
export async function fetchTutorials(topic?: string): Promise<{ title: string; url: string }[]> {
  const tutorials: { title: string; url: string }[] = [];
  
  try {
    const url = topic 
      ? `${JUCE_TUTORIALS_BASE}?search=${encodeURIComponent(topic)}`
      : JUCE_TUTORIALS_BASE;
      
    const response = await withRetry(() => axios.get(url, { timeout: 10000 }));
    const $ = cheerio.load(response.data);

    $('a').each((_, el) => {
      const $el = $(el);
      const href = $el.attr('href') || '';
      const text = $el.text().trim();
      
      if (href.includes('tutorial') && text && text.length > 5) {
        tutorials.push({ title: text, url: href });
      }
    });
  } catch (error) {
    console.warn('Failed to fetch tutorials:', error);
  }

  return tutorials.slice(0, 10);
}

/**
 * Clear all caches (useful for testing)
 */
export function clearCaches(): void {
  classIndexCache.clear();
  moduleCache.clear();
  searchCache.clear();
  contentCache.clear();
}

/**
 * Get cache statistics
 */
export function getCacheStats(): { classIndex: number; modules: number; searches: number; content: number } {
  return {
    classIndex: classIndexCache['cache']?.size || 0,
    modules: moduleCache['cache']?.size || 0,
    searches: searchCache['cache']?.size || 0,
    content: contentCache['cache']?.size || 0,
  };
}
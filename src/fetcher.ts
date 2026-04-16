import axios, { AxiosError, type AxiosResponse } from 'axios';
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
import { createLogger } from './logger.js';
import { 
  NetworkError, 
  RateLimitError, 
  TimeoutError, 
  isRetryable,
  serializeError 
} from './errors.js';
import { 
  sanitizeClassName, 
  sanitizeQuery, 
  sanitizeLimit,
  isValidClassNameForHref,
  isAllowedOrigin 
} from './validation.js';

const logger = createLogger('fetcher');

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

// ============================================
// Bounded LRU Cache with TTL
// ============================================

interface CacheEntry<T> {
  data: T;
  expiry: number;
  accessCount: number;
  lastAccessed: number;
}

class BoundedCache<T> {
  private cache: Map<string, CacheEntry<T>> = new Map();
  private ttl: number;
  private maxSize: number;

  constructor(ttlMs: number = 5 * 60 * 1000, maxSize: number = 1000) {
    this.ttl = ttlMs;
    this.maxSize = maxSize;
  }

  get(key: string): T | undefined {
    const entry = this.cache.get(key);
    if (!entry) return undefined;
    
    if (Date.now() > entry.expiry) {
      this.cache.delete(key);
      return undefined;
    }
    
    // Update access stats for LRU
    entry.accessCount++;
    entry.lastAccessed = Date.now();
    
    return entry.data;
  }

  set(key: string, data: T): void {
    // Evict oldest entries if at capacity
    if (this.cache.size >= this.maxSize) {
      this.evictLRU();
    }
    
    this.cache.set(key, {
      data,
      expiry: Date.now() + this.ttl,
      accessCount: 1,
      lastAccessed: Date.now(),
    });
  }

  private evictLRU(): void {
    let oldestKey: string | null = null;
    let oldestTime = Infinity;

    for (const [key, entry] of this.cache.entries()) {
      if (entry.lastAccessed < oldestTime) {
        oldestTime = entry.lastAccessed;
        oldestKey = key;
      }
    }

    if (oldestKey) {
      this.cache.delete(oldestKey);
      logger.debug(`Evicted cache entry: ${oldestKey}`);
    }
  }

  clear(): void {
    this.cache.clear();
  }

  size(): number {
    return this.cache.size;
  }

  getStats(): { size: number; maxSize: number; ttl: number } {
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      ttl: this.ttl,
    };
  }
}

// ============================================
// Rate Limiter
// ============================================

class TokenBucketRateLimiter {
  private tokens: number;
  private lastRefill: number;
  private readonly maxTokens: number;
  private readonly refillRate: number; // tokens per second

  constructor(maxTokens: number = 60, refillRate: number = 10) {
    this.tokens = maxTokens;
    this.lastRefill = Date.now();
    this.maxTokens = maxTokens;
    this.refillRate = refillRate;
  }

  async acquire(): Promise<void> {
    this.refill();
    
    if (this.tokens < 1) {
      const waitTime = Math.ceil((1 - this.tokens) / this.refillRate * 1000);
      logger.warn(`Rate limit reached, waiting ${waitTime}ms`);
      throw new RateLimitError(waitTime);
    }
    
    this.tokens -= 1;
  }

  private refill(): void {
    const now = Date.now();
    const elapsed = (now - this.lastRefill) / 1000;
    const tokensToAdd = elapsed * this.refillRate;
    
    this.tokens = Math.min(this.maxTokens, this.tokens + tokensToAdd);
    this.lastRefill = now;
  }

  getAvailableTokens(): number {
    this.refill();
    return Math.floor(this.tokens);
  }
}

// ============================================
// Circuit Breaker
// ============================================

enum CircuitState {
  CLOSED = 'closed',
  OPEN = 'open',
  HALF_OPEN = 'half_open',
}

class CircuitBreaker {
  private state: CircuitState = CircuitState.CLOSED;
  private failureCount: number = 0;
  private lastFailureTime: number = 0;
  private readonly threshold: number;
  private readonly timeout: number; // ms to wait before trying again

  constructor(failureThreshold: number = 5, timeoutMs: number = 30000) {
    this.threshold = failureThreshold;
    this.timeout = timeoutMs;
  }

  async execute<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === CircuitState.OPEN) {
      if (Date.now() - this.lastFailureTime > this.timeout) {
        logger.info('Circuit breaker entering half-open state');
        this.state = CircuitState.HALF_OPEN;
      } else {
        throw new NetworkError('Circuit breaker is OPEN - service unavailable', false);
      }
    }

    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }

  private onSuccess(): void {
    this.failureCount = 0;
    if (this.state === CircuitState.HALF_OPEN) {
      logger.info('Circuit breaker closing after successful request');
      this.state = CircuitState.CLOSED;
    }
  }

  private onFailure(): void {
    this.failureCount++;
    this.lastFailureTime = Date.now();

    if (this.failureCount >= this.threshold) {
      logger.warn(`Circuit breaker opening after ${this.failureCount} failures`);
      this.state = CircuitState.OPEN;
    }
  }

  getState(): CircuitState {
    return this.state;
  }

  getStats(): { state: CircuitState; failures: number } {
    return {
      state: this.state,
      failures: this.failureCount,
    };
  }
}

// ============================================
// Global instances
// ============================================

const classIndexCache = new BoundedCache<Map<string, ClassInfo>>(10 * 60 * 1000, 100);
const moduleCache = new BoundedCache<ModuleInfo[]>(10 * 60 * 1000, 50);
const searchCache = new BoundedCache<ClassInfo[]>(2 * 60 * 1000, 500);
const contentCache = new BoundedCache<string>(5 * 60 * 1000, 200);

const rateLimiter = new TokenBucketRateLimiter(60, 10); // 60 requests, refill 10/s
const circuitBreaker = new CircuitBreaker(5, 30000);

// ============================================
// Retry helper with exponential backoff
// ============================================

async function withRetry<T>(
  fn: () => Promise<T>,
  retries: number = 3,
  baseDelay: number = 500,
  maxDelay: number = 5000
): Promise<T> {
  let lastError: Error | undefined;

  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      
      if (!isRetryable(error) || i === retries - 1) {
        throw error;
      }

      const delay = Math.min(baseDelay * Math.pow(2, i), maxDelay);
      logger.warn(`Retry ${i + 1}/${retries} after ${delay}ms`, {
        error: serializeError(error),
      });
      
      await new Promise(r => setTimeout(r, delay));
    }
  }

  throw lastError;
}

// ============================================
// Safe HTTP request with rate limiting and circuit breaker
// ============================================

async function fetchWithProtection(
  url: string,
  options: { timeout?: number; cacheKey?: string } = {}
): Promise<AxiosResponse> {
  // Validate URL origin
  if (!isAllowedOrigin(url)) {
    throw new NetworkError(`URL origin not allowed: ${url}`, false);
  }

  // Check cache first
  if (options.cacheKey) {
    const cached = contentCache.get(options.cacheKey);
    if (cached) {
      logger.debug(`Cache hit: ${options.cacheKey}`);
      // Return a mock response object for cached content
      return { data: cached } as AxiosResponse;
    }
  }

  // Apply rate limiting
  await rateLimiter.acquire();

  // Use circuit breaker with retry
  return circuitBreaker.execute(async () => {
    return withRetry(async () => {
      try {
        const response = await axios.get(url, {
          timeout: options.timeout || 10000,
          headers: {
            'User-Agent': 'JUCE-MCP-Server/1.0',
            'Accept': 'text/html,application/xhtml+xml',
          },
        });

        // Cache successful responses
        if (options.cacheKey && response.data) {
          contentCache.set(options.cacheKey, response.data);
        }

        return response;
      } catch (error) {
        if (error instanceof AxiosError) {
          if (error.response?.status === 429) {
            throw new RateLimitError();
          }
          if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
            throw new TimeoutError(url, options.timeout || 10000);
          }
        }
        throw error;
      }
    });
  });
}

// ============================================
// URL and class name utilities
// ============================================

export function classNameToHref(className: string): string {
  // Validate input first
  if (!isValidClassNameForHref(className)) {
    throw new NetworkError(`Invalid class name for href: ${className}`, false);
  }

  // Handle namespace separators
  const parts = className.split(/::|__|->/);
  const href = parts.join('_1_1');

  return `classjuce_1_1${href}.html`;
}

export function moduleNameToHref(moduleName: string): string {
  const name = moduleName.startsWith('juce_') ? moduleName : `juce_${moduleName}`;
  return `namespace${name}.html`;
}

// ============================================
// Documentation fetching
// ============================================

export function loadLocalClassIndex(): Map<string, ClassInfo> {
  const cached = classIndexCache.get('local');
  if (cached) return cached;

  const classes = new Map<string, ClassInfo>();

  try {
    const classesPath = resolve(SITE_MASTER_PATH, CLASSES_HTML);
    if (!existsSync(classesPath)) {
      logger.warn('Local classes.html not found, using online mode');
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
    
    logger.info(`Loaded ${classes.size} classes from local index`);
  } catch (error) {
    logger.error('Error loading local index', { error: serializeError(error) });
  }

  classIndexCache.set('local', classes);
  return classes;
}

export function loadLocalModuleIndex(): ModuleInfo[] {
  const cached = moduleCache.get('local');
  if (cached) return cached;

  const moduleList: ModuleInfo[] = [];

  try {
    const indexPath = resolve(SITE_MASTER_PATH, INDEX_HTML);
    if (!existsSync(indexPath)) {
      logger.warn('Local index.html not found');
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
    
    logger.info(`Loaded ${moduleList.length} modules from local index`);
  } catch (error) {
    logger.error('Error loading module index', { error: serializeError(error) });
  }

  moduleCache.set('local', moduleList);
  return moduleList;
}

export function extractMethodsFromHtml(className: string): MethodInfo[] {
  const methods: MethodInfo[] = [];

  try {
    const href = classNameToHref(className);
    const filePath = resolve(SITE_MASTER_PATH, href);

    if (existsSync(filePath)) {
      const html = readFileSync(filePath, 'utf-8');
      const $ = cheerio.load(html);

      $('a[href*="_1_1"]').each((_, el) => {
        const $el = $(el);
        const hrefAttr = $el.attr('href') || '';
        const text = $el.text().trim();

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
    logger.warn('Error extracting methods', { className, error: serializeError(error) });
  }

  return methods.slice(0, 50);
}

export async function fetchClassDocumentation(className: string): Promise<ClassInfo | null> {
  const sanitized = sanitizeClassName(className);
  const cacheKey = `doc_${sanitized}`;
  const cached = searchCache.get(cacheKey);
  if (cached) return cached[0];

  try {
    const searchUrl = `${JUCE_DOCS_BASE}search.html?q=${encodeURIComponent(sanitized)}`;
    
    const response = await fetchWithProtection(searchUrl, {
      timeout: 10000,
      cacheKey: `search_${sanitized}`,
    });
    
    const $ = cheerio.load(response.data);
    const classLink = $(`a[href*="${sanitized}"]`).first();

    if (classLink.length === 0) {
      const classHref = classNameToHref(sanitized);
      const result: ClassInfo = {
        name: sanitized,
        fullName: sanitized,
        module: guessModule(sanitized),
        href: classHref,
        description: `Documentation for ${sanitized} - see online for full details`,
      };
      searchCache.set(cacheKey, [result]);
      return result;
    }

    const href = classLink.attr('href') || '';
    const result: ClassInfo = {
      name: sanitized,
      fullName: sanitized,
      module: guessModule(sanitized),
      href,
      description: '',
    };
    searchCache.set(cacheKey, [result]);
    return result;
  } catch (error) {
    logger.warn(`Failed to fetch online docs for ${sanitized}`, { 
      error: serializeError(error) 
    });
    return null;
  }
}

export async function fetchClassContent(className: string): Promise<string | null> {
  const sanitized = sanitizeClassName(className);
  const cached = contentCache.get(sanitized);
  if (cached) return cached;

  try {
    const classHref = classNameToHref(sanitized);
    const url = `${JUCE_DOCS_BASE}${classHref}`;

    const response = await fetchWithProtection(url, {
      timeout: 15000,
      cacheKey: `content_${sanitized}`,
    });
    
    const $ = cheerio.load(response.data);
    const content = $('#doc-content').html() || 
                    $('div.contents').html() || 
                    $('body').html();

    if (content) {
      return cleanHtml(content);
    }
    return null;
  } catch (error) {
    logger.warn(`Failed to fetch class content for ${sanitized}`, {
      error: serializeError(error),
    });
    return loadLocalClassContent(sanitized);
  }
}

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
    logger.warn('Error loading local class content', { className, error: serializeError(error) });
  }
  return null;
}

export async function searchClassesOnline(query: string, limit: number = 20): Promise<ClassInfo[]> {
  const sanitized = sanitizeQuery(query);
  const safeLimit = sanitizeLimit(limit, 20, 100);
  const cacheKey = `search_${sanitized}_${safeLimit}`;
  
  const cached = searchCache.get(cacheKey);
  if (cached) return cached.slice(0, safeLimit);

  const results: ClassInfo[] = [];

  try {
    const searchUrl = `${JUCE_DOCS_BASE}search.html?q=${encodeURIComponent(sanitized)}`;
    
    const response = await fetchWithProtection(searchUrl, { timeout: 10000 });
    const $ = cheerio.load(response.data);

    $('a').each((i, el): boolean | void => {
      if (i >= safeLimit) return false;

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
    logger.warn('Online search failed', { query: sanitized, error: serializeError(error) });
  }

  if (results.length > 0) {
    searchCache.set(cacheKey, results);
  }
  return results;
}

export function guessModule(className: string): string {
  const lower = className.toLowerCase();

  if (lower.includes('dsp')) return 'juce_dsp';
  // Check for audio + processor combination (AudioProcessor, audio processor, etc.)
  if (lower.includes('audio') && lower.includes('processor')) return 'juce_audio_processors';
  if (lower.includes('plugin')) return 'juce_audio_processors';
  if (lower.includes('audio') && (lower.includes('buffer') || lower.includes('source') || lower.includes('format'))) return 'juce_audio_basics';
  if (lower.includes('midi')) return 'juce_audio_basics';
  if (lower.includes('gui') || lower.includes('component') || lower.includes('paint') || lower.includes('slider') || lower.includes('button')) return 'juce_gui_basics';
  if (lower.includes('opengl')) return 'juce_opengl';
  if (lower.includes('video')) return 'juce_video';
  if (lower.includes('animation')) return 'juce_animation';
  if (lower.includes('crypt')) return 'juce_cryptography';
  if (lower.includes('network') || lower.includes('socket') || lower.includes('url')) return 'juce_networking';

  return 'juce_core';
}

export async function fetchModules(): Promise<ModuleInfo[]> {
  const cached = moduleCache.get('online');
  if (cached) return cached;

  try {
    const response = await fetchWithProtection(JUCE_DOCS_BASE, { timeout: 10000 });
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
    logger.warn('Failed to fetch modules online, using local', { 
      error: serializeError(error) 
    });
    return loadLocalModuleIndex();
  }
}

export function cleanHtml(html: string): string {
  return html
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/on\w+\s*=\s*["'][^"']*["']/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildClassIndex(): Map<string, ClassInfo> {
  return loadLocalClassIndex();
}

export async function fetchTutorials(topic?: string): Promise<{ title: string; url: string }[]> {
  const tutorials: { title: string; url: string }[] = [];
  const sanitizedTopic = topic ? sanitizeQuery(topic) : undefined;

  try {
    const url = sanitizedTopic
      ? `${JUCE_TUTORIALS_BASE}?search=${encodeURIComponent(sanitizedTopic)}`
      : JUCE_TUTORIALS_BASE;

    const response = await fetchWithProtection(url, { timeout: 10000 });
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
    logger.warn('Failed to fetch tutorials', { topic: sanitizedTopic, error: serializeError(error) });
  }

  return tutorials.slice(0, 10);
}

// ============================================
// Cache and circuit breaker management
// ============================================

export function clearCaches(): void {
  classIndexCache.clear();
  moduleCache.clear();
  searchCache.clear();
  contentCache.clear();
  logger.info('All caches cleared');
}

export function getCacheStats(): Record<string, { size: number; maxSize: number; ttl: number }> {
  return {
    classIndex: classIndexCache.getStats(),
    modules: moduleCache.getStats(),
    searches: searchCache.getStats(),
    content: contentCache.getStats(),
  };
}

export function getRateLimiterStats(): { availableTokens: number } {
  return {
    availableTokens: rateLimiter.getAvailableTokens(),
  };
}

export function getCircuitBreakerStats(): { state: string; failures: number } {
  const stats = circuitBreaker.getStats();
  return {
    state: stats.state,
    failures: stats.failures,
  };
}

export function getHealthStatus(): {
  status: 'healthy' | 'degraded' | 'unhealthy';
  caches: Record<string, unknown>;
  rateLimiter: Record<string, unknown>;
  circuitBreaker: Record<string, unknown>;
} {
  const cbStats = circuitBreaker.getStats();
  const rlStats = rateLimiter.getAvailableTokens();

  let status: 'healthy' | 'degraded' | 'unhealthy' = 'healthy';

  if (cbStats.state === CircuitState.OPEN) {
    status = 'unhealthy';
  } else if (cbStats.failures > 2 || rlStats < 5) {
    status = 'degraded';
  }

  return {
    status,
    caches: getCacheStats(),
    rateLimiter: { availableTokens: rlStats },
    circuitBreaker: cbStats,
  };
}
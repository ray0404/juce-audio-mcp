/**
 * Input validation and sanitization utilities
 * Provides security-focused input handling
 */

import { ValidationError } from './errors.js';

/**
 * Sanitize a string input to prevent injection attacks
 * Removes potentially dangerous characters while preserving useful content
 */
export function sanitizeString(input: unknown, maxLength: number = 500): string {
  if (typeof input !== 'string') {
    throw new ValidationError(`Expected string, got ${typeof input}`);
  }
  
  // Truncate to max length
  let sanitized = input.slice(0, maxLength);
  
  // Remove null bytes and other control characters (except newlines/tabs)
  sanitized = sanitized.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  
  // Normalize whitespace
  sanitized = sanitized.replace(/\s+/g, ' ').trim();
  
  return sanitized;
}

/**
 * Sanitize a class name to ensure safe URL construction
 * JUCE class names should be alphanumeric with :: for namespaces
 */
export function sanitizeClassName(input: unknown): string {
  const str = sanitizeString(input, 200);
  
  // JUCE class names can contain alphanumerics, underscores, and :: for namespaces
  // Examples: AudioProcessor, dsp::FFT, AudioBuffer_Float
  if (!/^[a-zA-Z_][a-zA-Z0-9_:]*(::[a-zA-Z_][a-zA-Z0-9_]*)*$/.test(str)) {
    throw new ValidationError(
      `Invalid class name format: "${str}". Class names must start with a letter or underscore and contain only alphanumeric characters, underscores, and :: for namespaces.`
    );
  }
  
  return str;
}

/**
 * Sanitize a module name
 */
export function sanitizeModuleName(input: unknown): string {
  const str = sanitizeString(input, 100);
  
  // Module names should be alphanumeric with underscores
  // Examples: juce_audio_basics, juce_dsp, juce_gui_basics
  if (!/^(juce_)?[a-z][a-z0-9_]*$/.test(str)) {
    throw new ValidationError(
      `Invalid module name format: "${str}". Module names must be lowercase alphanumeric with underscores.`
    );
  }
  
  return str;
}

/**
 * Sanitize a topic/query string
 */
export function sanitizeQuery(input: unknown, maxLength: number = 200): string {
  return sanitizeString(input, maxLength);
}

/**
 * Validate and sanitize a positive integer
 */
export function sanitizeLimit(input: unknown, defaultValue: number, maxValue: number): number {
  if (input === undefined || input === null) {
    return defaultValue;
  }
  
  const num = Number(input);
  
  if (!Number.isInteger(num) || num < 1) {
    throw new ValidationError(`Limit must be a positive integer, got: ${input}`);
  }
  
  return Math.min(num, maxValue);
}

/**
 * Validate URI to prevent directory traversal
 */
export function sanitizeUri(uri: string): string {
  // Remove any null bytes
  uri = uri.replace(/\x00/g, '');
  
  // Block directory traversal attempts
  if (uri.includes('..') || uri.includes('//') || uri.startsWith('/')) {
    throw new ValidationError(`Invalid URI: potential directory traversal detected`);
  }
  
  // Only allow safe characters
  if (!/^[a-zA-Z0-9_./:-]+$/.test(uri)) {
    throw new ValidationError(`URI contains invalid characters`);
  }
  
  return uri;
}

/**
 * Validate that a URL is safe (same origin or allowed list)
 */
const ALLOWED_ORIGINS = [
  'https://docs.juce.com',
  'https://juce.com',
  'https://forum.juce.com',
];

export function isAllowedOrigin(url: string): boolean {
  try {
    const parsed = new URL(url);
    return ALLOWED_ORIGINS.some(origin => parsed.origin === origin);
  } catch {
    return false;
  }
}

/**
 * Sanitize HTML content for safe display
 */
export function sanitizeHtml(html: string): string {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/on\w+\s*=\s*["'][^"']*["']/gi, '') // Remove event handlers
    .replace(/javascript:/gi, '')
    .replace(/data:/gi, '');
}

/**
 * Validate that a class name matches the expected pattern for href conversion
 */
export function isValidClassNameForHref(className: string): boolean {
  // Must be a valid class name with optional namespace
  const pattern = /^[a-zA-Z_][a-zA-Z0-9_]*(::[a-zA-Z_][a-zA-Z0-9_]*)*$/;
  return pattern.test(className) && className.length <= 200;
}
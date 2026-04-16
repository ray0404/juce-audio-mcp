/**
 * Custom error types for the JUCE MCP Server
 * Provides structured error handling with actionable error messages
 */

export class MCPError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly statusCode: number = 500,
    public readonly details?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'MCPError';
    Error.captureStackTrace(this, this.constructor);
  }

  toJSON() {
    return {
      error: this.name,
      code: this.code,
      message: this.message,
      statusCode: this.statusCode,
      details: this.details,
    };
  }
}

export class ValidationError extends MCPError {
  constructor(message: string, details?: Record<string, unknown>) {
    super(message, 'VALIDATION_ERROR', 400, details);
    this.name = 'ValidationError';
  }
}

export class NotFoundError extends MCPError {
  constructor(resource: string, identifier: string, suggestion?: string) {
    super(
      `${resource} "${identifier}" not found`,
      'NOT_FOUND',
      404,
      { resource, identifier, suggestion }
    );
    this.name = 'NotFoundError';
  }
}

export class NetworkError extends MCPError {
  constructor(message: string, public readonly retryable: boolean = true) {
    super(message, 'NETWORK_ERROR', 503, { retryable });
    this.name = 'NetworkError';
  }
}

export class RateLimitError extends MCPError {
  constructor(retryAfterMs?: number) {
    super(
      'Rate limit exceeded',
      'RATE_LIMIT_EXCEEDED',
      429,
      { retryAfterMs }
    );
    this.name = 'RateLimitError';
  }
}

export class CacheError extends MCPError {
  constructor(message: string) {
    super(message, 'CACHE_ERROR', 500);
    this.name = 'CacheError';
  }
}

export class TimeoutError extends MCPError {
  constructor(operation: string, timeoutMs: number) {
    super(
      `Operation "${operation}" timed out after ${timeoutMs}ms`,
      'TIMEOUT',
      408,
      { operation, timeoutMs }
    );
    this.name = 'TimeoutError';
  }
}

/**
 * Check if an error is retryable
 */
export function isRetryable(error: unknown): boolean {
  if (error instanceof NetworkError) {
    return error.retryable;
  }
  if (error instanceof MCPError) {
    return error.statusCode >= 500;
  }
  return true;
}

/**
 * Safe error serializer for logging
 */
export function serializeError(error: unknown): Record<string, unknown> {
  if (error instanceof MCPError) {
    return error.toJSON();
  }
  if (error instanceof Error) {
    return {
      error: error.name,
      message: error.message,
      stack: error.stack,
    };
  }
  return { error: String(error) };
}
import { describe, it, expect, beforeEach } from 'vitest';
import {
  MCPError,
  ValidationError,
  NotFoundError,
  NetworkError,
  RateLimitError,
  TimeoutError,
  isRetryable,
  serializeError,
} from '../src/errors.js';

describe('Custom Errors', () => {
  describe('MCPError', () => {
    it('should create error with all properties', () => {
      const error = new MCPError('Test error', 'TEST_ERROR', 400, { key: 'value' });
      
      expect(error.message).toBe('Test error');
      expect(error.code).toBe('TEST_ERROR');
      expect(error.statusCode).toBe(400);
      expect(error.details).toEqual({ key: 'value' });
      expect(error.name).toBe('MCPError');
    });

    it('should serialize to JSON correctly', () => {
      const error = new MCPError('Test error', 'TEST_ERROR', 400, { key: 'value' });
      const json = error.toJSON();
      
      expect(json).toEqual({
        error: 'MCPError',
        code: 'TEST_ERROR',
        message: 'Test error',
        statusCode: 400,
        details: { key: 'value' },
      });
    });
  });

  describe('ValidationError', () => {
    it('should have correct defaults', () => {
      const error = new ValidationError('Invalid input', { field: 'name' });
      
      expect(error.code).toBe('VALIDATION_ERROR');
      expect(error.statusCode).toBe(400);
      expect(error.name).toBe('ValidationError');
    });
  });

  describe('NotFoundError', () => {
    it('should include suggestion', () => {
      const error = new NotFoundError('Class', 'AudioProcessor', 'Try searching for similar classes');
      
      expect(error.message).toBe('Class "AudioProcessor" not found');
      expect(error.code).toBe('NOT_FOUND');
      expect(error.statusCode).toBe(404);
      expect(error.details?.suggestion).toBe('Try searching for similar classes');
    });
  });

  describe('NetworkError', () => {
    it('should indicate retryable by default', () => {
      const error = new NetworkError('Connection failed');
      
      expect(error.retryable).toBe(true);
      expect(error.statusCode).toBe(503);
    });

    it('should allow non-retryable errors', () => {
      const error = new NetworkError('Invalid URL', false);
      
      expect(error.retryable).toBe(false);
    });
  });

  describe('RateLimitError', () => {
    it('should include retry-after info', () => {
      const error = new RateLimitError(5000);
      
      expect(error.code).toBe('RATE_LIMIT_EXCEEDED');
      expect(error.statusCode).toBe(429);
      expect(error.details?.retryAfterMs).toBe(5000);
    });
  });

  describe('TimeoutError', () => {
    it('should include operation and timeout info', () => {
      const error = new TimeoutError('fetchClassDocumentation', 10000);
      
      expect(error.code).toBe('TIMEOUT');
      expect(error.statusCode).toBe(408);
      expect(error.details?.operation).toBe('fetchClassDocumentation');
      expect(error.details?.timeoutMs).toBe(10000);
    });
  });

  describe('isRetryable', () => {
    it('should return true for NetworkError with retryable=true', () => {
      const error = new NetworkError('Connection failed', true);
      expect(isRetryable(error)).toBe(true);
    });

    it('should return false for NetworkError with retryable=false', () => {
      const error = new NetworkError('Invalid URL', false);
      expect(isRetryable(error)).toBe(false);
    });

    it('should return true for 5xx errors', () => {
      const error = new MCPError('Server error', 'SERVER_ERROR', 500);
      expect(isRetryable(error)).toBe(true);
    });

    it('should return false for 4xx errors', () => {
      const error = new MCPError('Client error', 'CLIENT_ERROR', 400);
      expect(isRetryable(error)).toBe(false);
    });

    it('should return true for unknown errors', () => {
      expect(isRetryable(new Error('Unknown'))).toBe(true);
    });
  });

  describe('serializeError', () => {
    it('should serialize MCPError correctly', () => {
      const error = new MCPError('Test', 'TEST', 400);
      const serialized = serializeError(error);
      
      expect(serialized.error).toBe('MCPError');
      expect(serialized.message).toBe('Test');
    });

    it('should serialize regular Error correctly', () => {
      const error = new Error('Regular error');
      const serialized = serializeError(error);
      
      expect(serialized.error).toBe('Error');
      expect(serialized.message).toBe('Regular error');
      expect(serialized.stack).toBeDefined();
    });

    it('should serialize unknown values as strings', () => {
      expect(serializeError(null)).toEqual({ error: 'null' });
      expect(serializeError(123)).toEqual({ error: '123' });
    });
  });
});
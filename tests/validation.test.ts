import { describe, it, expect } from 'vitest';
import {
  sanitizeString,
  sanitizeClassName,
  sanitizeModuleName,
  sanitizeQuery,
  sanitizeLimit,
  sanitizeUri,
  isAllowedOrigin,
  sanitizeHtml,
  isValidClassNameForHref,
} from '../src/validation.js';
import { ValidationError } from '../src/errors.js';

describe('Validation', () => {
  describe('sanitizeString', () => {
    it('should pass through valid strings', () => {
      expect(sanitizeString('hello world')).toBe('hello world');
    });

    it('should truncate long strings', () => {
      const longString = 'a'.repeat(1000);
      expect(sanitizeString(longString, 500).length).toBe(500);
    });

    it('should normalize whitespace', () => {
      expect(sanitizeString('hello   world\n\ttab')).toBe('hello world tab');
    });

    it('should remove control characters', () => {
      expect(sanitizeString('hello\x00world')).toBe('helloworld');
    });

    it('should throw on non-string input', () => {
      expect(() => sanitizeString(123)).toThrow(ValidationError);
      expect(() => sanitizeString(null)).toThrow(ValidationError);
    });
  });

  describe('sanitizeClassName', () => {
    it('should accept valid class names', () => {
      expect(sanitizeClassName('AudioProcessor')).toBe('AudioProcessor');
      expect(sanitizeClassName('dsp::FFT')).toBe('dsp::FFT');
      expect(sanitizeClassName('AudioBuffer_Float')).toBe('AudioBuffer_Float');
    });

    it('should throw on invalid class names', () => {
      expect(() => sanitizeClassName('123invalid')).toThrow(ValidationError);
      expect(() => sanitizeClassName('invalid-name')).toThrow(ValidationError);
      expect(() => sanitizeClassName('invalid.name')).toThrow(ValidationError);
      expect(() => sanitizeClassName('')).toThrow(ValidationError);
    });

    it('should handle namespaced classes', () => {
      expect(sanitizeClassName('dsp::SampleBuffer')).toBe('dsp::SampleBuffer');
      expect(sanitizeClassName('juce::dsp::FFT')).toBe('juce::dsp::FFT');
    });
  });

  describe('sanitizeModuleName', () => {
    it('should accept valid module names', () => {
      expect(sanitizeModuleName('juce_audio_basics')).toBe('juce_audio_basics');
      expect(sanitizeModuleName('audio_basics')).toBe('audio_basics');
      expect(sanitizeModuleName('dsp')).toBe('dsp');
    });

    it('should throw on invalid module names', () => {
      expect(() => sanitizeModuleName('Invalid-Module')).toThrow(ValidationError);
      expect(() => sanitizeModuleName('123module')).toThrow(ValidationError);
      expect(() => sanitizeModuleName('')).toThrow(ValidationError);
    });
  });

  describe('sanitizeQuery', () => {
    it('should pass through valid queries', () => {
      expect(sanitizeQuery('audio filter')).toBe('audio filter');
    });

    it('should truncate long queries', () => {
      const longQuery = 'a'.repeat(500);
      expect(sanitizeQuery(longQuery, 200).length).toBe(200);
    });
  });

  describe('sanitizeLimit', () => {
    it('should return default for undefined', () => {
      expect(sanitizeLimit(undefined, 20, 100)).toBe(20);
    });

    it('should return default for null', () => {
      expect(sanitizeLimit(null, 20, 100)).toBe(20);
    });

    it('should parse valid numbers', () => {
      expect(sanitizeLimit(10, 20, 100)).toBe(10);
    });

    it('should cap at max value', () => {
      expect(sanitizeLimit(200, 20, 100)).toBe(100);
    });

    it('should throw on invalid values', () => {
      expect(() => sanitizeLimit(0, 20, 100)).toThrow(ValidationError);
      expect(() => sanitizeLimit(-1, 20, 100)).toThrow(ValidationError);
      expect(() => sanitizeLimit(1.5, 20, 100)).toThrow(ValidationError);
      expect(() => sanitizeLimit('abc', 20, 100)).toThrow(ValidationError);
    });
  });

  describe('sanitizeUri', () => {
    it('should pass through valid URIs', () => {
      expect(sanitizeUri('classjuce_1_1AudioProcessor.html')).toBe('classjuce_1_1AudioProcessor.html');
    });

    it('should block directory traversal', () => {
      expect(() => sanitizeUri('../etc/passwd')).toThrow(ValidationError);
      expect(() => sanitizeUri('foo//etc/passwd')).toThrow(ValidationError);
      expect(() => sanitizeUri('/etc/passwd')).toThrow(ValidationError);
    });

    it('should block invalid characters', () => {
      expect(() => sanitizeUri('foo<script>alert(1)</script>')).toThrow(ValidationError);
    });
  });

  describe('isAllowedOrigin', () => {
    it('should allow JUCE documentation origins', () => {
      expect(isAllowedOrigin('https://docs.juce.com/master/')).toBe(true);
      expect(isAllowedOrigin('https://forum.juce.com/topic')).toBe(true);
      expect(isAllowedOrigin('https://juce.com/learn/')).toBe(true);
    });

    it('should block non-allowed origins', () => {
      expect(isAllowedOrigin('https://evil.com/')).toBe(false);
      expect(isAllowedOrigin('https://docs.juce.com.evil.com/')).toBe(false);
    });

    it('should return false for invalid URLs', () => {
      expect(isAllowedOrigin('not-a-url')).toBe(false);
    });
  });

  describe('sanitizeHtml', () => {
    it('should remove script tags', () => {
      const html = '<p>Hello</p><script>alert(1)</script>';
      expect(sanitizeHtml(html)).not.toContain('<script>');
    });

    it('should remove iframe tags', () => {
      const html = '<p>Hello</p><iframe src="evil.com"></iframe>';
      expect(sanitizeHtml(html)).not.toContain('<iframe>');
    });

    it('should remove event handlers', () => {
      const html = '<p onclick="alert(1)">Hello</p>';
      expect(sanitizeHtml(html)).not.toContain('onclick');
    });

    it('should remove javascript: URLs', () => {
      const html = '<a href="javascript:alert(1)">Click</a>';
      expect(sanitizeHtml(html)).not.toContain('javascript:');
    });
  });

  describe('isValidClassNameForHref', () => {
    it('should return true for valid class names', () => {
      expect(isValidClassNameForHref('AudioProcessor')).toBe(true);
      expect(isValidClassNameForHref('dsp::FFT')).toBe(true);
      expect(isValidClassNameForHref('AudioBuffer_Float')).toBe(true);
    });

    it('should return false for invalid class names', () => {
      expect(isValidClassNameForHref('')).toBe(false);
      expect(isValidClassNameForHref('123invalid')).toBe(false);
      expect(isValidClassNameForHref('a'.repeat(201))).toBe(false);
    });
  });
});
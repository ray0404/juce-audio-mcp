import { describe, it, expect, beforeEach } from 'vitest';
import {
  classNameToHref,
  moduleNameToHref,
  guessModule,
  cleanHtml,
  getHealthStatus,
  getCacheStats,
  getRateLimiterStats,
  getCircuitBreakerStats,
  clearCaches,
} from '../src/fetcher.js';

describe('Fetcher Utilities', () => {
  describe('classNameToHref', () => {
    it('should convert simple class names', () => {
      expect(classNameToHref('AudioProcessor')).toBe('classjuce_1_1AudioProcessor.html');
    });

    it('should convert namespaced class names', () => {
      expect(classNameToHref('dsp::FFT')).toBe('classjuce_1_1dsp_1_1FFT.html');
    });

    it('should throw on invalid class names', () => {
      expect(() => classNameToHref('')).toThrow();
      expect(() => classNameToHref('123invalid')).toThrow();
    });
  });

  describe('moduleNameToHref', () => {
    it('should add juce_ prefix if missing', () => {
      expect(moduleNameToHref('audio_basics')).toBe('namespacejuce_audio_basics.html');
    });

    it('should not double juce_ prefix', () => {
      expect(moduleNameToHref('juce_audio_basics')).toBe('namespacejuce_audio_basics.html');
    });
  });

  describe('guessModule', () => {
    it('should identify DSP module', () => {
      expect(guessModule('dsp::FFT')).toBe('juce_dsp');
      expect(guessModule('DSPGain')).toBe('juce_dsp');
    });

    it('should identify audio processors module', () => {
      expect(guessModule('AudioProcessor')).toBe('juce_audio_processors');
      expect(guessModule('AudioPluginInstance')).toBe('juce_audio_processors');
    });

    it('should identify audio basics module', () => {
      expect(guessModule('AudioBuffer')).toBe('juce_audio_basics');
      expect(guessModule('MidiMessage')).toBe('juce_audio_basics');
    });

    it('should identify GUI basics module', () => {
      expect(guessModule('Component')).toBe('juce_gui_basics');
      expect(guessModule('Slider')).toBe('juce_gui_basics');
    });

    it('should default to juce_core', () => {
      expect(guessModule('File')).toBe('juce_core');
      expect(guessModule('String')).toBe('juce_core');
    });
  });

  describe('cleanHtml', () => {
    it('should remove script tags', () => {
      const html = '<p>Hello</p><script>alert(1)</script>';
      expect(cleanHtml(html)).not.toContain('<script>');
    });

    it('should remove style tags', () => {
      const html = '<p>Hello</p><style>body { color: red; }</style>';
      expect(cleanHtml(html)).not.toContain('<style>');
    });

    it('should remove HTML comments', () => {
      const html = '<p>Hello</p><!-- comment -->';
      expect(cleanHtml(html)).not.toContain('<!--');
    });

    it('should normalize whitespace', () => {
      const html = '<p>Hello</p>   \n  \n  <p>World</p>';
      expect(cleanHtml(html)).toBe('<p>Hello</p> <p>World</p>');
    });
  });

  describe('Health and Stats', () => {
    beforeEach(() => {
      clearCaches();
    });

    it('should return health status', () => {
      const health = getHealthStatus();
      
      expect(health).toHaveProperty('status');
      expect(['healthy', 'degraded', 'unhealthy']).toContain(health.status);
      expect(health).toHaveProperty('caches');
      expect(health).toHaveProperty('rateLimiter');
      expect(health).toHaveProperty('circuitBreaker');
    });

    it('should return cache stats', () => {
      const stats = getCacheStats();
      
      expect(stats).toHaveProperty('classIndex');
      expect(stats).toHaveProperty('modules');
      expect(stats).toHaveProperty('searches');
      expect(stats).toHaveProperty('content');
      
      // Each should have size, maxSize, ttl
      for (const stat of Object.values(stats)) {
        expect(stat).toHaveProperty('size');
        expect(stat).toHaveProperty('maxSize');
        expect(stat).toHaveProperty('ttl');
      }
    });

    it('should return rate limiter stats', () => {
      const stats = getRateLimiterStats();
      
      expect(stats).toHaveProperty('availableTokens');
      expect(typeof stats.availableTokens).toBe('number');
    });

    it('should return circuit breaker stats', () => {
      const stats = getCircuitBreakerStats();
      
      expect(stats).toHaveProperty('state');
      expect(stats).toHaveProperty('failures');
      expect(['closed', 'open', 'half_open']).toContain(stats.state);
    });
  });
});
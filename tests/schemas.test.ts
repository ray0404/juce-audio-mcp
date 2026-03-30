import { describe, it, expect, vi, beforeEach } from 'vitest';
import { z } from 'zod';
import {
  SearchClassesSchema,
  GetClassSchema,
  SearchDocsSchema,
  GetModuleSchema,
  GetTopicHelpSchema,
} from '../src/schemas.js';

describe('schemas', () => {
  describe('SearchClassesSchema', () => {
    it('should parse valid search input', () => {
      const result = SearchClassesSchema.parse({
        query: 'AudioProcessor',
      });
      expect(result.query).toBe('AudioProcessor');
      expect(result.limit).toBe(20);
      expect(result.module).toBeUndefined();
    });

    it('should parse with optional parameters', () => {
      const result = SearchClassesSchema.parse({
        query: 'AudioProcessor',
        limit: 10,
        module: 'juce_audio_basics',
      });
      expect(result.limit).toBe(10);
      expect(result.module).toBe('juce_audio_basics');
    });

    it('should reject missing query', () => {
      expect(() => SearchClassesSchema.parse({})).toThrow();
    });
  });

  describe('GetClassSchema', () => {
    it('should parse valid class input', () => {
      const result = GetClassSchema.parse({
        className: 'AudioProcessor',
      });
      expect(result.className).toBe('AudioProcessor');
      expect(result.includeMethods).toBe(true);
    });

    it('should parse with includeMethods set to false', () => {
      const result = GetClassSchema.parse({
        className: 'AudioProcessor',
        includeMethods: false,
      });
      expect(result.includeMethods).toBe(false);
    });

    it('should reject missing className', () => {
      expect(() => GetClassSchema.parse({})).toThrow();
    });
  });

  describe('GetModuleSchema', () => {
    it('should parse valid module input', () => {
      const result = GetModuleSchema.parse({
        moduleName: 'juce_audio_basics',
      });
      expect(result.moduleName).toBe('juce_audio_basics');
      expect(result.includeClasses).toBe(true);
    });

    it('should accept module name without juce_ prefix', () => {
      const result = GetModuleSchema.parse({
        moduleName: 'audio_basics',
      });
      expect(result.moduleName).toBe('audio_basics');
    });
  });

  describe('GetTopicHelpSchema', () => {
    it('should parse valid topic input', () => {
      const result = GetTopicHelpSchema.parse({
        topic: 'audio',
      });
      expect(result.topic).toBe('audio');
      expect(result.includeExamples).toBe(false);
    });

    it('should parse with includeExamples set to true', () => {
      const result = GetTopicHelpSchema.parse({
        topic: 'dsp',
        includeExamples: true,
      });
      expect(result.includeExamples).toBe(true);
    });
  });
});
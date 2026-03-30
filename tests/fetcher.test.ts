import { describe, it, expect, beforeAll, vi } from 'vitest';
import { 
  loadLocalClassIndex, 
  loadLocalModuleIndex,
  guessModule,
  cleanHtml 
} from '../src/fetcher.js';

describe('fetcher', () => {
  describe('guessModule', () => {
    it('should identify dsp classes', () => {
      expect(guessModule('dsp::SampleBuffer')).toBe('juce_dsp');
      expect(guessModule('DSPProcessor')).toBe('juce_dsp');
    });

    it('should identify audio processor classes', () => {
      expect(guessModule('AudioProcessor')).toBe('juce_audio_processors');
      expect(guessModule('AudioBuffer')).toBe('juce_audio_basics');
    });

    it('should identify midi classes', () => {
      expect(guessModule('MidiMessage')).toBe('juce_audio_basics');
    });

    it('should identify gui classes', () => {
      expect(guessModule('Component')).toBe('juce_gui_basics');
      expect(guessModule('Slider')).toBe('juce_gui_basics');
      expect(guessModule('Button')).toBe('juce_gui_basics');
    });

    it('should default to juce_core for unknown classes', () => {
      expect(guessModule('UnknownClass')).toBe('juce_core');
      expect(guessModule('Random')).toBe('juce_core');
    });
  });

  describe('cleanHtml', () => {
    it('should remove script tags', () => {
      const html = '<script>alert("test")</script><p>Content</p>';
      const result = cleanHtml(html);
      expect(result).toContain('Content');
      expect(result).not.toContain('alert');
    });

    it('should remove style tags', () => {
      const html = '<style>.hidden { display: none; }</style><p>Content</p>';
      const result = cleanHtml(html);
      expect(result).toContain('Content');
      expect(result).not.toContain('display');
    });

    it('should remove comments', () => {
      const html = '<!-- comment --><p>Content</p>';
      const result = cleanHtml(html);
      expect(result).toContain('Content');
      expect(result).not.toContain('comment');
    });

    it('should collapse whitespace', () => {
      const html = '<p>  Multiple   spaces   </p>';
      const result = cleanHtml(html);
      expect(result).toContain('Multiple');
      expect(result).toContain('spaces');
    });
  });

  describe('loadLocalClassIndex', () => {
    it('should return a Map', () => {
      const index = loadLocalClassIndex();
      expect(index).toBeInstanceOf(Map);
    });
  });

  describe('loadLocalModuleIndex', () => {
    it('should return an array', () => {
      const modules = loadLocalModuleIndex();
      expect(Array.isArray(modules)).toBe(true);
    });
  });
});
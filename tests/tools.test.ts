import { describe, it, expect } from 'vitest';
import { tools } from '../src/tools.js';

describe('tools', () => {
  it('should have 5 tools defined', () => {
    expect(tools).toHaveLength(5);
  });

  it('should have search_classes tool', () => {
    const tool = tools.find(t => t.name === 'search_classes');
    expect(tool).toBeDefined();
    expect(tool?.description).toContain('Search for JUCE classes');
    expect(tool?.inputSchema.properties.query).toBeDefined();
  });

  it('should have get_class tool', () => {
    const tool = tools.find(t => t.name === 'get_class');
    expect(tool).toBeDefined();
    expect(tool?.description).toContain('Get detailed documentation');
    expect(tool?.inputSchema.properties.className).toBeDefined();
  });

  it('should have search_docs tool', () => {
    const tool = tools.find(t => t.name === 'search_docs');
    expect(tool).toBeDefined();
    expect(tool?.description).toContain('Search across all JUCE documentation');
  });

  it('should have get_module tool', () => {
    const tool = tools.find(t => t.name === 'get_module');
    expect(tool).toBeDefined();
    expect(tool?.description).toContain('Get information about a specific JUCE module');
  });

  it('should have get_topic_help tool', () => {
    const tool = tools.find(t => t.name === 'get_topic_help');
    expect(tool).toBeDefined();
    expect(tool?.description).toContain('Get help and overview');
  });

  it('each tool should have required schema properties', () => {
    for (const tool of tools) {
      expect(tool.inputSchema.type).toBe('object');
      expect(tool.inputSchema.properties).toBeDefined();
      expect(Object.keys(tool.inputSchema.properties).length).toBeGreaterThan(0);
    }
  });
});
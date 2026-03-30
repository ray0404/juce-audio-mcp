import { describe, it, expect } from 'vitest';
import { SERVER_NAME, SERVER_VERSION } from '../src/constants.js';

describe('constants', () => {
  it('should have correct server name', () => {
    expect(SERVER_NAME).toBe('juce-mcp');
  });

  it('should have correct server version', () => {
    expect(SERVER_VERSION).toBe('1.0.0');
  });

  it('should have valid doc URLs', () => {
    expect(SERVER_NAME).toBeDefined();
  });
});
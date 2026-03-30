import { z } from 'zod';

/**
 * Schema definitions for MCP tool inputs
 */

// Input schema for searching classes
export const SearchClassesSchema = z.object({
  query: z.string().describe('Search query to find JUCE classes'),
  limit: z.number().optional().default(20).describe('Maximum number of results to return'),
  module: z.string().optional().describe('Filter by module name (e.g., "juce_audio_basics")'),
});

// Input schema for getting class details
export const GetClassSchema = z.object({
  className: z.string().describe('Name of the JUCE class to retrieve'),
  includeMethods: z.boolean().optional().default(true).describe('Include class methods'),
});

// Input schema for searching documentation
export const SearchDocsSchema = z.object({
  query: z.string().describe('Search query for JUCE documentation'),
  type: z.enum(['all', 'classes', 'modules', 'tutorials']).optional().default('all'),
  limit: z.number().optional().default(10),
});

// Input schema for getting module info
export const GetModuleSchema = z.object({
  moduleName: z.string().describe('Name of the JUCE module (without juce_ prefix)'),
  includeClasses: z.boolean().optional().default(true),
});

// Input schema for getting help/topic overview
export const GetTopicHelpSchema = z.object({
  topic: z.string().describe('Topic to get help on (e.g., "audio plugin", "dsp", "gui")'),
  includeExamples: z.boolean().optional().default(false),
});

// Type exports
export type SearchClassesInput = z.infer<typeof SearchClassesSchema>;
export type GetClassInput = z.infer<typeof GetClassSchema>;
export type SearchDocsInput = z.infer<typeof SearchDocsSchema>;
export type GetModuleInput = z.infer<typeof GetModuleSchema>;
export type GetTopicHelpInput = z.infer<typeof GetTopicHelpSchema>;
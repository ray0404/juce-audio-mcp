import { z } from 'zod';
import {
  loadLocalClassIndex,
  loadLocalModuleIndex,
  fetchClassDocumentation,
  fetchClassContent,
  searchClassesOnline,
  fetchTutorials,
  extractMethodsFromHtml,
  type ClassInfo,
  type ModuleInfo,
  type MethodInfo,
} from './fetcher.js';
import {
  SearchClassesSchema,
  GetClassSchema,
  SearchDocsSchema,
  GetModuleSchema,
  GetTopicHelpSchema,
} from './schemas.js';
import { JUCE_DOCS_BASE, JUCE_TUTORIALS_BASE, JUCE_FORUM_BASE } from './constants.js';
import { createLogger } from './logger.js';
import { serializeError } from './errors.js';
import {
  sanitizeClassName,
  sanitizeModuleName,
  sanitizeQuery,
  sanitizeLimit
} from './validation.js';

const logger = createLogger('tools');

// ============================================
// Tool implementations with proper error handling
// ============================================

export async function searchClasses(args: z.infer<typeof SearchClassesSchema>) {
  const startTime = Date.now();
  
  try {
    const { query, limit = 20, module } = args;
    
    // Sanitize inputs
    const sanitizedQuery = sanitizeQuery(query);
    const sanitizedLimit = sanitizeLimit(limit, 20, 100);
    const sanitizedModule = module ? sanitizeModuleName(module) : undefined;
    
    logger.debug('searchClasses called', { query: sanitizedQuery, limit: sanitizedLimit, module: sanitizedModule });

    const localIndex = loadLocalClassIndex();
    const localResults: ClassInfo[] = [];

    const queryLower = sanitizedQuery.toLowerCase();

for (const [name, classInfo] of localIndex) {
    if (localResults.length >= sanitizedLimit) break;
    if (sanitizedModule && classInfo.module !== sanitizedModule) continue;

    if (name.toLowerCase().includes(queryLower) ||
        classInfo.fullName.toLowerCase().includes(queryLower)) {
      localResults.push(classInfo);
    }
  }

    if (localResults.length === 0) {
      const onlineResults = await searchClassesOnline(sanitizedQuery, sanitizedLimit);
      logger.info(`searchClasses completed (online fallback)`, { 
        query: sanitizedQuery, 
        results: onlineResults.length,
        durationMs: Date.now() - startTime 
      });
      
      return {
        content: [{
          type: 'text' as const,
          text: JSON.stringify({
            query: sanitizedQuery,
            results: onlineResults.slice(0, sanitizedLimit),
            source: 'online',
            baseUrl: JUCE_DOCS_BASE,
          }, null, 2),
        }],
      };
    }

    logger.info(`searchClasses completed`, { 
      query: sanitizedQuery, 
      results: localResults.length,
      source: 'local',
      durationMs: Date.now() - startTime 
    });

    return {
      content: [{
        type: 'text' as const,
        text: JSON.stringify({
          query: sanitizedQuery,
          results: localResults,
          count: localResults.length,
          source: 'local',
          baseUrl: JUCE_DOCS_BASE,
        }, null, 2),
      }],
    };
  } catch (error) {
    logger.error('searchClasses failed', { error: serializeError(error) });
    throw error;
  }
}

export async function getClassDetails(args: z.infer<typeof GetClassSchema>) {
  const startTime = Date.now();
  
  try {
    const { className, includeMethods = true } = args;
    
    // Sanitize class name
    const sanitizedClassName = sanitizeClassName(className);
    
    logger.debug('getClassDetails called', { className: sanitizedClassName, includeMethods });

    let classInfo = await fetchClassDocumentation(sanitizedClassName);

    if (!classInfo) {
      const localIndex = loadLocalClassIndex();
      classInfo = localIndex.get(sanitizedClassName) || null;
    }

    if (!classInfo) {
      logger.info(`getClassDetails - class not found`, { className: sanitizedClassName });
      return {
        content: [{
          type: 'text' as const,
          text: JSON.stringify({
            name: sanitizedClassName,
            found: false,
            suggestion: `Class "${sanitizedClassName}" not found in local index.`,
            onlineUrl: `${JUCE_DOCS_BASE}search.html?q=${encodeURIComponent(sanitizedClassName)}`,
            instructions: 'Use the online search URL above to find the latest documentation for this class.',
          }, null, 2),
        }],
      };
    }

    // Get methods if requested
    let methods: MethodInfo[] = [];
    if (includeMethods) {
      methods = extractMethodsFromHtml(sanitizedClassName);
    }

    // Get detailed content
    let content = '';
    try {
      const detailedContent = await fetchClassContent(sanitizedClassName);
      if (detailedContent) {
        content = detailedContent;
      }
    } catch (error) {
      logger.warn('Failed to fetch detailed content', { 
        className: sanitizedClassName, 
        error: serializeError(error) 
      });
    }

    logger.info(`getClassDetails completed`, { 
      className: sanitizedClassName, 
      found: true,
      methodsCount: methods.length,
      hasContent: !!content,
      durationMs: Date.now() - startTime 
    });

    return {
      content: [{
        type: 'text' as const,
        text: JSON.stringify({
          ...classInfo,
          found: true,
          methods: methods.length > 0 ? methods : undefined,
          content: content || 'View full documentation online.',
          onlineUrl: `${JUCE_DOCS_BASE}${classInfo.href}`,
          includeMethods,
        }, null, 2),
      }],
    };
  } catch (error) {
    logger.error('getClassDetails failed', { error: serializeError(error) });
    throw error;
  }
}

export async function searchDocumentation(args: z.infer<typeof SearchDocsSchema>) {
  const startTime = Date.now();
  
  try {
    const { query, type = 'all', limit = 10 } = args;
    
    // Sanitize inputs
    const sanitizedQuery = sanitizeQuery(query);
    const sanitizedLimit = sanitizeLimit(limit, 10, 50);
    
    logger.debug('searchDocumentation called', { query: sanitizedQuery, type, limit: sanitizedLimit });

    const results: {
      classes?: ClassInfo[];
      modules?: ModuleInfo[];
      tutorials?: { title: string; url: string }[];
    } = {};

    if (type === 'all' || type === 'classes') {
      const localIndex = loadLocalClassIndex();
      const classResults: ClassInfo[] = [];

      const queryLower = sanitizedQuery.toLowerCase();
      localIndex.forEach((classInfo, name) => {
        if (classResults.length >= sanitizedLimit) return;
        if (name.toLowerCase().includes(queryLower)) {
          classResults.push(classInfo);
        }
      });

      results.classes = classResults.length > 0 ? classResults : undefined;
    }

    if (type === 'all' || type === 'modules') {
      const localModules = loadLocalModuleIndex();
      const moduleResults = localModules.filter(m =>
        m.name.toLowerCase().includes(sanitizedQuery.toLowerCase()) ||
        m.description.toLowerCase().includes(sanitizedQuery.toLowerCase())
      );
      results.modules = moduleResults.length > 0 ? moduleResults.slice(0, sanitizedLimit) : undefined;
    }

    if (type === 'all' || type === 'tutorials') {
      results.tutorials = await fetchTutorials(sanitizedQuery);
    }

    logger.info(`searchDocumentation completed`, { 
      query: sanitizedQuery, 
      type,
      classesCount: results.classes?.length || 0,
      modulesCount: results.modules?.length || 0,
      tutorialsCount: results.tutorials?.length || 0,
      durationMs: Date.now() - startTime 
    });

    return {
      content: [{
        type: 'text' as const,
        text: JSON.stringify({
          query: sanitizedQuery,
          type,
          results,
          links: {
            classesIndex: `${JUCE_DOCS_BASE}${type === 'all' || type === 'classes' ? 'classes.html' : ''}`,
            modulesIndex: `${JUCE_DOCS_BASE}index.html`,
            tutorials: JUCE_TUTORIALS_BASE,
            forum: JUCE_FORUM_BASE,
          },
        }, null, 2),
      }],
    };
  } catch (error) {
    logger.error('searchDocumentation failed', { error: serializeError(error) });
    throw error;
  }
}

export async function getModuleInfo(args: z.infer<typeof GetModuleSchema>) {
  const startTime = Date.now();
  
  try {
    const { moduleName, includeClasses = true } = args;
    
    // Sanitize module name
    const sanitizedModuleName = sanitizeModuleName(moduleName);
    
    logger.debug('getModuleInfo called', { moduleName: sanitizedModuleName, includeClasses });

    const modulePrefix = sanitizedModuleName.startsWith('juce_') ? '' : 'juce_';
    const fullModuleName = `${modulePrefix}${sanitizedModuleName}`;

    const localModules = loadLocalModuleIndex();
    const module = localModules.find(m =>
      m.fullName === fullModuleName ||
      m.fullName === sanitizedModuleName ||
      m.name === sanitizedModuleName
    );

    if (!module) {
      logger.info(`getModuleInfo - module not found`, { moduleName: sanitizedModuleName });
      return {
        content: [{
          type: 'text' as const,
          text: JSON.stringify({
            name: sanitizedModuleName,
            found: false,
            suggestion: `Module "${fullModuleName}" not found in local index.`,
            allModules: localModules.map(m => m.name),
            onlineUrl: `${JUCE_DOCS_BASE}namespace${fullModuleName}.html`,
          }, null, 2),
        }],
      };
    }

    let classes: ClassInfo[] = [];
    if (includeClasses) {
      const localIndex = loadLocalClassIndex();
      localIndex.forEach((classInfo) => {
        if (classInfo.module === fullModuleName || classInfo.module === sanitizedModuleName) {
          classes.push(classInfo);
        }
      });
    }

    logger.info(`getModuleInfo completed`, { 
      moduleName: sanitizedModuleName, 
      found: true,
      classCount: classes.length,
      durationMs: Date.now() - startTime 
    });

    return {
      content: [{
        type: 'text' as const,
        text: JSON.stringify({
          ...module,
          found: true,
          classes,
          classCount: classes.length,
          onlineUrl: `${JUCE_DOCS_BASE}${module.href}`,
        }, null, 2),
      }],
    };
  } catch (error) {
    logger.error('getModuleInfo failed', { error: serializeError(error) });
    throw error;
  }
}

export async function getTopicHelp(args: z.infer<typeof GetTopicHelpSchema>) {
  const startTime = Date.now();
  
  try {
    const { topic, includeExamples = false } = args;
    
    // Sanitize topic
    const sanitizedTopic = sanitizeQuery(topic, 100);
    
    logger.debug('getTopicHelp called', { topic: sanitizedTopic, includeExamples });

    const topicLower = sanitizedTopic.toLowerCase();

    const topicMap: Record<string, { modules: string[]; classes: string[]; description: string }> = {
      'audio': {
        modules: ['juce_audio_basics', 'juce_audio_devices', 'juce_audio_formats', 'juce_audio_processors'],
        classes: ['AudioProcessor', 'AudioBuffer', 'AudioSource', 'MidiMessage'],
        description: 'Audio processing, buffer management, MIDI handling, and audio I/O',
      },
      'dsp': {
        modules: ['juce_dsp'],
        classes: ['dsp::SampleBuffer', 'dsp::ProcessorBase', 'dsp::FFT', 'dsp::Gain', 'dsp::Filter'],
        description: 'Digital Signal Processing utilities including FFT, filters, and sample buffers',
      },
      'plugin': {
        modules: ['juce_audio_plugin_client', 'juce_audio_processors'],
        classes: ['AudioPluginInstance', 'AudioProcessor', 'PluginDescription'],
        description: 'VST, VST3, AU, AAX plugin development and hosting',
      },
      'gui': {
        modules: ['juce_gui_basics', 'juce_gui_extra'],
        classes: ['Component', 'Slider', 'Button', 'TextEditor', 'Graphics'],
        description: 'Graphical user interface components and painting',
      },
      'graphics': {
        modules: ['juce_graphics'],
        classes: ['Graphics', 'Image', 'Font', 'Colour'],
        description: '2D graphics rendering, fonts, colors, and image manipulation',
      },
      'midi': {
        modules: ['juce_audio_basics'],
        classes: ['MidiMessage', 'MidiInput', 'MidiOutput', 'MidiBuffer'],
        description: 'MIDI message handling, input/output devices',
      },
      'file': {
        modules: ['juce_core'],
        classes: ['File', 'FileInputStream', 'FileOutputStream', 'MemoryBlock'],
        description: 'File I/O, streams, and memory management',
      },
      'animation': {
        modules: ['juce_animation'],
        classes: ['AnimatedComponent', 'Timer'],
        description: 'Animation and timing utilities',
      },
    };

    let topicInfo = topicMap[topicLower];

    if (!topicInfo) {
      for (const [key, info] of Object.entries(topicMap)) {
        if (topicLower.includes(key) || key.includes(topicLower)) {
          topicInfo = info;
          break;
        }
      }
    }

    if (!topicInfo) {
      const tutorials = await fetchTutorials(sanitizedTopic);
      logger.info(`getTopicHelp - topic not mapped`, { topic: sanitizedTopic, tutorialsCount: tutorials.length });
      
      return {
        content: [{
          type: 'text' as const,
          text: JSON.stringify({
            topic: sanitizedTopic,
            found: false,
            suggestion: 'No specific topic mapping found.',
            tutorials,
            searchUrl: `${JUCE_DOCS_BASE}search.html?q=${encodeURIComponent(sanitizedTopic)}`,
          }, null, 2),
        }],
      };
    }

    const localIndex = loadLocalClassIndex();
    const relevantClasses = topicInfo.classes
      .map(c => localIndex.get(c))
      .filter((c): c is ClassInfo => c !== undefined);

    logger.info(`getTopicHelp completed`, { 
      topic: sanitizedTopic, 
      found: true,
      relatedClasses: relevantClasses.length,
      durationMs: Date.now() - startTime 
    });

    return {
      content: [{
        type: 'text' as const,
        text: JSON.stringify({
          topic: sanitizedTopic,
          found: true,
          description: topicInfo.description,
          relatedModules: topicInfo.modules,
          relatedClasses: relevantClasses,
          includeExamples,
          links: {
            tutorials: `${JUCE_TUTORIALS_BASE}?q=${encodeURIComponent(sanitizedTopic)}`,
            forum: `${JUCE_FORUM_BASE}?q=${encodeURIComponent(sanitizedTopic)}`,
            docs: `${JUCE_DOCS_BASE}search.html?q=${encodeURIComponent(sanitizedTopic)}`,
          },
        }, null, 2),
      }],
    };
  } catch (error) {
    logger.error('getTopicHelp failed', { error: serializeError(error) });
    throw error;
  }
}

// ============================================
// MCP Resources with pagination
// ============================================

export interface ResourcePage {
  resources: { uri: string; name: string; description: string }[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export function getResources(page: number = 0, pageSize: number = 50) {
  const localIndex = loadLocalClassIndex();
  const localModules = loadLocalModuleIndex();

  const classUris: { uri: string; name: string; description: string }[] = [];
  localIndex.forEach((info, name) => {
    classUris.push({
      uri: `${JUCE_DOCS_BASE}${info.href}`,
      name: name,
      description: info.description || `${info.module} class`,
    });
  });

  const moduleUris: { uri: string; name: string; description: string }[] = [];
  localModules.forEach((info) => {
    moduleUris.push({
      uri: `${JUCE_DOCS_BASE}${info.href}`,
      name: info.name,
      description: info.description,
    });
  });

  // Paginate class resources
  const startIndex = page * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedClasses = classUris.slice(startIndex, endIndex);

  return {
    classResources: paginatedClasses,
    moduleResources: moduleUris,
    pagination: {
      classes: {
        total: classUris.length,
        page,
        pageSize,
        hasMore: endIndex < classUris.length,
      },
      modules: {
        total: moduleUris.length,
        page: 0,
        pageSize: moduleUris.length,
        hasMore: false,
      },
    },
  };
}

// ============================================
// MCP Prompts
// ============================================

export function getPrompts() {
  return [
    {
      name: 'get_audio_processor_class',
      description: 'Get documentation for an AudioProcessor class and its key methods',
      arguments: [
        {
          name: 'className',
          description: 'Name of the AudioProcessor subclass (e.g., "MyProcessor")',
          required: true,
        },
      ],
    },
    {
      name: 'find_dsp_class',
      description: 'Find a DSP class for a specific purpose',
      arguments: [
        {
          name: 'purpose',
          description: 'What you want to do (e.g., "lowpass filter", "delay")',
          required: true,
        },
      ],
    },
    {
      name: 'create_plugin',
      description: 'Get started creating an audio plugin with JUCE',
      arguments: [
        {
          name: 'pluginType',
          description: 'Plugin type (VST3, AU, AAX, etc.)',
          required: false,
        },
      ],
    },
    {
      name: 'component_guide',
      description: 'Get help creating a GUI component',
      arguments: [
        {
          name: 'componentType',
          description: 'Type of component (button, slider, text editor, etc.)',
          required: true,
        },
      ],
    },
  ];
}

// ============================================
// Tool definitions for MCP server
// ============================================

export const tools = [
  {
    name: 'search_classes',
    description: 'Search for JUCE classes by name. Returns matching classes with their module and documentation links.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search query to find JUCE classes',
        },
        limit: {
          type: 'number',
          description: 'Maximum number of results to return',
          default: 20,
        },
        module: {
          type: 'string',
          description: 'Filter by module name (e.g., "juce_audio_basics")',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_class',
    description: 'Get detailed documentation for a specific JUCE class including methods, base classes, and examples.',
    inputSchema: {
      type: 'object',
      properties: {
        className: {
          type: 'string',
          description: 'Name of the JUCE class to retrieve',
        },
        includeMethods: {
          type: 'boolean',
          description: 'Include class methods',
          default: true,
        },
      },
      required: ['className'],
    },
  },
  {
    name: 'search_docs',
    description: 'Search across all JUCE documentation including classes, modules, and tutorials.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search query for JUCE documentation',
        },
        type: {
          type: 'string',
          enum: ['all', 'classes', 'modules', 'tutorials'],
          description: 'Type of documentation to search',
          default: 'all',
        },
        limit: {
          type: 'number',
          description: 'Maximum results per type',
          default: 10,
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_module',
    description: 'Get information about a specific JUCE module including its classes and description.',
    inputSchema: {
      type: 'object',
      properties: {
        moduleName: {
          type: 'string',
          description: 'Name of the JUCE module (with or without juce_ prefix)',
        },
        includeClasses: {
          type: 'boolean',
          description: 'Include classes in this module',
          default: true,
        },
      },
      required: ['moduleName'],
    },
  },
  {
    name: 'get_topic_help',
    description: 'Get help and overview for a specific JUCE topic (e.g., "audio", "dsp", "gui").',
    inputSchema: {
      type: 'object',
      properties: {
        topic: {
          type: 'string',
          description: 'Topic to get help on',
        },
        includeExamples: {
          type: 'boolean',
          description: 'Include example references',
          default: false,
        },
      },
      required: ['topic'],
    },
  },
];
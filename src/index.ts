import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  InitializeRequestSchema,
  ListResourcesRequestSchema,
  ListPromptsRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import {
  tools,
  searchClasses,
  getClassDetails,
  searchDocumentation,
  getModuleInfo,
  getTopicHelp,
  getResources,
  getPrompts,
} from './tools.js';
import { SearchClassesSchema, GetClassSchema, SearchDocsSchema, GetModuleSchema, GetTopicHelpSchema } from './schemas.js';
import { SERVER_NAME, SERVER_VERSION } from './constants.js';
import { createLogger } from './logger.js';
import { MCPError, serializeError } from './errors.js';
import { getHealthStatus, clearCaches } from './fetcher.js';
import { sanitizeUri } from './validation.js';

const logger = createLogger('server');

// ============================================
// Graceful shutdown handling
// ============================================

let isShuttingDown = false;
const shutdownHandlers: (() => Promise<void>)[] = [];

async function gracefulShutdown(signal: string): Promise<void> {
  if (isShuttingDown) {
    logger.warn('Shutdown already in progress');
    return;
  }
  
  isShuttingDown = true;
  logger.info(`Received ${signal}, starting graceful shutdown...`);
  
  // Execute shutdown handlers in reverse order
  for (const handler of shutdownHandlers.reverse()) {
    try {
      await handler();
    } catch (error) {
      logger.error('Shutdown handler failed', { error: serializeError(error) });
    }
  }
  
  logger.info('Graceful shutdown complete');
  process.exit(0);
}

function registerShutdownHandler(handler: () => Promise<void>): void {
  shutdownHandlers.push(handler);
}

// Register signal handlers
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// ============================================
// JUCE MCP Server
// ============================================

class JuceMCPServer {
  private server: Server;
  private startTime: number;

  constructor() {
    this.startTime = Date.now();
    
    this.server = new Server(
      {
        name: SERVER_NAME,
        version: SERVER_VERSION,
      },
      {
        capabilities: {
          tools: {},
          resources: {},
          prompts: {},
        },
      }
    );

    this.setupHandlers();
    
    // Register shutdown handler to clear caches
    registerShutdownHandler(async () => {
      clearCaches();
      logger.info('Caches cleared on shutdown');
    });
  }

  private setupHandlers() {
    // Initialize handler
    this.server.setRequestHandler(InitializeRequestSchema, async () => ({
      protocolVersion: '2024-11-05',
      capabilities: {
        tools: {},
        resources: {},
        prompts: {},
      },
      serverInfo: {
        name: SERVER_NAME,
        version: SERVER_VERSION,
      },
    }));

    // List tools handler
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools,
    }));

    // List resources handler with pagination support
    this.server.setRequestHandler(ListResourcesRequestSchema, async (request) => {
      try {
        const page = request.params?.cursor ? 
          parseInt(request.params.cursor as string, 10) : 0;
        const pageSize = 50; // Fixed page size for resources
        
        const { classResources, moduleResources, pagination } = getResources(page, pageSize);

        const response: {
          resources: { uri: string; name: string; description: string; mimeType: string }[];
          nextCursor?: string;
        } = {
          resources: [
            ...moduleResources.map(m => ({
              uri: m.uri,
              name: `JUCE ${m.name} module`,
              description: m.description || `JUCE module`,
              mimeType: 'text/html' as const,
            })),
            ...classResources.map(c => ({
              uri: c.uri,
              name: `JUCE ${c.name} class`,
              description: c.description || `JUCE class`,
              mimeType: 'text/html' as const,
            })),
          ],
        };

        // Add cursor for pagination if there are more results
        if (pagination.classes.hasMore) {
          response.nextCursor = String(page + 1);
        }

        return response;
      } catch (error) {
        logger.error('ListResources failed', { error: serializeError(error) });
        throw error;
      }
    });

    // List prompts handler
    this.server.setRequestHandler(ListPromptsRequestSchema, async () => {
      const prompts = getPrompts();

      return {
        prompts: prompts.map(p => ({
          name: p.name,
          description: p.description,
          arguments: p.arguments.map(a => ({
            name: a.name,
            description: a.description,
            required: a.required,
          })),
        })),
      };
    });

    // Read resource handler with proper URI validation
    this.server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
      try {
        const { uri } = request.params;
        
        // Validate URI
        const sanitizedUri = sanitizeUri(uri);
        
        // Parse the URI to determine what to return
        if (sanitizedUri.includes('classjuce')) {
          const className = sanitizedUri.split('classjuce_1_1')[1]?.replace('.html', '').replace(/_1_1/g, '::');
          if (className) {
            const details = await getClassDetails({ className, includeMethods: true });
            return {
              contents: [{
                uri: sanitizedUri,
                mimeType: 'application/json',
                text: details.content[0].text,
              }],
            };
          }
        }

        // Default response for other URIs
        return {
          contents: [{
            uri: sanitizedUri,
            mimeType: 'text/html',
            text: `Redirect to ${sanitizedUri}`,
          }],
        };
      } catch (error) {
        logger.error('ReadResource failed', { uri: request.params.uri, error: serializeError(error) });
        return {
          contents: [{
            uri: request.params.uri,
            mimeType: 'text/plain',
            text: JSON.stringify({
              error: 'Failed to read resource',
              message: error instanceof Error ? error.message : String(error),
            }),
          }],
          isError: true,
        };
      }
    });

    // Call tool handler with comprehensive error handling
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;
      const startTime = Date.now();

      logger.info(`Tool call: ${name}`, { args });

      try {
        let result;

        switch (name) {
          case 'search_classes': {
            const parsed = SearchClassesSchema.parse(args);
            result = await searchClasses(parsed);
            break;
          }

          case 'get_class': {
            const parsed = GetClassSchema.parse(args);
            result = await getClassDetails(parsed);
            break;
          }

          case 'search_docs': {
            const parsed = SearchDocsSchema.parse(args);
            result = await searchDocumentation(parsed);
            break;
          }

          case 'get_module': {
            const parsed = GetModuleSchema.parse(args);
            result = await getModuleInfo(parsed);
            break;
          }

          case 'get_topic_help': {
            const parsed = GetTopicHelpSchema.parse(args);
            result = await getTopicHelp(parsed);
            break;
          }

          case '_health': {
            // Internal health check tool
            const health = getHealthStatus();
            return {
              content: [{
                type: 'text' as const,
                text: JSON.stringify({
                  ...health,
                  uptimeMs: Date.now() - this.startTime,
                  version: SERVER_VERSION,
                }, null, 2),
              }],
            };
          }

          case '_clear_caches': {
            // Internal cache clear tool (for debugging)
            clearCaches();
            return {
              content: [{
                type: 'text' as const,
                text: JSON.stringify({ success: true, message: 'Caches cleared' }),
              }],
            };
          }

          default:
            logger.warn(`Unknown tool requested: ${name}`);
            return {
              content: [{
                type: 'text' as const,
                text: JSON.stringify({
                  error: `Unknown tool: ${name}`,
                  availableTools: tools.map(t => t.name),
                  hint: 'Use search_classes, get_class, search_docs, get_module, or get_topic_help',
                }, null, 2),
              }],
              isError: true,
            };
        }

        const durationMs = Date.now() - startTime;
        logger.info(`Tool ${name} completed successfully`, { durationMs });

        return result;

      } catch (error) {
        const durationMs = Date.now() - startTime;
        
        if (error instanceof MCPError) {
          logger.error(`Tool ${name} failed (MCPError)`, {
            code: error.code,
            message: error.message,
            durationMs,
          });
          
          return {
            content: [{
              type: 'text' as const,
              text: JSON.stringify({
                error: error.name,
                code: error.code,
                message: error.message,
                details: error.details,
                durationMs,
              }, null, 2),
            }],
            isError: true,
          };
        }

        // Zod validation errors
        if (error instanceof Error && error.name === 'ZodError') {
          logger.error(`Tool ${name} failed (validation)`, {
            error: serializeError(error),
            durationMs,
          });
          
          return {
            content: [{
              type: 'text' as const,
              text: JSON.stringify({
                error: 'ValidationError',
                code: 'VALIDATION_ERROR',
                message: 'Invalid arguments provided',
                details: error instanceof Error ? error.message : String(error),
                hint: 'Check the tool description for valid parameter types',
                durationMs,
              }, null, 2),
            }],
            isError: true,
          };
        }

        // Unknown errors
        logger.error(`Tool ${name} failed (unknown)`, {
          error: serializeError(error),
          durationMs,
        });

        return {
          content: [{
            type: 'text' as const,
            text: JSON.stringify({
              error: 'InternalError',
              code: 'INTERNAL_ERROR',
              message: 'An unexpected error occurred',
              hint: 'Check server logs for details',
              durationMs,
            }, null, 2),
          }],
          isError: true,
        };
      }
    });
  }

  async start() {
    try {
      const transport = new StdioServerTransport();
      await this.server.connect(transport);
      
      logger.info(`${SERVER_NAME} v${SERVER_VERSION} started`);
      logger.info('Capabilities: tools, resources, prompts');
      logger.info(`Health check available via _health tool`);
      
      // Log startup complete to stderr (server output goes to stdout for MCP protocol)
      console.error(`[${SERVER_NAME}] Server ready`);
    } catch (error) {
      logger.error('Failed to start server', { error: serializeError(error) });
      throw error;
    }
  }
}

// Main entry point
const server = new JuceMCPServer();
server.start().catch((error) => {
  logger.error('Fatal: Server startup failed', { error: serializeError(error) });
  process.exit(1);
});

export { JuceMCPServer };
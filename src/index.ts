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

/**
 * JUCE MCP Server
 * 
 * An instantly queryable JUCE documentation reference that provides
 * tools for searching and navigating JUCE framework documentation.
 * 
 * Features:
 * - Tool-based queries for classes, modules, tutorials
 * - Resource URIs for direct documentation access
 * - Prompt templates for common patterns
 * - Online/offline fallback
 * - Request caching for performance
 */
class JuceMCPServer {
  private server: Server;

  constructor() {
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

    // List resources handler
    this.server.setRequestHandler(ListResourcesRequestSchema, async () => {
      const { classResources, moduleResources } = getResources();
      
      return {
        resources: [
          ...moduleResources.map(m => ({
            uri: m.uri,
            name: `JUCE ${m.name} module`,
            description: m.description || ` JUCE module`,
            mimeType: 'text/html',
          })),
          ...classResources.map(c => ({
            uri: c.uri,
            name: `JUCE ${c.name} class`,
            description: c.description || ` JUCE class`,
            mimeType: 'text/html',
          })),
        ],
      };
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

    // Read resource handler
    this.server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
      const { uri } = request.params;
      
      // Parse the URI to determine what to return
      if (uri.includes('classjuce')) {
        const className = uri.split('classjuce_1_1')[1]?.replace('.html', '').replace(/_1_1/g, '::');
        if (className) {
          const details = await getClassDetails({ className, includeMethods: true });
          return {
            contents: [{
              uri,
              mimeType: 'application/json',
              text: details.content[0].text,
            }],
          };
        }
      }
      
      return {
        contents: [{
          uri,
          mimeType: 'text/html',
          text: `Redirect to ${uri}`,
        }],
      };
    });

    // Call tool handler
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'search_classes': {
            const parsed = SearchClassesSchema.parse(args);
            return await searchClasses(parsed);
          }

          case 'get_class': {
            const parsed = GetClassSchema.parse(args);
            return await getClassDetails(parsed);
          }

          case 'search_docs': {
            const parsed = SearchDocsSchema.parse(args);
            return await searchDocumentation(parsed);
          }

          case 'get_module': {
            const parsed = GetModuleSchema.parse(args);
            return await getModuleInfo(parsed);
          }

          case 'get_topic_help': {
            const parsed = GetTopicHelpSchema.parse(args);
            return await getTopicHelp(parsed);
          }

          default:
            return {
              content: [{
                type: 'text' as const,
                text: JSON.stringify({
                  error: `Unknown tool: ${name}`,
                  availableTools: tools.map(t => t.name),
                }, null, 2),
              }],
              isError: true,
            };
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return {
          content: [{
            type: 'text' as const,
            text: JSON.stringify({
              error: 'Tool execution failed',
              message: errorMessage,
              tool: name,
            }, null, 2),
          }],
          isError: true,
        };
      }
    });
  }

  async start() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error(`${SERVER_NAME} v${SERVER_VERSION} started.`);
    console.error('Capabilities: tools, resources, prompts');
  }
}

// Main entry point
const server = new JuceMCPServer();
server.start().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

export { JuceMCPServer };
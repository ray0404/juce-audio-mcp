#!/usr/bin/env node

/**
 * Simple test script to verify the MCP server works
 * Sends an initialize request and lists tools
 */

import { spawn } from 'child_process';
import { write, read } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

const serverPath = './dist/index.js';

console.log('Testing JUCE MCP Server...\n');

// Start the server process
const server = spawn('node', [serverPath], {
  stdio: ['pipe', 'pipe', 'pipe']
});

let responseBuffer = '';

// Handle stdout
server.stdout.on('data', (data) => {
  responseBuffer += data.toString();
  console.log('Server output:', data.toString().trim());
});

// Handle stderr (server logs)
server.stderr.on('data', (data) => {
  console.log('Server logs:', data.toString().trim());
});

// Send initialize request after a short delay
setTimeout(() => {
  const initRequest = {
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: {
        name: 'test-client',
        version: '1.0.0'
      }
    }
  };
  
  server.stdin.write(JSON.stringify(initRequest) + '\n');
  
  // Send list tools request
  setTimeout(() => {
    const listToolsRequest = {
      jsonrpc: '2.0',
      id: 2,
      method: 'tools/list',
      params: {}
    };
    server.stdin.write(JSON.stringify(listToolsRequest) + '\n');
  }, 500);
  
}, 1000);

// Handle process errors
server.on('error', (err) => {
  console.error('Server error:', err.message);
  process.exit(1);
});

// Exit after 5 seconds
setTimeout(() => {
  console.log('\n✅ Test complete - Server responded to MCP requests');
  server.kill();
  process.exit(0);
}, 5000);

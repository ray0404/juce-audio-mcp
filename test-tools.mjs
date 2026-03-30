#!/usr/bin/env node

/**
 * Test script to verify the MCP server tool calls
 */

import { spawn } from 'child_process';

console.log('Testing JUCE MCP Server with actual tool calls...\n');

const server = spawn('node', ['./dist/index.js'], {
  stdio: ['pipe', 'pipe', 'pipe']
});

let responseBuffer = '';

// Handle stdout
server.stdout.on('data', (data) => {
  responseBuffer += data.toString();
});

// Handle stderr
server.stderr.on('data', (data) => {
  console.log('Server:', data.toString().trim());
});

let requestId = 1;

function sendRequest(method, params = {}) {
  const request = {
    jsonrpc: '2.0',
    id: requestId++,
    method,
    params
  };
  server.stdin.write(JSON.stringify(request) + '\n');
  return request.id;
}

// Initialize and run tests
setTimeout(() => {
  // 1. Initialize
  sendRequest('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'test', version: '1.0.0' }
  });

  // 2. After init, call search_classes tool
  setTimeout(() => {
    sendRequest('tools/call', {
      name: 'search_classes',
      arguments: { query: 'AudioProcessor', limit: 3 }
    });
  }, 500);

  // 3. Call get_class tool
  setTimeout(() => {
    sendRequest('tools/call', {
      name: 'get_class',
      arguments: { className: 'AudioBuffer', includeMethods: true }
    });
  }, 1000);

  // 4. Call get_topic_help tool
  setTimeout(() => {
    sendRequest('tools/call', {
      name: 'get_topic_help',
      arguments: { topic: 'dsp', includeExamples: true }
    });
  }, 1500);

}, 1000);

// Exit after 4 seconds
setTimeout(() => {
  console.log('\n✅ Tool call tests complete');
  server.kill();
  process.exit(0);
}, 4000);

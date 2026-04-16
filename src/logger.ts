/**
 * Structured logging for the JUCE MCP Server
 * Provides configurable log levels and structured output
 */

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

const LOG_LEVEL_NAMES = ['DEBUG', 'INFO', 'WARN', 'ERROR'];

export interface LogEntry {
  timestamp?: string;
  level: string;
  message: string;
  context?: Record<string, unknown>;
}

export interface LoggerOptions {
  level: LogLevel;
  includeTimestamp?: boolean;
  includeContext?: boolean;
}

const DEFAULT_OPTIONS: Required<LoggerOptions> = {
  level: LogLevel.INFO,
  includeTimestamp: true,
  includeContext: true,
};

class Logger {
  private level: LogLevel;
  private includeTimestamp: boolean;
  private includeContext: boolean;

  constructor(options: Partial<LoggerOptions> = {}) {
    this.level = options.level ?? DEFAULT_OPTIONS.level;
    this.includeTimestamp = options.includeTimestamp ?? DEFAULT_OPTIONS.includeTimestamp;
    this.includeContext = options.includeContext ?? DEFAULT_OPTIONS.includeContext;
  }

  setLevel(level: LogLevel): void {
    this.level = level;
  }

  private shouldLog(level: LogLevel): boolean {
    return level >= this.level;
  }

  private formatEntry(level: LogLevel, message: string, context?: Record<string, unknown>): string {
    const entry: LogEntry = {
      level: LOG_LEVEL_NAMES[level],
      message,
    };

    if (this.includeTimestamp) {
      entry.timestamp = new Date().toISOString();
    }

    if (this.includeContext && context) {
      entry.context = context;
    }

    return JSON.stringify(entry);
  }

  debug(message: string, context?: Record<string, unknown>): void {
    if (this.shouldLog(LogLevel.DEBUG)) {
      console.error(this.formatEntry(LogLevel.DEBUG, message, context));
    }
  }

  info(message: string, context?: Record<string, unknown>): void {
    if (this.shouldLog(LogLevel.INFO)) {
      console.error(this.formatEntry(LogLevel.INFO, message, context));
    }
  }

  warn(message: string, context?: Record<string, unknown>): void {
    if (this.shouldLog(LogLevel.WARN)) {
      console.error(this.formatEntry(LogLevel.WARN, message, context));
    }
  }

  error(message: string, context?: Record<string, unknown>): void {
    if (this.shouldLog(LogLevel.ERROR)) {
      console.error(this.formatEntry(LogLevel.ERROR, message, context));
    }
  }

  // Log MCP request/response
  logRequest(toolName: string, args: Record<string, unknown>, durationMs?: number): void {
    this.info(`MCP Request: ${toolName}`, {
      args: this.sanitizeArgs(args),
      durationMs,
    });
  }

  logResponse(toolName: string, success: boolean, durationMs?: number, error?: string): void {
    const level = success ? LogLevel.INFO : LogLevel.ERROR;
    if (this.shouldLog(level)) {
      console.error(this.formatEntry(
        level,
        `MCP Response: ${toolName} - ${success ? 'success' : 'failed'}`,
        { success, durationMs, error }
      ));
    }
  }

  // Sanitize sensitive args from logging
  private sanitizeArgs(args: Record<string, unknown>): Record<string, unknown> {
    const sanitized = { ...args };
    const sensitiveKeys = ['password', 'token', 'apiKey', 'secret', 'credential'];

    for (const key of Object.keys(sanitized)) {
      if (sensitiveKeys.some(sk => key.toLowerCase().includes(sk))) {
        sanitized[key] = '[REDACTED]';
      }
    }

    return sanitized;
  }
}

// Parse log level from environment
function parseLogLevel(envValue: string | undefined): LogLevel {
  if (envValue === undefined) {
    return LogLevel.INFO;
  }
  const num = parseInt(envValue, 10);
  if (isNaN(num) || num < 0 || num > 3) {
    return LogLevel.INFO;
  }
  return num as LogLevel;
}

// Global logger instance
export const logger = new Logger({
  level: parseLogLevel(process.env.LOG_LEVEL),
});

// Export a child logger factory for component-specific logging
export function createLogger(component: string): Pick<Logger, 'debug' | 'info' | 'warn' | 'error'> {
  return {
    debug: (msg: string, ctx?: Record<string, unknown>) =>
      logger.debug(`[${component}] ${msg}`, ctx),
    info: (msg: string, ctx?: Record<string, unknown>) =>
      logger.info(`[${component}] ${msg}`, ctx),
    warn: (msg: string, ctx?: Record<string, unknown>) =>
      logger.warn(`[${component}] ${msg}`, ctx),
    error: (msg: string, ctx?: Record<string, unknown>) =>
      logger.error(`[${component}] ${msg}`, ctx),
  };
}
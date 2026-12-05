/**
 * Enterprise logging types for Bun JSONL integration
 */

export type LogLevelType = "debug" | "info" | "warn" | "error" | "success";

export interface LogEntry {
	level: LogLevelType;
	message: string;
	timestamp: string;
	sessionId?: string;
	version?: string;
	service?: string;
	metadata?: Record<string, unknown>;
	correlationId?: string;
	userId?: string;
}

export interface LogSession {
	timestamp: string;
	type: "log_session_start" | "log_session_end";
	version: string;
	bun_version: string;
	node_env: string;
	sessionId: string;
}

export interface LoggerConfig {
	logFile?: string;
	terminal?: boolean;
	level?: LogLevelType;
	service?: string;
	enableColors?: boolean;
	enableMetrics?: boolean;
	bufferSize?: number;
	flushInterval?: number;
}

export interface LoggerMetrics {
	totalLogs: number;
	logsByLevel: Record<LogLevelType, number>;
	errorRate: number;
	averageLogSize: number;
	bufferUtilization: number;
	lastFlushTime: string;
}

export interface LogBuffer {
	entries: LogEntry[];
	maxSize: number;
	flushInterval: number;
	lastFlush: number;
	isFlushing: boolean;
}

export interface LogFilter {
	levels?: LogLevelType[];
	services?: string[];
	timeRange?: {
		start: string;
		end: string;
	};
	correlationId?: string;
	userId?: string;
	metadata?: Record<string, any>;
}

export interface LogSearchResult {
	entries: LogEntry[];
	total: number;
	page: number;
	pageSize: number;
	hasMore: boolean;
}

export interface LogFormatter {
	format: "json" | "text" | "jsonl" | "custom";
	colors?: boolean;
	timestamp?: boolean;
	metadata?: boolean;
	custom?: (entry: LogEntry) => string;
}

export interface LogTransport {
	type: "file" | "console" | "http" | "websocket" | "database";
	config: Record<string, any>;
	enabled: boolean;
	level: LogLevelType;
}

export interface LogRotation {
	enabled: boolean;
	maxSize: number;
	maxFiles: number;
	compress: boolean;
	pattern: string;
}

export interface LoggerOptions extends LoggerConfig {
	transports?: LogTransport[];
	rotation?: LogRotation;
	buffer?: LogBuffer;
	formatter?: LogFormatter;
	metrics?: boolean;
	correlationId?: boolean;
	structured?: boolean;
}

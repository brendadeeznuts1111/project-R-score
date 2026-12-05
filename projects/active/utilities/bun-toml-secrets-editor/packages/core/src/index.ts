// EMERGENCY STUB - Migration in progress
import pkg from "../package.json";

export const VERSION = pkg.version;
export class LoggerStub {
	info(m: string, meta?: any) {
		console.info(`[INFO] ${m}`, meta || "");
	}
	error(m: string, meta?: any) {
		console.error(`[ERROR] ${m}`, meta || "");
	}
	debug(m: string, meta?: any) {
		console.info(`[DEBUG] ${m}`, meta || "");
	}
	warn(m: string, meta?: any) {
		console.warn(`[WARN] ${m}`, meta || "");
	}
	success(m: string, meta?: any) {
		console.info(`[SUCCESS] ${m}`, meta || "");
	}
}
export const getLogger = () => new LoggerStub();
export const resetLogger = () => {};
export const isInternalIP = (url: string): boolean => {
	let host: string;
	try {
		host = new URL(url).hostname;
		if (!host) throw new Error("empty hostname");
	} catch {
		// Bare host[:port][/path] without a scheme (also catches inputs like
		// "localhost:3000" that URL parses as a scheme with empty hostname).
		const bare = url.split("/")[0] ?? url;
		host = bare.startsWith("[")
			? bare.slice(1, bare.indexOf("]"))
			: (bare.split(":")[0] ?? bare);
	}
	const h = host.toLowerCase().replace(/^\[|\]$/g, "");
	if (h === "localhost" || h === "::1" || h === "0.0.0.0") {
		return true;
	}
	const octets = h.split(".");
	if (octets.length !== 4) {
		return false;
	}
	const [a, b] = octets.map(Number);
	if (a === 10 || a === 127) return true;
	if (a === 192 && b === 168) return true;
	if (a === 172 && b !== undefined && b >= 16 && b <= 31) return true;
	return false;
};
export interface ProfileConfig {
	name: string;
	version?: string;
}
export interface LogEntry {
	level: string;
	message: string;
	timestamp?: string;
	meta?: any;
}
export interface RSSFeedConfig {
	id: string;
	url: string;
	title?: string;
}
export interface BridgeOptions {
	strict?: boolean;
	timeout?: number;
}
export class SecurityError extends Error {}

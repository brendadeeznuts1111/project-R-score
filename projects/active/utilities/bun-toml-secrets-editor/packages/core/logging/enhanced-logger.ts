// Canonical implementation lives in @bun-toml/logger (packages/logger/src/enhanced.ts).
// This shim keeps the historical core/logging/enhanced-logger import path working
// (profiler bridge, @bun-toml/core "./logger" export) without a second copy.
export * from "../../logger/src/enhanced";

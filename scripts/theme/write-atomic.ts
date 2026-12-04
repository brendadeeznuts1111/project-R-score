import { rename } from "node:fs/promises";
import { tmpdir } from "node:os";
import { joinPath } from "../../lib/path-bun";

// Atomic write: write to temp then rename.
export async function writeAtomic(path: string, content: string): Promise<void> {
  const tmp = joinPath(tmpdir(), `theme-${Date.now()}.tmp`);
  await Bun.write(tmp, content);
  await rename(tmp, path);
}
import { existsSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const targets = [".next", "tsconfig.tsbuildinfo"];

function removeWithRetry(targetPath) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      rmSync(targetPath, {
        force: true,
        recursive: true,
        maxRetries: 5,
        retryDelay: 100
      });
      return;
    } catch (error) {
      if (error && typeof error === "object" && error.code === "ENOENT") {
        return;
      }

      if (attempt === 4) {
        throw error;
      }
    }
  }
}

for (const target of targets) {
  const absolutePath = resolve(process.cwd(), target);

  if (existsSync(absolutePath)) {
    removeWithRetry(absolutePath);
  }
}

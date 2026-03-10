import { existsSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const targets = [".next", "tsconfig.tsbuildinfo"];

for (const target of targets) {
  const absolutePath = resolve(process.cwd(), target);

  if (existsSync(absolutePath)) {
    rmSync(absolutePath, { force: true, recursive: true });
  }
}

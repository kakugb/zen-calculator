// Cross-platform copy of calculator JSON definitions into dist/
// (replaces `cp -r`, which does not exist on Windows cmd).
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pkgRoot = join(here, "..");
const src = join(pkgRoot, "src", "definitions");
const dest = join(pkgRoot, "dist", "definitions");

if (!existsSync(src)) {
  console.error(`definitions source folder not found: ${src}`);
  process.exit(1);
}
mkdirSync(join(pkgRoot, "dist"), { recursive: true });
cpSync(src, dest, { recursive: true });
console.log(`Copied definitions: ${src} -> ${dest}`);

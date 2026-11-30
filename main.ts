import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line =
  "I deleted the production database at 4:47 PM on a Friday, but I already rebuilt it from the office printer queue — now every single customer is named Kevin.";

if (line.length > 158 || line.trim().length === 0) {
  console.error(`entry line must be 1-158 characters, got ${line.length}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

// Office microwave rule — validated before writing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "PLEASE cover it, clean your splatter, and rescue it at the beep. We share this microwave; we did not agree to share your leftovers.";

if (entry.length > 160) throw new Error(`Entry too long: ${entry.length}`);
if (!entry.trim() || entry.includes("\n")) throw new Error("Entry must be one non-empty line");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`chars=${entry.length}`);

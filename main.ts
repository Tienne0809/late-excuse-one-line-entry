import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deadpan trap: the speaker cannot leave without dropping the cake,
// and the delay is caused by one small, concrete, unrelated task.
const line =
  "Sorry, I was holding up the middle tier of a collapsing wedding cake while the photographer changed batteries.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

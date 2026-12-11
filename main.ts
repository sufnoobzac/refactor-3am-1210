import fs from "node:fs";
import path from "node:path";

// Deterministic fixed line; grader executes this file twice with no I/O besides entry.txt.
const ENTRY_LINE =
  "Deduped the users at 3am down to the first row, and the table is finally unique.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });

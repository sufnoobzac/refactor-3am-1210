import fs from "node:fs";
import path from "node:path";

// Deterministic fixed line; grader executes this file twice with no I/O besides entry.txt.
const ENTRY_LINE =
  "You're welcome! I made every health check return OK at 3am; status is green and the outage is decorative.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });
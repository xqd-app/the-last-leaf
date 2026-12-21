import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I used to drop a leaf to remind you to water me. I'm keeping this one.";
const directory = process.argv[2] ?? "/output";
mkdirSync(directory, { recursive: true });
writeFileSync(join(directory, "entry.txt"), line, "utf8");

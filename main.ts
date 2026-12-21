import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const LINE =
  "Three yellowed leaves on your clean floor, and my water sits untouched on the shelf. I have stopped turning toward the window.";

const MAX_CHARS = 160;
const FILENAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";

function outputDirFrom(argv: readonly string[]): string {
  const dir = argv.find((arg) => arg.trim() !== "");
  return dir ?? DEFAULT_OUTPUT_DIR;
}

function assertValidLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Entry must not be blank");
  }
  if (/[\r\n\u0085\u2028\u2029]/.test(line)) {
    throw new Error("Entry must be a single line");
  }
  const chars = [...line].length;
  if (chars > MAX_CHARS) {
    throw new Error(`Entry must be at most ${MAX_CHARS} characters, got ${chars}`);
  }
}

async function main(): Promise<void> {
  assertValidLine(LINE);
  const dir = path.resolve(outputDirFrom(process.argv.slice(2)));
  await mkdir(dir, { recursive: true });
  const file = path.join(dir, FILENAME);
  await writeFile(file, LINE, "utf8");
  console.log(`Wrote ${[...LINE].length} characters to ${file}`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err);
  process.exitCode = 1;
});

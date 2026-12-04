// Entry runner for Node 22: prints entry.txt (the cat's one-star review) to stdout.
//
// The review text lives in a sibling file, so this script first figures out
// its own directory from its module URL, then reads entry.txt from there.
// Any failure to read the file is reported on stderr and ends the process
// with exit code 1.

import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const reviewFile = join(scriptDir, "entry.txt");

try {
  const reviewText = await readFile(reviewFile, "utf8");
  process.stdout.write(reviewText);
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`Could not read entry.txt: ${reason}`);
  process.exit(1);
}

// Entry runner: prints the cat's one-star review stored in entry.txt.

import { dirname, fromFileUrl, join } from "jsr:@std/path@1";

function entryPath(): string {
  const here = dirname(fromFileUrl(import.meta.url));
  return join(here, "entry.txt");
}

async function loadReviewText(): Promise<string> {
  return await Deno.readTextFile(entryPath());
}

async function main(): Promise<void> {
  try {
    const review = await loadReviewText();
    await Deno.stdout.write(new TextEncoder().encode(review));
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    console.error(`Unable to read entry.txt: ${detail}`);
    Deno.exit(1);
  }
}

if (import.meta.main) {
  await main();
}

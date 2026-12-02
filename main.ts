// Entry program for the make.fun bounty
// "Quote-Tweet HanifF's Post: X Engagement Race".
//
// The whole job of this program is to hand the house the address of the
// entry's X post: it copies POST.json from the repository root into the
// output directory, byte for byte. The house reads the post itself through
// FxTwitter and writes its own counts beside it; nothing this program says
// about the post is scored.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POST.json");
const targetPath = join(outDir, "POST.json");

// Read the file first so a missing or malformed POST.json fails loudly
// here instead of shipping an entry the gate cannot read.
const raw = readFileSync(sourcePath, "utf8");
const parsed: unknown = JSON.parse(raw);

if (
  typeof parsed !== "object" ||
  parsed === null ||
  typeof (parsed as { url?: unknown }).url !== "string"
) {
  throw new Error('POST.json must be a JSON object holding a "url" string');
}

// The gate only accepts an X post address: x.com or twitter.com (www. or
// mobile. allowed), /<handle>/status/<digits> or /i/web/status/<digits>,
// with any query or fragment read past. Check that shape here so a typo
// fails in this run, not at submission.
const postUrl = (parsed as { url: string }).url;
const postUrlPattern =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[A-Za-z0-9_]{1,15}\/status|i\/web\/status)\/\d+(?:[?#].*)?$/;
if (!postUrlPattern.test(postUrl)) {
  throw new Error(`POST.json url is not an X post address: ${postUrl}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(sourcePath, targetPath);

console.log(`POST.json copied to ${targetPath}`);

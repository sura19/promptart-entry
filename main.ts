// 1 Prompt Art entry (make.fun bounty u-freigeist-...-93729104).
//
// The entry itself is a public X post carrying a native video about
// 1 Prompt Art. This program's only job is to hand the house the post's
// address: it copies POST.json from this repository into the output
// directory, byte for byte. The house then reads the post itself
// (its text, its native video, its public counts) through FxTwitter;
// nothing written here about the post counts.
//
// Node 22 standard library only, no network.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POST.json");

// Fail loudly on a malformed post file instead of handing the house
// bytes it cannot read: POST.json must be a JSON object whose "url"
// names the X post (https://x.com/<handle>/status/<id>).
const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));
const url =
  typeof parsed === "object" && parsed !== null && "url" in parsed
    ? (parsed as { url: unknown }).url
    : undefined;
if (typeof url !== "string" || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\//.test(url)) {
  throw new Error(`POST.json does not name an X post url: ${String(url)}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POST.json"));
console.log(`POST.json copied to ${outputDir} (${url})`);

// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
// Node 22+ standard library only. All it does is copy POSTS.json from the
// repository root into the output directory and exit 0. The entry itself is
// the X posts listed in POSTS.json: the house reads that file from the
// repository and scores the posts' reposts, quotes and likes on X, so nothing
// this program writes is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader's container the bot directory is /bot and the output
// directory is /output; the two environment variables stand in for them
// when running locally.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
const target = join(outputDir, "POSTS.json");

if (!existsSync(source)) {
  console.error(`POSTS.json not found in ${botDir}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`Failed to copy ${source} to ${target}: ${(error as Error).message}`);
  process.exit(1);
}

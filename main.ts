// makefun-x-reposts-02 entry (Node 22+, standard library only).
//
// The entry is the six X posts themselves: quotes by @danlndah of six different
// make.fun pool posts, each carrying @makefunai and the play code
// makefun-pixel-thunder-needle. This program only hands their addresses to the
// gate: it copies POSTS.json from the repository root to /output/POSTS.json,
// where the gate reads it. Nothing it writes about the posts is scored.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// out/POSTS.json is then byte for byte this directory's POSTS.json.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR || '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// An empty env value is treated as unset, so a caller that exports an empty
// MAKEFUN_BOT_DIR still gets the /bot default instead of a broken path.
mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  const msg = (err as Error).message;
  const reason = (err as NodeJS.ErrnoException).code === 'ENOENT'
    ? `POSTS.json not found in ${BOT_DIR}`
    : `POSTS.json could not be read from ${BOT_DIR}`;
  console.error(`${reason}: ${msg}`);
  process.exit(1);
}

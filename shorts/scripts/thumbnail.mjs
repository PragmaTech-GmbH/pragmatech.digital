// usage: node scripts/thumbnail.mjs <id>   (id from src/thumbnails/registry.ts)
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const thumbnailId = process.argv[2];

if (!thumbnailId) {
  console.error('usage: node scripts/thumbnail.mjs <id>');
  process.exit(1);
}

// JPEG keeps the file below the 2 MB limit of YouTube thumbnails
execFileSync(
  'npx',
  [
    'remotion', 'still', 'src/index.ts', `thumbnail-${thumbnailId}`, `out/thumbnail-${thumbnailId}.jpg`,
    '--image-format=jpeg', '--jpeg-quality=92',
  ],
  { cwd: rootDir, stdio: 'inherit' },
);

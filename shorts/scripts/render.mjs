// usage: node scripts/render.mjs <id> [--slides-only]
// <id> is the deck name in decks/ and the composition id in src/registry.tsx
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const deckIds = readdirSync(path.join(rootDir, 'decks')).map((fileName) => fileName.replace(/\.md$/, ''));
const [requestedId, option] = process.argv.slice(2);

if (!requestedId || (requestedId !== 'all' && !deckIds.includes(requestedId))) {
  console.error(`usage: node scripts/render.mjs <${deckIds.join('|')}|all> [--slides-only]`);
  process.exit(1);
}

const run = (command, commandArguments) => execFileSync(command, commandArguments, { cwd: rootDir, stdio: 'inherit' });
const isSlidesOnly = option === '--slides-only';

for (const deckId of requestedId === 'all' ? deckIds : [requestedId]) {
  const slideDir = path.join(rootDir, 'public', 'slides', deckId);
  rmSync(slideDir, { recursive: true, force: true });
  mkdirSync(slideDir, { recursive: true });
  run('marp', [
    '--engine', './theme/engine.js',
    '--theme-set', './theme/pragmatech.css', './theme/pragmatech-short.css',
    '--html', '--allow-local-files', '--no-stdin',
    '--images', 'png',
    '-o', path.join(slideDir, 'slide.png'),
    '--', `decks/${deckId}.md`,
  ]);
  if (!isSlidesOnly) {
    run('npx', ['remotion', 'render', 'src/index.ts', deckId, `out/${deckId}.mp4`, '--codec=h264', '--crf=18']);
  }
}

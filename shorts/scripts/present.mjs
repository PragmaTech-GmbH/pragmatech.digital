// Builds the presenter page and serves public/ on localhost
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const context = await esbuild.context({
  absWorkingDir: rootDir,
  entryPoints: ['src/presenter.tsx'],
  outfile: 'public/presenter-bundle.js',
  bundle: true,
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
});
await context.watch();
await context.serve({ servedir: path.join(rootDir, 'public'), host: '127.0.0.1', port: 4455 });
console.log('Presenter: http://127.0.0.1:4455/?id=tip-01');

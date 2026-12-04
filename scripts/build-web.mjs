// Copies the web app's runtime files into www/ for the Android (Capacitor) build.
// The game is served from the repo root (GitHub Pages), so everything is copied except
// development and packaging folders.
import { cpSync, mkdirSync, rmSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'www');
const SKIP = new Set(['www', 'android', 'node_modules', 'scripts', 'tests', 'tools', 'docs', 'store',
  '.git', '.github', '.gitignore', '.claude', 'package.json', 'package-lock.json', 'capacitor.config.json',
  'README.md', 'LICENSE', 'CLAUDE.md']);

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
let n = 0;
for (const name of readdirSync(root)) {
  if (SKIP.has(name) || name.startsWith('.')) continue;
  cpSync(join(root, name), join(out, name), { recursive: true });
  n++;
}
console.log(`Copied ${n} top-level items to www/`);

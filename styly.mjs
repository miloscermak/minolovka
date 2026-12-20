// Vygeneruje styly Tailwindu z tříd použitých v index.html a vloží je zpět do téhož souboru.
// Spusť po každé změně, která přidá novou třídu: node styly.mjs
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const FILE = new URL('index.html', import.meta.url);
const BLOCK = /(<style id="tailwind">)[\s\S]*?(<\/style>)/;

const html = readFileSync(FILE, 'utf8');
if (!BLOCK.test(html)) throw new Error('V index.html chybí <style id="tailwind">');

// Starý výstup se vynechá, jinak by v něm navždy zůstávaly i nepoužívané třídy
const dir = mkdtempSync(join(tmpdir(), 'minolovka-'));
try {
  const source = join(dir, 'index.html');
  const input = join(dir, 'input.css');
  const output = join(dir, 'output.css');
  writeFileSync(source, html.replace(BLOCK, ''));
  writeFileSync(input, '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
  execFileSync('npx', ['-y', 'tailwindcss@3.4.17', '-i', input, '-o', output, '--content', source, '--minify'], { stdio: 'inherit', cwd: dir });
  const css = readFileSync(output, 'utf8').trim();
  writeFileSync(FILE, html.replace(BLOCK, (_, open, close) => open + css + close));
  console.log(`Vloženo ${(css.length / 1024).toFixed(1)} kB stylů.`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}

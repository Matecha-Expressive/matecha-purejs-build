#!/usr/bin/env node
/**
 * Build  matecha-<version>-all.js  from src/all.js.   Usage:  node scripts/build.mjs
 * Dependency-free: the sources use one-line `import`/`export` statements and a single shared scope was the
 * original design (no name collisions), so modules are concatenated in dependency order.
 * If `esbuild` is installed a minified  matecha-<version>-all.min.js  is written as well.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const ENTRY = path.join(ROOT, 'src/all.js');
const OUT = path.join(ROOT, `matecha-${pkg.version}-all.js`);

const RE_SIDE = /^import\s+'([^']+)';\s*$/;
const RE_IMPORT = /^import\s+\{[^}]*\}\s+from\s+'([^']+)';\s*$/;
const RE_REEXPORT = /^export\s+\{([^}]*)\}\s+from\s+'([^']+)';\s*$/;
const RE_EXPORT_LIST = /^export\s+\{[^}]*\};\s*$/;
const RE_DECL = /^(?:export\s+)?(?:const|let|class|function)\s+([A-Za-z_$][\w$]*)/;

const order = [], seen = new Set(), publicNames = [], declared = new Map();
function visit(file) {
  if (seen.has(file)) return; seen.add(file);
  const lines = fs.readFileSync(file, 'utf8').split('\n'), kept = [];
  for (const line of lines) {
    let m;
    if ((m = line.match(RE_SIDE)) || (m = line.match(RE_IMPORT))) { visit(path.resolve(path.dirname(file), m[1])); continue; }
    if ((m = line.match(RE_REEXPORT))) { m[1].split(',').map(s => s.trim()).filter(Boolean).forEach(n => publicNames.push(n)); visit(path.resolve(path.dirname(file), m[2])); continue; }
    if (RE_EXPORT_LIST.test(line)) continue;
    const l = line.replace(/^export\s+(?=function|const|let|class)/, '');
    if ((m = l.match(RE_DECL))) {
      if (declared.has(m[1])) throw new Error(`name collision: ${m[1]} in ${path.relative(ROOT, file)} and ${path.relative(ROOT, declared.get(m[1]))}`);
      declared.set(m[1], file);
    }
    kept.push(l);
  }
  order.push({ file, code: kept.join('\n').replace(/^\s*\/\*\*\s*\n\s*\* @license[^]*?\*\/\n/, '').trim() });
}
visit(ENTRY);

const banner = `/**\n * @license\n * matecha ${pkg.version} — Material 3 Expressive web components (Apache-2.0)\n * API-compatible with @material/web v2.5.0: same tag names, attributes, properties, methods, events, slots, parts and\n * --md-sys-* / --md-<component>-* tokens. From-scratch, dependency-free.\n * Built from src/ by scripts/build.mjs — edit the sources, not this file.  Drop-in:  <script type="module" src="matecha-${pkg.version}-all.js">\n */\n`;
const parts = order.map(o => `/* ── ${path.relative(ROOT, o.file).split(path.sep).join('/')} ── */\n${o.code}`);
const exportsLine = publicNames.length ? `\nexport { ${[...new Set(publicNames)].join(', ')} };\n` : '';
fs.writeFileSync(OUT, banner + '\n' + parts.join('\n\n') + '\n' + exportsLine);
const kb = n => (n / 1024).toFixed(1) + ' kB';
console.log(`${path.basename(OUT)}  ${kb(fs.statSync(OUT).size)}  (${order.length} modules)`);

try {
  const esbuild = await import('esbuild');
  const min = OUT.replace(/\.js$/, '.min.js');
  await esbuild.build({ entryPoints: [OUT], outfile: min, minify: true, legalComments: 'inline', format: 'esm', target: 'es2022', allowOverwrite: true });
  console.log(`${path.basename(min)}  ${kb(fs.statSync(min).size)}`);
} catch { console.log('(esbuild not installed — skipped .min.js)'); }

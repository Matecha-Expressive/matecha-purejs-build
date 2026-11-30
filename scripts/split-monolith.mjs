#!/usr/bin/env node
/**
 * One-off migration tool: split the single-file matecha build into src/ modules.
 *   node scripts/split-monolith.mjs path/to/matecha-x.y.z-all.js
 *
 * - Top-level statements are assigned to a module by line boundaries (BOUNDS below).
 * - Dependencies are found with an AST scan; import / export lines are generated.
 * - Helpers (non-component declarations) shared between modules are moved to core/utils.js.
 * - `<md-xxx>` tags a component creates in its shadow DOM become side-effect imports, so a single
 *   component file is self-sufficient on the web.
 * Re-running overwrites src/ (except hand-written README.md / preview.png).
 */
import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';
import * as walk from 'acorn-walk';

const input = process.argv[2];
if (!input) { console.error('usage: split-monolith.mjs <monolith.js>'); process.exit(1); }
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'src');
const src = fs.readFileSync(input, 'utf8');

/* [first statement line, module]  — a statement belongs to the last boundary at or before its line */
const BOUNDS = [
  [1, 'core/mate-element'], [32, 'core/tokens'], [92, 'core/utils'], [95, 'core/mate-element'],
  [204, 'ripple'], [266, 'focus-ring'], [298, 'elevation'], [309, 'icon'], [318, 'divider'],
  [335, 'button'], [449, 'icon-button'], [510, 'fab'],
  [544, 'core/form-control'], [565, 'checkbox'], [607, 'radio'], [662, 'switch'], [714, 'slider'],
  [915, 'progress'], [1068, 'chip'], [1245, 'tabs'], [1358, 'core/utils'], [1401, 'list'],
  [1517, 'field'], [1626, 'text-field'], [1748, 'menu'], [1958, 'select'], [2056, 'search-bar'], [2100, 'dialog'],
  [2182, 'core/tokens'], [2266, 'core/utils'], [2287, 'connected-button-group'], [2331, 'split-button'],
  [2366, 'segmented-button'], [2416, 'fab-menu'], [2468, 'navigation-bar'], [2535, 'navigation-drawer'],
  [2586, 'top-app-bar'], [2637, 'snackbar'], [2671, 'tooltip'], [2712, 'card'], [2747, 'badge'], [2758, 'avatar'],
  [2775, 'loading-indicator'], [2806, 'toolbar'], [2824, 'swipe'],
  [2876, 'core/utils'], [2886, 'switch-bar'], [2934, 'top-popup'], [3008, 'pull-to-refresh'], [3072, 'search-view'],
  [3189, 'navigation-rail'], [3262, 'toggle-button'], [3280, 'bottom-app-bar'], [3309, 'bottom-sheet'],
  [3386, 'carousel'], [3457, 'text-field-group'], [3477, 'fab-toolbar'], [3545, 'core/utils'],
  [3546, 'core/picker-base'], [3610, 'time-picker'], [3714, 'date-picker'],
];
const CORE = new Set(['core/mate-element', 'core/tokens', 'core/utils', 'core/form-control', 'core/picker-base']);
const REG = '__registry__';
const fileOf = key => CORE.has(key) ? `src/${key}.js` : `src/components/${key}/md-${key}.js`;
const abs = key => path.join(ROOT, fileOf(key));

const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', locations: true });
const body = ast.body;
const lineEnd = (i) => {
  const s = body[i];
  if (body[i + 1] && body[i + 1].loc.start.line === s.loc.end.line) return s.end;
  const nl = src.indexOf('\n', s.end); return nl < 0 ? src.length : nl + 1;
};

const stmts = body.map((n, i) => {
  const from = i === 0 ? 0 : lineEnd(i - 1), to = lineEnd(i);
  let text = src.slice(from, to);
  const names = [];
  if (n.type === 'VariableDeclaration') n.declarations.forEach(d => { if (d.id.type !== 'Identifier') throw new Error('destructuring at ' + n.loc.start.line); names.push(d.id.name); });
  if ((n.type === 'ClassDeclaration' || n.type === 'FunctionDeclaration') && n.id) names.push(n.id.name);
  const line = n.loc.start.line;
  let home = BOUNDS.filter(b => b[0] <= line).pop()[1];
  if (src.slice(n.start, n.end).includes('MateChaComponents')) home = REG;
  // identifiers referenced
  const refs = new Set();
  walk.simple(n, {
    Identifier(x) { refs.add(x.name); },
    // assignment targets are walked as patterns, so register them explicitly
    AssignmentExpression(x) { if (x.left.type === 'Identifier') refs.add(x.left.name); },
    UpdateExpression(x) { if (x.argument.type === 'Identifier') refs.add(x.argument.name); },
  });
  // tags created in markup (for side-effect imports)
  const tags = new Set();
  const scanStr = s => { for (const m of s.matchAll(/<(md-[a-z0-9-]+)/g)) tags.add(m[1]); };
  walk.simple(n, {
    Literal(x) { if (typeof x.value === 'string') scanStr(x.value); },
    TemplateElement(x) { scanStr(x.value.cooked || ''); },
    CallExpression(x) { if (x.callee.property && x.callee.property.name === 'createElement' && x.arguments[0] && x.arguments[0].type === 'Literal' && /^md-/.test(x.arguments[0].value)) tags.add(x.arguments[0].value); },
    PropertyDefinition(x) { if (x.key && /Tag$/.test(x.key.name || '') && x.value && x.value.type === 'Literal' && /^md-/.test(String(x.value.value))) tags.add(x.value.value); },
  });
  let defines = null;
  if (n.type === 'ExpressionStatement' && n.expression.type === 'CallExpression' && n.expression.callee.name === 'defineElement') defines = n.expression.arguments[0].value;
  // strip big banner comments
  text = text.replace(/\/\*[^]*?\*\//g, c => /={10,}/.test(c) ? '' : c).replace(/^\s*\n/, '').replace(/\n{3,}/g, '\n\n');
  return { i, n, text, names, home, refs, tags, defines, line };
});

/* ---- owner map + elevate shared helpers to utils ---- */
const owner = new Map();
stmts.forEach(s => s.names.forEach(nm => owner.set(nm, s)));
const isComp = nm => /^Md[A-Z]/.test(nm);
const users = nm => { const o = owner.get(nm); return new Set(stmts.filter(s => s !== o && s.refs.has(nm) && s.home !== o.home).map(s => s.home)); };
// A registry statement is not a user of anything shared
let moved = true, rounds = 0;
while (moved && rounds++ < 20) {
  moved = false;
  for (const s of stmts) {
    if (s.home === REG || CORE.has(s.home) || !s.names.length) continue;
    if (s.names.every(isComp)) continue;
    const u = [...users(s.names[0])].filter(h => h !== REG);
    if (u.length) { console.log(`  → utils: ${s.names.join(',')} (was ${s.home}, used by ${u.join(',')})`); s.home = 'core/utils'; moved = true; }
  }
}

/* side-effect statements that assign a `let` (e.g. the keyboard-modality listener) must live next to it */
for (const s of stmts) {
  if (s.names.length || s.defines || s.home === REG) continue;
  for (const r of s.refs) { const o = owner.get(r); if (o && o.n.type === 'VariableDeclaration' && o.n.kind === 'let' && o.home !== s.home) { console.log(`  → ${o.home}: statement at line ${s.line} (assigns ${r})`); s.home = o.home; } }
}

/* ---- tag → defining module ---- */
const tagHome = new Map();
stmts.forEach(s => { if (s.defines) tagHome.set(s.defines, s.home); });

/* ---- per-module build ---- */
const modules = new Map();
const mod = k => { if (!modules.has(k)) modules.set(k, { key: k, stmts: [], imports: new Map(), sides: new Set(), exports: new Set(), tags: [], classes: [] }); return modules.get(k); };
stmts.forEach(s => { if (s.home !== REG) mod(s.home).stmts.push(s); });
for (const m of modules.values()) {
  for (const s of m.stmts) {
    if (s.defines) m.tags.push(s.defines);
    s.names.forEach(nm => { if (isComp(nm) && s.n.type === 'ClassDeclaration') m.classes.push(nm); });
    for (const r of s.refs) {
      const o = owner.get(r);
      if (o && o.home !== m.key && o.home !== REG) {
        if (!m.imports.has(o.home)) m.imports.set(o.home, new Set());
        m.imports.get(o.home).add(r); mod(o.home).exports.add(r);
      }
    }
    if (!CORE.has(m.key)) for (const t of s.tags) { const h = tagHome.get(t); if (h && h !== m.key) m.sides.add(h); }
  }
}
// public classes are always exported
for (const m of modules.values()) m.classes.forEach(c => m.exports.add(c));
['MOTION', 'BASE_CSS'].forEach(x => modules.get('core/mate-element').exports.add(x)); modules.get('core/tokens').exports.add('MateCha');
// every module imports mate-element (for MateElement/css) only if referenced — plus tokens side effect
modules.get('core/mate-element').sides.add('core/tokens');

/* ---- warn on bad edges ---- */
for (const m of modules.values()) {
  const all = new Set([...m.imports.keys(), ...m.sides]);
  if (CORE.has(m.key)) for (const k of all) if (!CORE.has(k)) console.warn(`  ! core module ${m.key} imports component ${k}`);
}
const graph = new Map([...modules.values()].map(m => [m.key, new Set([...m.imports.keys(), ...m.sides])]));
const state = new Map(); const cyc = [];
const dfs = (k, stack) => { if (state.get(k) === 2) return; if (state.get(k) === 1) { cyc.push([...stack, k].join(' → ')); return; } state.set(k, 1); for (const d of graph.get(k) || []) dfs(d, [...stack, k]); state.set(k, 2); };
for (const k of graph.keys()) dfs(k, []);
if (cyc.length) { console.error('CYCLES:\n' + cyc.join('\n')); process.exit(2); }
// `let` exported across modules would break (live binding is read-only)
for (const m of modules.values()) for (const e of m.exports) { const o = owner.get(e); if (o && o.n.type === 'VariableDeclaration' && o.n.kind === 'let') console.warn('  ! exporting let', e); }

/* ---- emit ---- */
const rel = (from, to) => { let r = path.relative(path.dirname(abs(from)), abs(to)).split(path.sep).join('/'); return r.startsWith('.') ? r : './' + r; };
const TITLES = { 'core/mate-element': 'Core — MateElement (reactive base class), defineElement, css``, BASE_CSS, MOTION', 'core/tokens': 'Core — design tokens (--md-sys-* / --mate-*), injectTokens(), MateCha (HCT dynamic colour engine)', 'core/utils': 'Core — helpers shared between components (ticker, swipe controller, popup placement, SVG constants …)', 'core/form-control': 'Core — MdFormControl, base class of checkbox / radio / switch / slider', 'core/picker-base': 'Core — MdPickerBase, shell shared by md-time-picker and md-date-picker' };
const LICENSE = '/**\n * @license\n * matecha — Material 3 Expressive web components. Apache-2.0.\n * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.\n */\n';
const preserved = new Map();
fs.rmSync(SRC, { recursive: true, force: true });
for (const m of modules.values()) {
  const f = abs(m.key); fs.mkdirSync(path.dirname(f), { recursive: true });
  const head = LICENSE + (CORE.has(m.key) ? `// ${TITLES[m.key]}\n` : `// <${m.tags.join('> <')}>\n`);
  const imps = [];
  [...m.sides].filter(k => !m.imports.has(k)).sort().forEach(k => imps.push(`import '${rel(m.key, k)}';`));
  [...m.imports.entries()].sort((a, b) => a[0].localeCompare(b[0])).forEach(([k, set]) => imps.push(`import { ${[...set].sort().join(', ')} } from '${rel(m.key, k)}';`));
  // keep side-effect-only imports first, tokens included
  let code = m.stmts.map(s => s.text.replace(/\s+$/, '') + '\n').join('\n');
  if (m.key === 'core/tokens') code = code.replace(/\(function injectTokens\(\) \{([^]*?)\n\}\)\(\);/, 'export function injectTokens() {$1\n}\ninjectTokens();');
  const exp = [...m.exports].sort();
  fs.writeFileSync(f, head + (imps.length ? '\n' + imps.join('\n') + '\n' : '') + '\n' + code + (exp.length ? `\nexport { ${exp.join(', ')} };\n` : ''));
}
/* ---- all.js ---- */
const order = []; // keep original document order of first appearance
stmts.forEach(s => { if (s.home !== REG && !CORE.has(s.home) && !order.includes(s.home)) order.push(s.home); });
const reg = stmts.filter(s => s.home === REG).map(s => s.text.replace(/\s+$/, '')).join('\n\n');
const mt = modules.get('core/mate-element'), tk = modules.get('core/tokens');
let all = LICENSE + `// Every component + the MateCha global. Import a single component file instead to load only that component.\n\n`;
all += `export { MateElement, defineElement, css, BASE_CSS, MOTION } from './core/mate-element.js';\nexport { MateCha, injectTokens } from './core/tokens.js';\n\n`;
for (const k of order) { const m = modules.get(k); all += `import './components/${k}/md-${k}.js';\n`; }
all += '\n';
for (const k of order) { const m = modules.get(k); if (m.classes.length) all += `export { ${m.classes.sort().join(', ')} } from './components/${k}/md-${k}.js';\n`; }
all += `\n/* Registry (window.MateChaComponents) */\n` + reg + '\n';
fs.writeFileSync(path.join(SRC, 'all.js'), all);
console.log(`\n${modules.size} modules (${order.length} components) written to src/`);

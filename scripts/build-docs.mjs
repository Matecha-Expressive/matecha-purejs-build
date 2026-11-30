#!/usr/bin/env node
/**
 * Generate  src/components/<name>/README.md  (+ preview.png)  from the sources and index.html.
 *
 *   node scripts/build-docs.mjs                 # READMEs + screenshots (light theme)
 *   node scripts/build-docs.mjs --no-shots      # READMEs only (no browser needed)
 *   node scripts/build-docs.mjs --theme=dark    # dark screenshots
 *   node scripts/build-docs.mjs --only=button,chip
 *
 * - Attributes / properties : read from `static props` in each module (acorn, no execution)
 * - Events / slots / parts / CSS tokens / public methods : read from the module source
 * - Description, examples and notes : taken from the `C` catalogue inside index.html
 * - preview.png : Playwright opens index.html (with the freshly built matecha-*-all.js swapped in for the CDN
 *   script) and screenshots the first demo that uses the component.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as acorn from 'acorn';
import * as walk from 'acorn-walk';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const args = process.argv.slice(2);
const flag = n => args.some(a => a === `--${n}`);
const opt = (n, d) => (args.find(a => a.startsWith(`--${n}=`)) || '').split('=')[1] || d;
const THEME = opt('theme', 'light'), ONLY = opt('only', '') ? opt('only').split(',') : null;
const INDEX = path.join(ROOT, 'index.html');
const BUNDLE = path.join(ROOT, `matecha-${pkg.version}-all.js`);
const COMP = path.join(ROOT, 'src/components');

/* ---------------------------------------------------------------- catalogue from index.html */
const html = fs.readFileSync(INDEX, 'utf8');
const script = [...html.matchAll(/<script>([^]*?)<\/script>/g)].map(m => m[1]).find(s => s.includes('const C=['));
if (!script) throw new Error('index.html: catalogue (const C=[…]) not found');
const C = vm.runInNewContext(`(()=>{${script.slice(script.indexOf('const URL_JS='), script.indexOf('\nconst G='))};return C})()`, {});
const page = Object.fromEntries(C.map(c => [c[0], { id: c[0], name: c[1], group: c[2], desc: c[3], demos: c[4] || [], api: c[5] || '' }]));
const pageOf = t => {                                   // same rule as the demo site
  const re = new RegExp('<' + t + '[\\s>]'), has = p => p && p.group !== 'Guides' && p.demos.some(d => re.test(d[1])), b = t.slice(3);
  return ([b, b + 's', b + 'es'].map(i => page[i]).find(has) || Object.values(page).find(has) || {}).id || null;
};
const htmlToMd = h => h.replace(/<code>([^]*?)<\/code>/g, (_, c) => '`' + c.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&') + '`')
  .replace(/<\/?(strong|b)>/g, '**').replace(/<\/?(em|i)>/g, '*').replace(/<a [^>]*>([^]*?)<\/a>/g, '$1').replace(/<br\s*\/?>/g, '\n')
  .replace(/<\/p>\s*<p>/g, '\n\n').replace(/<li>/g, '\n- ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();

/* ---------------------------------------------------------------- static analysis of src/ */
const kebab = s => s.replace(/[A-Z]/g, m => '-' + m.toLowerCase());
const files = [];
(function collect(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); e.isDirectory() ? collect(p) : /\.js$/.test(e.name) && files.push(p); } })(path.join(ROOT, 'src'));
const classes = new Map(), tagClass = new Map(), varFns = new Map(), modules = {};
for (const f of files) {
  const code = fs.readFileSync(f, 'utf8'), ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'module' });
  modules[f] = { code, tags: [] };
  for (const n of ast.body) {
    if (n.type === 'ClassDeclaration') {
      const info = { name: n.id.name, file: f, sup: n.superClass && n.superClass.name, props: [], methods: [], accessors: new Set(), events: new Set(), slots: new Set(), parts: new Set() };
      const text = code.slice(n.start, n.end);
      for (const m of n.body.body) {
        if (m.type === 'PropertyDefinition' && m.static && m.key.name === 'props' && m.value && m.value.type === 'ObjectExpression') {
          for (const p of m.value.properties) {
            const o = { name: p.key.name || p.key.value, type: '', def: '', reflect: false, attr: '' };
            if (p.value.type === 'ObjectExpression') for (const q of p.value.properties) {
              const k = q.key.name; if (k === 'type') o.type = q.value.name; else if (k === 'default') o.def = code.slice(q.value.start, q.value.end); else if (k === 'reflect') o.reflect = !!q.value.value; else if (k === 'attribute') o.attr = q.value.value;
            }
            info.props.push(o);
          }
        } else if (m.type === 'MethodDefinition' && !m.static && m.key.type === 'Identifier' && !m.key.name.startsWith('_')) {
          if (m.kind === 'method' && !/^(build|update|constructor|connectedCallback|disconnectedCallback|attributeChangedCallback|requestUpdate|emit|redispatch|bindHold|panelCSS)$/.test(m.key.name)) info.methods.push(m.key.name);
          if (m.kind === 'get' || m.kind === 'set') info.accessors.add(m.key.name);
        }
      }
      for (const m of text.matchAll(/(?:emit|new (?:Custom)?Event)\(\s*'([a-z][\w-]*)'/g)) info.events.add(m[1]);
      for (const m of text.matchAll(/<slot name=["']([\w-]+)["']/g)) info.slots.add(m[1]);
      if (/<slot>|<slot\s*\/>|<slot><\/slot>/.test(text)) info.slots.add('(default)');
      for (const m of text.matchAll(/part=["']([\w-]+)["']/g)) info.parts.add(m[1]);
      classes.set(info.name, info);
    }
    if (n.type === 'ExpressionStatement' && n.expression.type === 'CallExpression' && n.expression.callee.name === 'defineElement') { tagClass.set(n.expression.arguments[0].value, n.expression.arguments[1].name); modules[f].tags.push(n.expression.arguments[0].value); }
    // helpers that build  --md-<n>-*  tokens from their first argument (btnVars, ibVars …)
    if (n.type === 'VariableDeclaration') for (const d of n.declarations) if (d.init && d.init.type === 'ArrowFunctionExpression' && d.init.params[0] && d.init.params[0].type === 'Identifier') {
      const p = d.init.params[0].name, body = code.slice(d.init.start, d.init.end), suf = [...body.matchAll(new RegExp('--md-\\$\\{' + p + '\\}-([a-z0-9-]+)', 'g'))].map(m => m[1]);
      if (suf.length) varFns.set(d.id.name, [...new Set(suf)]);
    }
  }
}
const chain = name => { const out = []; for (let c = classes.get(name); c; c = classes.get(c.sup)) out.unshift(c); return out; };
const tokensOf = code => {
  const set = new Set();
  for (const m of code.matchAll(/--md-([a-z0-9]+(?:-[a-z0-9]+)*)/g)) if (!/^(sys|ref|icon-font|ripple|focus-ring|elevation)(-|$)/.test(m[1]) && !m[1].endsWith('-')) set.add('--md-' + m[1]);
  for (const [fn, suf] of varFns) for (const m of code.matchAll(new RegExp('\\b' + fn + "\\('([a-z-]+)'", 'g'))) suf.forEach(s => set.add(`--md-${m[1]}-${s}`));
  return [...set].sort();
};
const ownTokens = (code, folder) => tokensOf(code).concat(['ripple', 'focus-ring', 'elevation'].includes(folder) ? [...code.matchAll(new RegExp('--md-' + folder + '-[a-z0-9-]+', 'g'))].map(m => m[0]) : []).filter((v, i, a) => !v.endsWith('-') && a.indexOf(v) === i).sort();

/* ---------------------------------------------------------------- per-folder model */
const folders = fs.readdirSync(COMP, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name).filter(f => !ONLY || ONLY.includes(f));
const model = {};
for (const f of folders) {
  const file = path.join(COMP, f, `md-${f}.js`), mod = modules[file]; if (!mod) continue;
  const tags = mod.tags, tagRe = new RegExp('<(' + tags.join('|') + ')[\\s>/]');
  const pages = [...new Set(tags.map(pageOf).filter(Boolean))];
  let demos = [];
  for (const id of pages) page[id].demos.forEach((d, i) => { if (tagRe.test(d[1])) demos.push({ pageId: id, idx: i, title: d[0], code: d[1] }); });
  if (!demos.length) for (const p of Object.values(page)) if (p.group !== 'Guides') p.demos.forEach((d, i) => { if (demos.length < 3 && tagRe.test(d[1])) demos.push({ pageId: p.id, idx: i, title: d[0], code: d[1] }); });
  const imports = [...mod.code.matchAll(/^import '(\.\.\/[^']+)';/gm)].map(m => m[1].split('/')[1]);
  model[f] = { folder: f, file, tags, pages, demos: demos.slice(0, 12), imports, primary: pages[0] && page[pages[0]] };
}

/* ---------------------------------------------------------------- screenshots */
const shotOk = {};
if (!flag('no-shots')) {
  let chromium;
  try { ({ chromium } = await import('playwright')); } catch { console.warn('! playwright not installed — skipping screenshots (npm i -D playwright && npx playwright install chromium)'); }
  if (chromium) {
    if (!fs.existsSync(BUNDLE)) { console.warn(`! ${path.basename(BUNDLE)} missing — run "npm run build" first`); }
    else {
      const browser = await chromium.launch(), ctx = await browser.newContext({ viewport: { width: 1000, height: 900 }, deviceScaleFactor: 2 }), pg = await ctx.newPage();
      await pg.route(/matecha-[^/]*all(\.min)?\.js(\?.*)?$/, r => r.fulfill({ path: BUNDLE, contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }));
      await pg.goto(pathToFileURL(INDEX).href); await pg.waitForTimeout(800);
      await pg.evaluate(d => { window.MateCha && MateCha.setDark(d); document.documentElement.dataset.theme = d ? 'dark' : 'light'; }, THEME === 'dark');
      const fontOk = await pg.evaluate(async () => { await document.fonts.ready; return document.fonts.check('24px "Material Symbols Rounded"'); });
      if (!fontOk) console.warn('! Material Symbols font did not load (offline?) — icons will appear as text in the screenshots');
      for (const m of Object.values(model)) {
        const d = m.demos[0]; if (!d) continue;
        try {
          await pg.evaluate(id => { location.hash = '#/' + id; }, d.pageId); await pg.waitForTimeout(350);
          const el = pg.locator('.demo').nth(d.idx).locator('.stage');   // just the rendered stage, no heading / code
          await el.screenshot({ path: path.join(COMP, m.folder, 'preview.png'), animations: 'disabled' }); shotOk[m.folder] = true; process.stdout.write('.');
        } catch (e) { console.warn(`\n! screenshot ${m.folder}: ${String(e.message).split('\n')[0]}`); }
      }
      console.log(); await browser.close();
    }
  }
}

/* ---------------------------------------------------------------- README writer */
const title = s => s.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
const esc = s => String(s).replace(/\|/g, '\\|');
const index = [];
for (const m of Object.values(model)) {
  const out = [], P = m.primary;
  out.push(`# ${title(m.folder)}`, '');
  out.push(m.tags.map(t => `\`<${t}>\``).join(' · '), '');
  if (fs.existsSync(path.join(COMP, m.folder, 'preview.png'))) out.push('![preview](./preview.png)', '');
  if (P) out.push(`> ${P.desc}`, '');
  out.push('## Usage', '', 'Load just this component (its dependencies are imported automatically):', '', '```html', `<script type="module" src="./src/components/${m.folder}/md-${m.folder}.js"></script>`, '```', '', '```js', `import './src/components/${m.folder}/md-${m.folder}.js';`, '```', '');
  if (m.imports.length) out.push(`Also registers: ${[...new Set(m.imports)].map(i => `\`${i}\``).join(', ')} (used inside the shadow DOM).`, '');
  // API per tag
  out.push('## API', '');
  // one block per distinct API — tags that share the same props / events / slots are listed together
  const groups = new Map();
  for (const t of m.tags) {
    const cls = tagClass.get(t), ch = chain(cls).filter(c => c.name !== 'MateElement');
    const props = new Map(); ch.forEach(c => c.props.forEach(p => props.set(p.name, p)));
    const u = k => [...new Set(ch.flatMap(c => [...c[k]]))];
    const info = { props: [...props.values()], other: u('accessors').filter(a => !props.has(a)), methods: u('methods'), events: u('events'), slots: u('slots'), parts: u('parts') };
    const sig = JSON.stringify(info);
    if (!groups.has(sig)) groups.set(sig, { info, tags: [], cls: [], ext: new Set() });
    const g = groups.get(sig); g.tags.push(t); g.cls.push(cls); ch.slice(0, -1).forEach(c => g.ext.add(c.name));
  }
  for (const g of groups.values()) {
    const i = g.info, code = x => x.map(y => '`' + y + '`').join(', ');
    out.push(`### ${g.tags.map(t => `\`<${t}>\``).join(' · ')}`, '', `Class ${code(g.cls)}${g.ext.size ? ` — extends ${code([...g.ext])}` : ''}`, '');
    if (i.props.length) {
      out.push('| Attribute | Property | Type | Default | Reflects |', '|---|---|---|---|---|');
      for (const p of i.props) out.push(`| \`${p.attr || kebab(p.name)}\` | \`${p.name}\` | ${p.type || ''} | ${p.def ? '`' + esc(p.def) + '`' : ''} | ${p.reflect ? '✓' : ''} |`);
      out.push('');
    }
    if (i.other.length) out.push(`**Other properties:** ${code(i.other)}`, '');
    if (i.methods.length) out.push(`**Methods:** ${i.methods.map(x => '`' + x + '()`').join(', ')}`, '');
    if (i.events.length) out.push(`**Events:** ${code(i.events)}`, '');
    if (i.slots.length) out.push(`**Slots:** ${code(i.slots)}`, '');
    if (i.parts.length) out.push(`**CSS parts:** ${code(i.parts)}`, '');
  }
  const tok = ownTokens(modules[m.file].code, m.folder);
  if (tok.length) out.push('## CSS custom properties', '', '<details><summary>' + tok.length + ' tokens</summary>', '', tok.map(x => '- `' + x + '`').join('\n'), '', '</details>', '');
  if (P && P.api) out.push('## Notes', '', htmlToMd(P.api), '');
  if (m.demos.length) {
    out.push('## Examples', '', `Live demos: \`index.html#/${m.pages[0] || m.demos[0].pageId}\``, '');
    for (const d of m.demos) out.push(`### ${htmlToMd(d.title)}`, '', '```html', d.code.trim(), '```', '');
  }
  out.push('---', `<sub>Generated by \`scripts/build-docs.mjs\` from the sources and \`index.html\` — do not edit by hand.</sub>`, '');
  fs.writeFileSync(path.join(COMP, m.folder, 'README.md'), out.join('\n'));
  index.push(`| [${title(m.folder)}](./${m.folder}/README.md) | ${m.tags.map(t => '`' + t + '`').join(' ')} | ${P ? P.desc : ''} |`);
}
if (!ONLY) fs.writeFileSync(path.join(COMP, 'README.md'), `# Components\n\n${Object.keys(model).length} modules · ${Object.values(model).reduce((a, m) => a + m.tags.length, 0)} elements. Each folder can be loaded on its own.\n\n| Component | Elements | Description |\n|---|---|---|\n${index.join('\n')}\n`);
console.log(`READMEs: ${Object.keys(model).length}  previews: ${Object.keys(shotOk).length}`);

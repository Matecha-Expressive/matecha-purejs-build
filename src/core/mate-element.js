/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// Core — MateElement (reactive base class), defineElement, css``, BASE_CSS, MOTION

import './tokens.js';

/**
 * @license
 * matecha 3.8.0 — Material 3 Expressive web components
 * API-compatible with @material/web v2.5.0 (all.js): same tag names, attributes, properties, methods, events,
 * slots, parts and --md-sys-* / --md-<component>-* tokens. From-scratch, dependency-free implementation.
 * Visual design & motion come from the MateUI HTML (spring motion, shape morphing on press, 52x32 pill switch,
 * detached-handle slider, wavy progress, ...).  Drop-in:  import './matecha-3.8.0-all.js'
 *
 * Sections
 *  00 Core (tokens, MateElement)        01 Ripple · FocusRing · Elevation · Icon · Divider
 *  02 Buttons (sizes XS–XL) · IconButtons · FAB        03 Checkbox · Radio · Switch · Slider (thin, px, thick, vertical, wavy, centered, icon)
 *  04 Progress (linear / circular, wavy) 05 Chips (assist/filter/input/suggestion, chip-set)
 *  06 Tabs (primary/secondary)          07 List · List item (swipe actions) · Item
 *  08 Fields · Text fields (Expressive shapes) · Select · Search bar (sizes)
 *  09 Menu · Menu item · Sub-menu       10 Dialog (+ fullscreen, stacked actions)
 *  11 Expressive additions: connected button group, split button (XS–XL), segmented buttons (expressive + outlined), FAB menu,
 *     navigation bar (+ horizontal wide), navigation drawer, top app bar (small / center / medium / large / search, subtitle),
 *     snackbar, tooltip, card (swipe actions), badge, avatar, loading indicator (Material timing), toolbar (distribute, toolbar FAB), swipe item
 *  12 Switch bar   13 Top popup   14 Pull to refresh   15 Search view   16 Navigation rail
 *  17 Toggle button   18 Bottom app bar   19 Bottom sheet   20 Carousel   21 Text field group
 *  22 FAB toolbar   23 Time picker   24 Date picker
 *  Global: window.MateCha  (HCT dynamic colour: setSeed / setDark / setVariant / applyTheme / resetTheme / toast)
 *          window.MateChaComponents (tag registry)
 */

const css = (strings, ...vals) => strings.reduce((a, s, i) => a + s + (i < vals.length ? vals[i] : ''), '');

/* ---- helpers ---- */
const kebab = s => s.replace(/[A-Z]/g, m => '-' + m.toLowerCase());

const hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

const copyAria = (host, inner) => { const names = host.constructor.ariaAttrs || []; for (const a of names) { const v = host.getAttribute(a); if (v !== null) inner.setAttribute(a, v); } };

const _chain = C => { const out = []; for (let k = C; k && k !== HTMLElement && k !== Object; k = Object.getPrototypeOf(k)) out.unshift(k); return out; };

const sheetCache = new Map();

const toSheet = text => {
  if (sheetCache.has(text)) return sheetCache.get(text);
  let s = null;
  if (typeof CSSStyleSheet !== 'undefined' && 'replaceSync' in CSSStyleSheet.prototype) { s = new CSSStyleSheet(); s.replaceSync(text); } else s = text;
  sheetCache.set(text, s); return s;
};

const BASE_CSS = ':host{box-sizing:border-box}:host([hidden]){display:none!important}*,*::before,*::after{box-sizing:border-box}';

/** Minimal reactive base. Subclasses declare `static props`, `static styles`, `build()` (once) and `update()` (on change). */
class MateElement extends HTMLElement {
  static props = {};
  static styles = '';
  static formAssociated = false;
  static delegatesFocus = false;
  static get observedAttributes() { return Object.keys(MateElement._prep(this).attrs); }
  static _prep(C) {
    if (hasOwn(C, '_info')) return C._info;
    const props = {}, styles = [];
    for (const k of _chain(C)) { if (hasOwn(k, 'props')) Object.assign(props, k.props); if (hasOwn(k, 'styles') && k.styles) styles.push(k.styles); }
    const attrs = {};
    for (const [n, d] of Object.entries(props)) attrs[d.attribute || kebab(n)] = n;
    for (const k of _chain(C)) {
      if (!hasOwn(k, 'props')) continue;
      for (const n of Object.keys(k.props)) {
        if (hasOwn(k.prototype, n)) continue;
        Object.defineProperty(k.prototype, n, { configurable: true, enumerable: true, get() { return this._p[n]; }, set(v) { this._setProp(n, v, false); } });
      }
    }
    return (C._info = { props, attrs, styles: [BASE_CSS, ...styles] });
  }
  constructor() {
    super();
    const C = this.constructor, info = MateElement._prep(C);
    this._info = info; this._p = {}; this._built = false; this._q = false; this._reflect = new Set(); this._reflecting = null;
    for (const [n, d] of Object.entries(info.props)) this._p[n] = d.type === Boolean ? !!d.default : d.type === Number ? (d.default ?? 0) : (d.default ?? '');
    this.attachShadow({ mode: 'open', delegatesFocus: !!C.delegatesFocus });
    const sheets = info.styles.map(toSheet);
    if (sheets.every(s => typeof s !== 'string') && 'adoptedStyleSheets' in this.shadowRoot) this.shadowRoot.adoptedStyleSheets = sheets;
    else { const st = document.createElement('style'); st.textContent = info.styles.join('\n'); this.shadowRoot.appendChild(st); }
    if (C.formAssociated && this.attachInternals) this._internals = this.attachInternals();
    // properties set before the element was upgraded
    for (const n of Object.keys(info.props)) if (hasOwn(this, n)) { const v = this[n]; delete this[n]; this._setProp(n, v, false); }
  }
  _setProp(n, raw, fromAttr) {
    const d = this._info.props[n]; let v;
    if (d.type === Boolean) v = fromAttr ? raw !== null : !!raw;
    else if (d.type === Number) { v = raw == null ? (d.default ?? 0) : Number(raw); if (Number.isNaN(v)) v = d.default ?? 0; }
    else v = raw == null ? (fromAttr ? (d.default ?? '') : '') : String(raw);
    const old = this._p[n]; if (old === v) return;
    this._p[n] = v;
    if (!fromAttr && d.reflect) this._reflect.add(n);
    this._schedule();
  }
  attributeChangedCallback(name, old, val) {
    if (old === val) return;
    const n = this._info.attrs[name]; if (!n || this._reflecting === n) return;
    this._setProp(n, val, true);
  }
  _schedule() { if (this._q) return; this._q = true; queueMicrotask(() => { this._q = false; if (this._built && this.isConnected) this._doUpdate(); }); }
  _doUpdate() {
    if (this._reflect.size) {
      for (const n of this._reflect) {
        const d = this._info.props[n], a = d.attribute || kebab(n), v = this._p[n]; this._reflecting = n;
        if (d.type === Boolean) this.toggleAttribute(a, v); else if (v === '' || v == null) this.removeAttribute(a); else this.setAttribute(a, String(v));
        this._reflecting = null;
      }
      this._reflect.clear();
    }
    this.update && this.update();
  }
  connectedCallback() {
    if (!this._built) { this._built = true; this.build && this.build(); }
    this._doUpdate();
  }
  requestUpdate() { this._schedule(); }
  $(sel) { return this.shadowRoot.querySelector(sel); }
  $$(sel) { return Array.from(this.shadowRoot.querySelectorAll(sel)); }
  emit(name, init) { const ev = init && 'detail' in init ? new CustomEvent(name, init) : new Event(name, init); this.dispatchEvent(ev); return ev; }
  redispatch(e) { const ev = new Event(e.type, e); this.dispatchEvent(ev); return ev; }
  /** Expressive press morph (HTML `.is-hold`): shape swaps for the pointer-down duration (+70ms). */
  bindHold(target, cls = 'hold') {
    const off = () => { clearTimeout(this._holdT); this._holdT = setTimeout(() => target.classList.remove(cls), 70); };
    const on = e => {
      clearTimeout(this._holdT); target.classList.add(cls);
      if (e && e.type === 'pointerdown') {
        const up = () => { off(); document.removeEventListener('pointerup', up, true); document.removeEventListener('pointercancel', up, true); };
        document.addEventListener('pointerup', up, true); document.addEventListener('pointercancel', up, true);
      }
    };
    target.addEventListener('pointerdown', e => { this._holdTouch = e.pointerType !== 'mouse'; on(e); });
    ['pointerup', 'pointercancel', 'pointerleave', 'dragstart', 'lostpointercapture'].forEach(t => target.addEventListener(t, off));
    target.addEventListener('contextmenu', e => { if (this._holdTouch) e.preventDefault(); else off(); });
    target.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') on(); });
    target.addEventListener('keyup', off); target.addEventListener('blur', off);
  }
}

const defineElement = (name, C) => {
  MateElement._prep(C);
  if (typeof customElements !== 'undefined' && !customElements.get(name)) customElements.define(name, C);
};

const MOTION = '.32s cubic-bezier(.2,0,0,1)';

export { BASE_CSS, MOTION, MateElement, copyAria, css, defineElement };

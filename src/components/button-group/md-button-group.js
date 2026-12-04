/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-button-group> <md-vertical-button-group>

import '../icon-button/md-icon-button.js';
import '../menu/md-menu.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { MdConnectedButtonGroup } from '../connected-button-group/md-connected-button-group.js';

const MORE_SVG = '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2m0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2"/></svg>';

/* ---- Button group (Compose ButtonGroup): spaced row, pressed item grows / neighbours shrink, overflow → ⋮ menu ---- */
class MdButtonGroup extends MateElement {
  static props = { noOverflow: { type: Boolean, attribute: 'no-overflow', reflect: true }, noPressExpand: { type: Boolean, attribute: 'no-press-expand', reflect: true }, hasOverflow: { type: Boolean, attribute: 'has-overflow', reflect: true }, overflowLabel: { type: String, attribute: 'overflow-label', default: 'More' } };
  static styles = css`
:host{display:flex;align-items:center;gap:var(--md-button-group-spacing,12px);width:100%;min-width:0;vertical-align:top;box-sizing:border-box}
::slotted(*){flex:none;transition:width .38s var(--mate-spring-fast)}
::slotted([data-overflow]){display:none!important}
.more{flex:none;display:none;position:relative}
:host([has-overflow]) .more{display:inline-flex}
.more md-filled-icon-button{--md-icon-button-icon-size:24px}
md-menu{--md-menu-container-shape:20px}`;
  build() {
    this.shadowRoot.innerHTML = '<slot></slot><span class="more" part="overflow"><slot name="overflow-button"><md-filled-icon-button class="mb" part="overflow-button" aria-haspopup="menu">' + MORE_SVG + '</md-filled-icon-button></slot><md-menu class="menu" part="menu" positioning="fixed" anchor-corner="end-end" menu-corner="start-end"></md-menu></span>';
    this.setAttribute('role', 'group');
    this._menu = this.$('.menu'); this._mb = this.$('.mb'); this._more = this.$('.more'); this._hidden = []; this._nat = null;
    this._menu.anchorElement = this._more;
    this.$('slot:not([name])').addEventListener('slotchange', () => this._layout());
    this._more.addEventListener('click', e => { if (e.target.closest && e.target.closest('md-menu')) return; this._menu.open = !this._menu.open; });
    this._down = e => this._press(e); this._up = () => this._release();
    this.addEventListener('pointerdown', this._down);
    this._ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => { if (!this._pressed) this._layout(); }) : null;
  }
  connectedCallback() { super.connectedCallback(); this._ro && this._ro.observe(this); document.addEventListener('pointerup', this._up, true); document.addEventListener('pointercancel', this._up, true); requestAnimationFrame(() => this._layout()); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this._layout()); }
  disconnectedCallback() { this._ro && this._ro.disconnect(); document.removeEventListener('pointerup', this._up, true); document.removeEventListener('pointercancel', this._up, true); }
  get items() { return Array.from(this.children).filter(c => !c.hasAttribute('slot')); }
  get visibleItems() { return this.items.filter(c => !c.hasAttribute('data-overflow')); }
  update() { if (this._lastNO !== this.noOverflow) { this._lastNO = this.noOverflow; this._layout(); } }
  _setOv(v) { if (this.hasOverflow !== v) this.hasOverflow = v; }
  _label(el) { return (el.getAttribute('aria-label') || el.label || el.textContent || '').trim(); }
  _layout() {
    if (!this._menu || this._pressed) return;
    const items = this.items; items.forEach(i => { i.removeAttribute('data-overflow'); i.style.width = ''; });
    if (this.noOverflow || !items.length) { this._hidden = []; this._setOv(false); return; }
    const avail = this.clientWidth, gap = parseFloat(getComputedStyle(this).columnGap) || 0;
    if (!avail) return;
    const ws = items.map(i => i.getBoundingClientRect().width), total = ws.reduce((a, b) => a + b, 0) + gap * (items.length - 1);
    if (total <= avail + 0.5) { this._hidden = []; this._setOv(false); return; }
    this._setOv(true);
    const moreW = this._more.getBoundingClientRect().width || 40, limit = avail - moreW - gap;
    let used = 0, k = 0;
    for (; k < items.length; k++) { const need = ws[k] + (k ? gap : 0); if (used + need > limit) break; used += need; }
    this._hidden = items.slice(k); this._hidden.forEach(i => i.setAttribute('data-overflow', ''));
    this._fillMenu();
  }
  _fillMenu() {
    const m = this._menu; m.textContent = '';
    for (const it of this._hidden) {
      const mi = document.createElement('md-menu-item'); mi.disabled = !!it.disabled;
      const h = document.createElement('div'); h.slot = 'headline'; h.textContent = this._label(it); mi.appendChild(h);
      mi.addEventListener('click', () => { it.click(); });
      m.appendChild(mi);
    }
  }
  _press(e) {
    if (this.noPressExpand) return;
    const vis = this.visibleItems, t = vis.find(i => i === e.target || i.contains(e.target)); if (!t || t.disabled) return;
    this._pressed = t; clearTimeout(this._rt); const ti = vis.indexOf(t), ex = 16;
    this._nat = new Map(vis.map(i => [i, i.getBoundingClientRect().width]));
    vis.forEach((i, k) => { i.style.width = this._nat.get(i) + 'px'; });
    requestAnimationFrame(() => { if (this._pressed !== t) return; vis.forEach((i, k) => { const w = this._nat.get(i), d = Math.abs(k - ti); i.style.width = (d === 0 ? w + ex : d === 1 ? w - ex / 4 : w) + 'px'; }); });
  }
  _release() {
    if (!this._pressed || !this._nat) return;
    const nat = this._nat; this._pressed = null; nat.forEach((w, i) => { i.style.width = w + 'px'; });
    clearTimeout(this._rt); this._rt = setTimeout(() => { if (!this._pressed) { nat.forEach((w, i) => { i.style.width = ''; }); this._nat = null; } }, 420);
  }
  show() { if (this.hasOverflow) this._menu.open = true; } close() { this._menu.open = false; }
}

defineElement('md-button-group', MdButtonGroup);

/* ---- Vertical button group (Compose VerticalButtonGroup): connected buttons stacked in a column ---- */
class MdVerticalButtonGroup extends MdConnectedButtonGroup {
  static styles = css`:host{display:inline-flex;flex-direction:column;align-items:stretch;gap:2px;vertical-align:top}`;
  _pos() { super._pos(); this.buttons.forEach(b => b.setAttribute('data-vertical', '')); }
}

defineElement('md-vertical-button-group', MdVerticalButtonGroup);

export { MdButtonGroup, MdVerticalButtonGroup };

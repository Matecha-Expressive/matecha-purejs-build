/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-toolbar>

import { MateElement, css, defineElement } from '../../core/mate-element.js';

/* ---- Toolbar (HTML .mate-floating-bar / .x-tbp + pink FAB) ---- */
class MdToolbar extends MateElement {
  static props = { variant: { type: String, reflect: true, default: 'vibrant' }, vertical: { type: Boolean, reflect: true }, distribute: { type: Boolean, reflect: true } };
  update() { for (const f of this.querySelectorAll('md-toolbar-fab')) f.toggleAttribute('vertical', this.vertical); }
  static styles = css`
:host{display:inline-flex;align-items:center;gap:12px;vertical-align:top}
.bar{display:flex;align-items:center;gap:6px;box-sizing:border-box;height:64px;padding:0 12px;border-radius:999px;background:var(--md-toolbar-container-color,var(--md-sys-color-floating,var(--md-sys-color-primary-container)));color:var(--md-toolbar-icon-color,var(--md-sys-color-on-floating,var(--md-sys-color-on-primary-container)));box-shadow:var(--mate-shadow-floating);transition:background-color .25s,color .25s}
:host([variant=standard]) .bar{height:auto;gap:4px;padding:6px;border-radius:30px;background:var(--md-toolbar-container-color,var(--md-sys-color-surface-container-high));color:var(--md-sys-color-on-surface-variant);box-shadow:none}
:host([variant=surface]) .bar{background:var(--md-toolbar-container-color,var(--md-sys-color-surface-container));color:var(--md-sys-color-on-surface-variant);box-shadow:none}
:host([vertical]){flex-direction:column}:host([vertical]) .bar{flex-direction:column;height:auto;width:64px;padding:12px 0;justify-content:center}
:host([distribute]) .bar{flex:1;justify-content:space-around;align-self:stretch}:host([distribute]:not([vertical])) .bar{padding:0 12px}:host([distribute]) .bar{gap:0}
::slotted(*){color:inherit;--md-icon-button-pressed-container-color:rgba(128,128,128,.18);--md-icon-button-pressed-container-shape:14px;--md-icon-button-pressed-rotation:0deg;--md-icon-button-pressed-toggle-rotation:0deg;--md-icon-button-icon-color:currentColor;--md-icon-button-hover-icon-color:currentColor;--md-icon-button-pressed-icon-color:currentColor;--md-ripple-hover-color:currentColor;--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:currentColor}`;
  build() { this.shadowRoot.innerHTML = '<div class="bar" part="bar" role="toolbar"><slot></slot></div><slot name="fab"></slot>'; this.addEventListener('keydown', e => this._key(e)); }
  _items() { return Array.from(this.children).filter(c => !c.slot && !c.disabled && !c.hasAttribute('disabled')); }
  _key(e) { const k = this.vertical ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight']; if (![...k, 'Home', 'End'].includes(e.key)) return; const it = this._items(), c = it.findIndex(x => x === e.target || x.contains(e.target)); if (c < 0) return; let n = c; if (e.key === 'Home') n = 0; else if (e.key === 'End') n = it.length - 1; else n = (c + (e.key === k[1] ? 1 : -1) + it.length) % it.length; e.preventDefault(); it[n].focus(); }
}

defineElement('md-toolbar', MdToolbar);

export { MdToolbar };

/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-tooltip>

import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { _onTopLayer, _placeAround, _resolveFor, _supportsPopover } from '../../core/utils.js';

/* ---- Tooltip: plain + rich (HTML .x-tip) ---- */
class MdTooltip extends MateElement {
  static props = { for: { type: String, reflect: true }, variant: { type: String, reflect: true, default: 'plain' }, trigger: { type: String, reflect: true }, placement: { type: String, reflect: true }, open: { type: Boolean, reflect: true }, delay: { type: Number, default: 500 }, heading: { type: String } };
  static styles = css`
:host{display:contents}
.tip{position:fixed;left:0;top:0;inset:auto;margin:0;display:none;box-sizing:border-box;z-index:var(--md-tooltip-z-index,3500);pointer-events:none;border:0;
background:var(--md-tooltip-container-color,var(--md-sys-color-inverse-surface));color:var(--md-tooltip-supporting-text-color,var(--md-sys-color-inverse-on-surface));border-radius:8px;padding:4px 8px;max-width:240px;font:500 12px/16px var(--md-ref-typeface-plain,Inter,sans-serif);
transform-origin:var(--_o,top left);transform:scale(.8);opacity:0;transition:transform .25s var(--mate-spring-fast),opacity .15s}
.tip.show{display:block}.tip.on{transform:none;opacity:1}
:host([variant=rich]) .tip{background:var(--md-rich-tooltip-container-color,var(--md-sys-color-surface-container-high));color:var(--md-sys-color-on-surface-variant);border-radius:16px;padding:16px;width:260px;max-width:min(260px,calc(100vw - 16px));pointer-events:auto;
box-shadow:var(--mate-shadow-menu,0 8px 24px rgba(0,0,0,.2));transform:scale(.6);transition:transform .38s var(--mate-spring-fast),opacity .2s}
:host([variant=rich]) .tip.on{transform:none}
.h{display:none;font:500 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-sys-color-on-surface);margin-bottom:6px}.h.has{display:block}
:host([variant=rich]) .t{font:400 13px/1.5 var(--md-ref-typeface-plain,Inter,sans-serif)}
.a{display:none;margin-top:12px}.a.has{display:block}.a ::slotted(*){font:500 13px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-sys-color-primary);cursor:pointer;text-decoration:none}
:host(:not([variant=rich])) .h,:host(:not([variant=rich])) .a{display:none!important}`;
  build() {
    this.shadowRoot.innerHTML = `<div class="tip" part="container" role="tooltip"${_supportsPopover ? ' popover="manual"' : ''}><div class="h"><slot name="heading"></slot><span class="hh"></span></div><div class="t"><slot></slot></div><div class="a"><slot name="action"></slot></div></div>`;
    this._tip = this.$('.tip'); const sl = [['.h', 'heading'], ['.a', 'action']]; for (const [c, n] of sl) { const s = this.$(`slot[name=${n}]`), b = this.$(c); const f = () => b.classList.toggle('has', s.assignedNodes().length > 0 || (n === 'heading' && !!this.heading)); s.addEventListener('slotchange', f); f(); }
    this._in = () => { if (this._mode() === 'hover') { clearTimeout(this._ct); this._ot = setTimeout(() => { this.open = true; }, this.variant === 'rich' ? 0 : this.delay); } };
    this._out = () => { clearTimeout(this._ot); if (this._mode() === 'hover') this._ct = setTimeout(() => { this.open = false; }, this.variant === 'rich' ? 120 : 0); };
    this._clk = () => { if (this._mode() === 'click') this.open = !this.open; };
    this._esc = e => { if (e.key === 'Escape' && this.open) this.open = false; };
    this._doc = e => { if (this.open && this._mode() === 'click') { const p = e.composedPath(); if (!p.includes(this._tip) && !p.includes(this._a)) this.open = false; } };
    this._tip.addEventListener('pointerenter', () => clearTimeout(this._ct)); this._tip.addEventListener('pointerleave', () => this._out());
  }
  _mode() { return this.trigger || (this.variant === 'rich' ? 'hover' : 'hover'); }
  get anchorElement() { return this._anchorP || null; } set anchorElement(v) { this._anchorP = v; this._bind(); }
  connectedCallback() { super.connectedCallback(); this._bind(); document.addEventListener('keydown', this._esc); document.addEventListener('pointerdown', this._doc, true); }
  disconnectedCallback() { this._unbind(); document.removeEventListener('keydown', this._esc); document.removeEventListener('pointerdown', this._doc, true); }
  _unbind() { const a = this._a; if (!a) return; a.removeEventListener('pointerenter', this._in); a.removeEventListener('pointerleave', this._out); a.removeEventListener('focusin', this._in); a.removeEventListener('focusout', this._out); a.removeEventListener('click', this._clk); this._a = null; }
  _bind() { const a = _resolveFor(this); if (a === this._a) return; this._unbind(); this._a = a; if (!a) return; a.addEventListener('pointerenter', this._in); a.addEventListener('pointerleave', this._out); a.addEventListener('focusin', this._in); a.addEventListener('focusout', this._out); a.addEventListener('click', this._clk); }
  show() { this.open = true; } close() { this.open = false; }
  update() {
    this._bind(); this.$('.hh').textContent = this.heading || ''; this.$('.h').classList.toggle('has', !!this.heading || this.$('slot[name=heading]').assignedNodes().length > 0);
    const t = this._tip; if (this.open && !this._shown) { this._shown = true; t.classList.add('show'); _onTopLayer(t, true); const A = this._a ? this._a.getBoundingClientRect() : { left: 0, right: 0, top: 0, bottom: 0, width: 0, height: 0 }; _placeAround(t, A, this.placement || (this.variant === 'rich' ? 'right-start' : 'bottom'), this.variant === 'rich' ? 8 : 4); void t.offsetWidth; t.classList.add('on'); this._a && this._a.setAttribute('aria-describedby', this.id || ''); }
    else if (!this.open && this._shown) { this._shown = false; t.classList.remove('on'); clearTimeout(this._ft); this._ft = setTimeout(() => { if (!this._shown) { t.classList.remove('show'); _onTopLayer(t, false); } }, 200); }
  }
}

defineElement('md-tooltip', MdTooltip);

export { MdTooltip };

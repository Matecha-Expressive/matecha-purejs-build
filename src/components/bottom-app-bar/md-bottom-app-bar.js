/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-bottom-app-bar>

import { MateElement, css, defineElement } from '../../core/mate-element.js';

class MdBottomAppBar extends MateElement {
  static props = { fabPosition: { type: String, attribute: 'fab-position', reflect: true, default: 'end' }, fixed: { type: Boolean, reflect: true }, hide: { type: Boolean, reflect: true }, hideOnScroll: { type: Boolean, attribute: 'hide-on-scroll', reflect: true }, scrollTarget: { type: String, attribute: 'scroll-target' } };
  static styles = css`
:host{display:block;box-sizing:border-box;width:100%;background:var(--md-bottom-app-bar-container-color,var(--md-sys-color-surface-container));color:var(--md-sys-color-on-surface-variant);transition:transform .42s var(--mate-ease-decel)}
:host([fixed]){position:fixed;inset-inline:0;bottom:0;z-index:var(--md-bottom-app-bar-z-index,100)}
:host([hide]){transform:translateY(100%)}
.bar{display:flex;align-items:center;gap:16px;min-height:var(--md-bottom-app-bar-height,80px);box-sizing:border-box;padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px))}
.actions{display:flex;align-items:center;gap:8px;flex:1;min-width:0}
:host([fab-position=center]) .actions{justify-content:space-around}
.fab{display:flex;flex:none}.fab:not(.has){display:none}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="bar" part="bar" role="toolbar"><div class="actions"><slot></slot></div><div class="fab"><slot name="fab"></slot></div></div>';
    const s = this.$('slot[name=fab]'), f = this.$('.fab'); const fn = () => f.classList.toggle('has', s.assignedNodes().length > 0); s.addEventListener('slotchange', fn); fn();
    this._last = 0; this._sc = () => { if (!this.hideOnScroll) return; const t = this._st === window ? (document.scrollingElement || document.documentElement) : this._st, y = t.scrollTop || 0; if (Math.abs(y - this._last) < 8) return; this.hide = y > this._last && y > 48; this._last = y; };
  }
  update() {
    const t = this.hideOnScroll ? (this.scrollTarget ? document.querySelector(this.scrollTarget) : window) : null;
    if (this._st !== t) { if (this._st) this._st.removeEventListener('scroll', this._sc); this._st = t; if (t) t.addEventListener('scroll', this._sc, { passive: true }); }
  }
  disconnectedCallback() { if (this._st) this._st.removeEventListener('scroll', this._sc); }
}

defineElement('md-bottom-app-bar', MdBottomAppBar);

export { MdBottomAppBar };

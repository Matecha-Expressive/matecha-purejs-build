/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-focus-ring>

import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { _controlOf, _kbModality } from '../../core/utils.js';

class MdFocusRing extends MateElement {
  static props = { visible: { type: Boolean, reflect: true }, inward: { type: Boolean, reflect: true } };
  static styles = css`
:host{position:absolute;inset:0;display:none;pointer-events:none;border-radius:inherit;animation-name:ring;animation-duration:.6s;animation-timing-function:var(--mate-spring-fast);
--_w:var(--md-focus-ring-width,3px);--_c:var(--md-focus-ring-color,var(--md-sys-color-secondary));--_off:var(--md-focus-ring-offset,2px)}
:host([visible]){display:flex}
.ring{position:absolute;inset:calc(-1*var(--_off));outline:var(--_w) solid var(--_c);border-radius:inherit}
:host([inward]) .ring{inset:0;outline-offset:calc(-1*var(--_w))}
@keyframes ring{0%{opacity:0;transform:scale(.94)}100%{opacity:1;transform:scale(1)}}
@media(forced-colors:active){.ring{outline-color:CanvasText}}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="ring"></div>'; this.setAttribute('aria-hidden', 'true');
    this._bind = () => {
      const c = _controlOf(this); if (c === this._ctl) return; this._unbind(); this._ctl = c; if (!c) return;
      const on = (t, f) => { c.addEventListener(t, f); (this._offs = this._offs || []).push(() => c.removeEventListener(t, f)); };
      on('focusin', () => { this.visible = _kbModality || (() => { try { return c.matches(':focus-visible'); } catch (e) { return false; } })(); });
      on('focusout', () => { this.visible = false; });
      on('pointerdown', () => { this.visible = false; });
    };
  }
  _unbind() { (this._offs || []).forEach(f => f()); this._offs = []; }
  connectedCallback() { super.connectedCallback(); this._bind(); }
  disconnectedCallback() { this._unbind(); this._ctl = null; }
  update() { this._bind(); }
}

defineElement('md-focus-ring', MdFocusRing);

export { MdFocusRing };

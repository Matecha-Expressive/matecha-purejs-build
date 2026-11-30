/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-badge>

import { MateElement, css, defineElement } from '../../core/mate-element.js';

/* ---- Badge · Avatar ---- */
class MdBadge extends MateElement {
  static props = { value: { type: String, reflect: true }, floating: { type: Boolean, reflect: true } };
  static styles = css`
:host{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;background:var(--md-badge-color,var(--md-sys-color-error));color:var(--md-badge-label-color,var(--md-sys-color-on-error));
min-width:6px;height:6px;border-radius:3px;font:500 11px/16px var(--md-ref-typeface-plain,Inter,sans-serif);vertical-align:middle;transition:transform .3s var(--mate-spring-fast)}
:host([value]:not([value=""])){min-width:16px;height:16px;padding:0 4px;border-radius:8px}
:host([floating]){position:absolute;top:-4px;inset-inline-end:-4px;z-index:1}`;
  build() { this.shadowRoot.innerHTML = '<span class="v" part="label"></span>'; this.setAttribute('role', 'status'); }
  update() { this.$('.v').textContent = this.value || ''; }
}

defineElement('md-badge', MdBadge);

export { MdBadge };

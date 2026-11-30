/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-divider>

import { MateElement, css, defineElement } from '../../core/mate-element.js';

class MdDivider extends MateElement {
  static props = { inset: { type: Boolean, reflect: true }, insetStart: { type: Boolean, attribute: 'inset-start', reflect: true }, insetEnd: { type: Boolean, attribute: 'inset-end', reflect: true } };
  static styles = css`
:host{box-sizing:border-box;color:var(--md-divider-color,var(--md-sys-color-outline-variant));display:flex;height:var(--md-divider-thickness,1px);width:100%}
:host([inset]),:host([inset-start]){padding-inline-start:16px}:host([inset]),:host([inset-end]){padding-inline-end:16px}
.divider{height:100%;width:100%;border-top:var(--md-divider-thickness,1px) solid;border-radius:inherit}`;
  build() { this.shadowRoot.innerHTML = '<div class="divider"></div>'; this.setAttribute('role', 'separator'); }
}

defineElement('md-divider', MdDivider);

export { MdDivider };

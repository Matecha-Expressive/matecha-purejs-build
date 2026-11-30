/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-icon>

import { MateElement, css, defineElement } from '../../core/mate-element.js';

class MdIcon extends MateElement {
  static styles = css`
:host{font-family:var(--md-icon-font);font-weight:normal;font-style:normal;font-size:var(--md-icon-size,24px);line-height:1;letter-spacing:normal;text-transform:none;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;word-wrap:normal;direction:ltr;flex-shrink:0;
width:var(--md-icon-size,24px);height:var(--md-icon-size,24px);-webkit-font-smoothing:antialiased;font-variation-settings:'FILL' var(--md-icon-fill,0),'wght' var(--md-icon-weight,400),'GRAD' 0,'opsz' 24;user-select:none;transition:font-variation-settings .25s var(--mate-spring-fast),transform .3s var(--mate-spring-fast)}
::slotted(svg){fill:currentColor;width:100%;height:100%}`;
  build() { this.shadowRoot.innerHTML = '<slot></slot>'; if (!this.hasAttribute('aria-hidden')) this.setAttribute('aria-hidden', 'true'); }
}

defineElement('md-icon', MdIcon);

export { MdIcon };

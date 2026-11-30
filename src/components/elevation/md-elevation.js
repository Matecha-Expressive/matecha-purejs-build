/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-elevation>

import { MateElement, css, defineElement } from '../../core/mate-element.js';

class MdElevation extends MateElement {
  static styles = css`
:host,.shadow,.shadow::before,.shadow::after{border-radius:inherit;inset:0;position:absolute;transition-duration:inherit;transition-property:inherit;transition-timing-function:inherit}
:host{display:flex;pointer-events:none;transition-property:box-shadow,opacity}
.shadow::before,.shadow::after{content:"";transition-property:box-shadow,opacity;--_l:var(--md-elevation-level,0);--_sc:var(--md-elevation-shadow-color,var(--md-sys-color-shadow,#000))}
.shadow::before{box-shadow:0 calc(1px*(var(--_l) + clamp(0,var(--_l) - 3,2))) calc(1px*(2*var(--_l) + 2*clamp(0,var(--_l),1))) 0 color-mix(in srgb,var(--_sc) calc(18% + 2%*var(--_l)),transparent)}
.shadow::after{box-shadow:0 0 calc(1px*(1.5*var(--_l))) calc(1px*clamp(0,var(--_l) - 3,2)*-.5) color-mix(in srgb,var(--_sc) 12%,transparent)}`;
  build() { this.shadowRoot.innerHTML = '<span class="shadow"></span>'; this.setAttribute('aria-hidden', 'true'); }
}

defineElement('md-elevation', MdElevation);

export { MdElevation };

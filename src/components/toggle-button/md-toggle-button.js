/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-toggle-button>

import { MdButtonBase } from '../button/md-button.js';
import { css, defineElement } from '../../core/mate-element.js';
import { btnVars } from '../../core/utils.js';

class MdToggleButton extends MdButtonBase {
  static props = { variant: { type: String, reflect: true, default: 'filled' }, type: { type: String, reflect: true, default: 'button' } };
  static styles = btnVars('toggle-button', { bg: 'var(--md-sys-color-surface-container)', fg: 'var(--md-sys-color-on-surface-variant)', ubg: 'var(--md-sys-color-surface-container)', ufg: 'var(--md-sys-color-on-surface-variant)', sbg: 'var(--md-sys-color-primary)', sfg: 'var(--md-sys-color-on-primary)' }) + css`
:host([variant=tonal]){--_ubg:var(--md-sys-color-secondary-container);--_ufg:var(--md-sys-color-on-secondary-container);--_sbg:var(--md-sys-color-secondary);--_sfg:var(--md-sys-color-on-secondary)}
:host([variant=outlined]){--_ubg:transparent;--_ufg:var(--md-sys-color-on-surface-variant);--_bw:1px;--_bd:var(--md-sys-color-outline-variant);--_sbg:var(--md-sys-color-inverse-surface);--_sfg:var(--md-sys-color-inverse-on-surface)}
:host([variant=outlined][selected]){--_bw:0px}
:host([variant=elevated]){--_ubg:var(--md-sys-color-surface-container-low);--_ufg:var(--md-sys-color-primary);--_el:1;--_elh:2}
:host([variant=elevated][selected]){--_sbg:var(--md-sys-color-primary);--_sfg:var(--md-sys-color-on-primary);--_el:0;--_elh:1}`;
  build() { super.build(); this.toggle = true; }
}

defineElement('md-toggle-button', MdToggleButton);

export { MdToggleButton };

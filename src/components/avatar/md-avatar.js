/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-avatar>

import { MateElement, css, defineElement } from '../../core/mate-element.js';

class MdAvatar extends MateElement {
  static props = { src: { type: String }, alt: { type: String }, tone: { type: String, reflect: true, default: 'primary' } };
  static styles = css`
:host{display:inline-flex;align-items:center;justify-content:center;flex:none;width:var(--md-avatar-size,40px);height:var(--md-avatar-size,40px);border-radius:50%;overflow:hidden;box-sizing:border-box;font:500 calc(var(--md-avatar-size,40px)*.4)/1 var(--md-ref-typeface-plain,Inter,sans-serif);
background:var(--_bg);color:var(--_fg);--_bg:var(--md-sys-color-primary);--_fg:var(--md-sys-color-on-primary);user-select:none;transition:background-color .25s,color .25s}
:host([tone=purple]){--_bg:var(--md-sys-color-floating,var(--md-sys-color-primary-container));--_fg:var(--md-sys-color-on-floating,var(--md-sys-color-on-primary-container))}
:host([tone=soft]){--_bg:var(--md-sys-color-surface-container-high);--_fg:var(--md-sys-color-on-surface-variant)}
:host([tone=lavender]){--_bg:var(--md-sys-color-primary-container);--_fg:var(--md-sys-color-on-primary-container)}
:host([tone=pink]){--_bg:var(--md-sys-color-tertiary-container);--_fg:var(--md-sys-color-on-tertiary-container)}
img{width:100%;height:100%;object-fit:cover;display:none}:host([has-img]) img{display:block}:host([has-img]) slot{display:none}
::slotted(md-icon){--md-icon-size:calc(var(--md-avatar-size,40px)*.5)}`;
  build() { this.shadowRoot.innerHTML = '<img part="image" alt=""><slot></slot>'; }
  update() { const i = this.$('img'); if (this.src) { i.src = this.src; i.alt = this.alt || ''; this.setAttribute('has-img', ''); } else { i.removeAttribute('src'); this.removeAttribute('has-img'); } if (this.alt) this.setAttribute('role', 'img'), this.setAttribute('aria-label', this.alt); }
}

defineElement('md-avatar', MdAvatar);

export { MdAvatar };

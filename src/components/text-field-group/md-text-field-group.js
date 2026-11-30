/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-text-field-group>

import { MateElement, css, defineElement } from '../../core/mate-element.js';

class MdTextFieldGroup extends MateElement {
  static styles = css`:host{display:flex;flex-direction:column;gap:2px}`;
  build() { this.shadowRoot.innerHTML = '<slot></slot>'; this.setAttribute('role', 'group'); this.$('slot').addEventListener('slotchange', () => this._pos()); }
  update() { this._pos(); }
  get fields() { return Array.from(this.children).filter(c => /-text-field$/.test(c.localName)); }
  _pos() { const f = this.fields, n = f.length; f.forEach((x, i) => x.setAttribute('data-pos', n === 1 ? 'single' : i === 0 ? 'top' : i === n - 1 ? 'bot' : 'mid')); }
}

defineElement('md-text-field-group', MdTextFieldGroup);

export { MdTextFieldGroup };

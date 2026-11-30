/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// Core — MdFormControl, base class of checkbox / radio / switch / slider

import { MateElement } from './mate-element.js';

class MdFormControl extends MateElement {
  static formAssociated = true;
  static delegatesFocus = true;
  static ariaAttrs = ['aria-label', 'aria-describedby', 'aria-labelledby'];
  get form() { return this._internals ? this._internals.form : null; }
  get labels() { return this._internals ? this._internals.labels : []; }
  get validity() { return this._internals.validity; }
  get validationMessage() { return this._internals.validationMessage; }
  get willValidate() { return this._internals.willValidate; }
  checkValidity() { return this._internals.checkValidity(); }
  reportValidity() { return this._internals.reportValidity(); }
  setCustomValidity(m) { this._custom = m || ''; this._validate(); }
  _validate() { }
  formDisabledCallback(d) { this.disabled = d; }
  focus(o) { this._in && this._in.focus(o); }
  blur() { this._in && this._in.blur(); }
  attributeChangedCallback(n, o, v) { if (n.startsWith('aria-')) { this._ariaDirty = true; this._schedule(); return; } super.attributeChangedCallback(n, o, v); }
  static get observedAttributes() { return [...super.observedAttributes, 'aria-label', 'aria-describedby', 'aria-labelledby']; }
}

export { MdFormControl };

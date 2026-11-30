/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-filled-text-field> <md-outlined-text-field>

import '../field/md-field.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';

/* ---- text field ---- */
class MdTextFieldBase extends MateElement {
  static formAssociated = true;
  static delegatesFocus = true;
  static ariaAttrs = ['aria-label', 'aria-describedby', 'aria-labelledby', 'aria-controls', 'aria-expanded', 'aria-haspopup', 'aria-activedescendant', 'aria-autocomplete', 'aria-invalid'];
  static fieldTag = 'md-outlined-field';
  static props = {
    disabled: { type: Boolean, reflect: true }, error: { type: Boolean, reflect: true }, errorText: { type: String, attribute: 'error-text' },
    label: { type: String }, required: { type: Boolean, reflect: true }, value: { type: String }, prefixText: { type: String, attribute: 'prefix-text' }, suffixText: { type: String, attribute: 'suffix-text' },
    hasLeadingIcon: { type: Boolean, attribute: 'has-leading-icon', reflect: true }, hasTrailingIcon: { type: Boolean, attribute: 'has-trailing-icon', reflect: true },
    supportingText: { type: String, attribute: 'supporting-text' }, textDirection: { type: String, attribute: 'text-direction' },
    rows: { type: Number, default: 2 }, cols: { type: Number, default: 20 }, inputMode: { type: String, attribute: 'inputmode' },
    max: { type: String }, maxLength: { type: Number, attribute: 'maxlength', default: -1 }, min: { type: String }, minLength: { type: Number, attribute: 'minlength', default: -1 },
    noSpinner: { type: Boolean, attribute: 'no-spinner', reflect: true }, pattern: { type: String }, placeholder: { type: String },
    readOnly: { type: Boolean, attribute: 'readonly', reflect: true }, multiple: { type: Boolean, reflect: true }, step: { type: String },
    type: { type: String, default: 'text', reflect: true }, autocomplete: { type: String }, name: { type: String, reflect: true }
  };
  static get observedAttributes() { return [...super.observedAttributes, ...MdTextFieldBase.ariaAttrs]; }
  static styles = css`
:host{display:inline-flex;outline:none;vertical-align:top;-webkit-tap-highlight-color:transparent}
:host([disabled]){pointer-events:none}
.tf{display:flex;flex:1;min-width:0}
md-filled-field,md-outlined-field{flex:1;min-width:0}
:host([data-pos=top]) md-filled-field{--md-filled-field-container-shape:16px 16px 4px 4px}:host([data-pos=mid]) md-filled-field{--md-filled-field-container-shape:4px}:host([data-pos=bot]) md-filled-field{--md-filled-field-container-shape:4px 4px 16px 16px}
.input{flex:1;min-width:0;width:100%;align-self:stretch;margin:0;padding:0;border:0;outline:none;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:inherit;caret-color:var(--md-sys-color-primary);-webkit-appearance:none;appearance:none;text-overflow:ellipsis;resize:none}
textarea.input{padding:16px 0;min-height:calc(var(--md-field-container-height,56px) - 0px);resize:none;overflow:auto;line-height:22px}
:host([resizable]) textarea.input{resize:vertical}
.input::placeholder{color:var(--md-field-placeholder-color,var(--md-sys-color-on-surface-variant));opacity:1}
.input::selection{background:color-mix(in srgb,var(--md-sys-color-primary) 30%,transparent)}
.tf:not(.floated) .input.has-label::placeholder{color:transparent}
.affix{flex:none;color:var(--md-sys-color-on-surface-variant);opacity:0;transition:opacity .15s;white-space:nowrap;align-self:center}
.affix:empty{display:none}.prefix{padding-inline-end:2px}.suffix{padding-inline-start:2px}
.tf.floated .affix{opacity:1}
:host([error]) .input{caret-color:var(--md-sys-color-error)}
:host([no-spinner]) .input::-webkit-inner-spin-button,:host([no-spinner]) .input::-webkit-outer-spin-button{display:none}
:host([no-spinner]) .input[type=number]{-moz-appearance:textfield}
:host([disabled]) .input{color:inherit}`;
  build() {
    this.shadowRoot.innerHTML = '';
    this._ariaDirty = true; this._focused = false; this._nativeError = false; this._nativeErrorText = ''; this._customMsg = '';
    this._mount();
    this.addEventListener('invalid', e => { this._nativeError = true; this._nativeErrorText = this.validationMessage; this._schedule(); });
  }
  _mount() {
    const ta = this.type === 'textarea'; this._isTA = ta; this.shadowRoot.querySelectorAll('.tf').forEach(n => n.remove());
    const w = document.createElement('div'), F = this.constructor.fieldTag;
    w.innerHTML = `<div class="tf"><${F} part="field"><slot name="leading-icon" slot="start"></slot><span class="affix prefix"></span>${ta ? '<textarea class="input" part="input"></textarea>' : '<input class="input" part="input">'}<span class="affix suffix"></span><slot name="trailing-icon" slot="end"></slot></${F}></div>`;
    this._tf = w.firstElementChild; this.shadowRoot.appendChild(this._tf);
    this._field = this._tf.firstElementChild; this._in = this._tf.querySelector('.input'); this._pre = this._tf.querySelector('.prefix'); this._suf = this._tf.querySelector('.suffix');
    const i = this._in;
    i.addEventListener('input', e => { this._p.value = i.value; this._nativeError = false; this._after(); });
    i.addEventListener('change', e => { this._p.value = i.value; this.redispatch(e); this._after(); });
    i.addEventListener('select', e => this.redispatch(e));
    i.addEventListener('focus', () => { this._focused = true; this._schedule(); }); i.addEventListener('blur', () => { this._focused = false; this._schedule(); });
    i.addEventListener('keydown', e => { if (e.key === 'Enter' && !ta && !e.isComposing && !e.defaultPrevented) { const f = this.form; if (f) { const s = f.querySelector('[type=submit]'); if (s || f.querySelectorAll('input,md-filled-text-field,md-outlined-text-field').length === 1) f.requestSubmit(); } } });
    for (const [n, a] of [['leading-icon', 'hasLeadingIcon'], ['trailing-icon', 'hasTrailingIcon']]) { const s = this._tf.querySelector(`slot[name=${n}]`); const f = () => { this[a] = s.assignedNodes().length > 0; }; s.addEventListener('slotchange', f); f(); }
    this._ariaDirty = true; this._syncAll = true;
  }
  _after() { this._syncForm(); this._schedule(); }
  _syncForm() {
    if (!this._internals) return;
    this._internals.setFormValue(this.disabled ? null : this.value);
    const i = this._in; if (!i) return;
    i.setCustomValidity(this._customMsg || '');
    if (i.validity.valid) this._internals.setValidity({}); else this._internals.setValidity(i.validity, i.validationMessage || this._customMsg, i);
  }
  attributeChangedCallback(n, o, v) { if (n.startsWith('aria-')) { this._ariaDirty = true; this._schedule(); return; } super.attributeChangedCallback(n, o, v); }
  update() {
    if (this._isTA !== (this.type === 'textarea')) this._mount();
    const i = this._in, tf = this._tf, T = this.type || 'text';
    if (!this._isTA) { try { i.type = T; } catch (e) { i.type = 'text'; } } else { i.rows = this.rows; i.cols = this.cols; }
    if (i.value !== this.value) i.value = this.value;
    const set = (a, v) => (v === '' || v == null || v === false) ? i.removeAttribute(a) : i.setAttribute(a, v === true ? '' : String(v));
    i.disabled = this.disabled; i.required = this.required; i.readOnly = this.readOnly;
    set('placeholder', this.placeholder); set('pattern', this.pattern); set('min', this.min); set('max', this.max); set('step', this.step); set('autocomplete', this.autocomplete); set('inputmode', this.inputMode);
    set('maxlength', this.maxLength >= 0 ? this.maxLength : ''); set('minlength', this.minLength >= 0 ? this.minLength : ''); set('dir', this.textDirection); set('name', this.name);
    if (!this._isTA) i.multiple = this.multiple;
    i.classList.toggle('has-label', !!this.label);
    if (this._ariaDirty) { for (const a of MdTextFieldBase.ariaAttrs) { const v = this.getAttribute(a); v !== null ? i.setAttribute(a, v) : i.removeAttribute(a); } this._ariaDirty = false; }
    if (!this.getAttribute('aria-label')) i.setAttribute('aria-label', this.label || this.placeholder || ''); 
    this._pre.textContent = this.prefixText || ''; this._suf.textContent = this.suffixText || '';
    const f = this._field, err = this.error || this._nativeError, populated = !!(this.value) || (this.placeholder && false);
    f.disabled = this.disabled; f.error = err; f.focused = this._focused; f.label = this.label; f.populated = populated; f.required = this.required; f.resizable = this.resizable === true || this.hasAttribute('resizable');
    f.supportingText = this.supportingText; f.errorText = this.errorText || this._nativeErrorText; f.count = this.maxLength >= 0 ? this.value.length : -1; f.max = this.maxLength;
    if (this.error || this._nativeError) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid');
    tf.classList.toggle('floated', this._focused || populated);
    this._syncForm();
  }
  get form() { return this._internals ? this._internals.form : null; }
  get labels() { return this._internals ? this._internals.labels : []; }
  get validity() { return this._in ? (this._syncForm(), this._internals.validity) : null; }
  get validationMessage() { return this._internals ? this._internals.validationMessage : ''; }
  get willValidate() { return this._internals ? this._internals.willValidate : true; }
  checkValidity() { this._syncForm(); return this._internals.checkValidity(); }
  reportValidity() { this._syncForm(); const ok = this._internals.checkValidity(); if (!ok) { this._nativeError = true; this._nativeErrorText = this.validationMessage; this._schedule(); } return ok; }
  setCustomValidity(m) { this._customMsg = m || ''; this._syncForm(); }
  get selectionStart() { return this._in.selectionStart; } set selectionStart(v) { this._in.selectionStart = v; }
  get selectionEnd() { return this._in.selectionEnd; } set selectionEnd(v) { this._in.selectionEnd = v; }
  get selectionDirection() { return this._in.selectionDirection; } set selectionDirection(v) { this._in.selectionDirection = v; }
  get valueAsNumber() { return this._in.valueAsNumber; } set valueAsNumber(v) { this._in.valueAsNumber = v; this._p.value = this._in.value; this._after(); }
  get valueAsDate() { return this._in.valueAsDate; } set valueAsDate(v) { this._in.valueAsDate = v; this._p.value = this._in.value; this._after(); }
  select() { this._in.select(); }
  setRangeText(...a) { this._in.setRangeText(...a); this._p.value = this._in.value; this._after(); }
  setSelectionRange(s, e, d) { this._in.setSelectionRange(s, e, d); }
  showPicker() { this._in.showPicker && this._in.showPicker(); }
  stepDown(n) { this._in.stepDown(n); this._p.value = this._in.value; this._after(); }
  stepUp(n) { this._in.stepUp(n); this._p.value = this._in.value; this._after(); }
  focus(o) { this._in && this._in.focus(o); }
  blur() { this._in && this._in.blur(); }
  formResetCallback() { this._p.value = this.getAttribute('value') || ''; this._nativeError = false; this._after(); }
  formStateRestoreCallback(s) { this._p.value = String(s ?? ''); this._after(); }
  formDisabledCallback(d) { this.disabled = d; }
}

class MdFilledTextField extends MdTextFieldBase { static fieldTag = 'md-filled-field'; }

class MdOutlinedTextField extends MdTextFieldBase { static fieldTag = 'md-outlined-field'; }

defineElement('md-filled-text-field', MdFilledTextField);

 defineElement('md-outlined-text-field', MdOutlinedTextField);

export { MdFilledTextField, MdOutlinedTextField, MdTextFieldBase };

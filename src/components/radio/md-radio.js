/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-radio>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MdFormControl } from '../../core/form-control.js';
import { copyAria, css, defineElement } from '../../core/mate-element.js';

/* ---- Radio ---- */
class MdRadio extends MdFormControl {
  static props = { checked: { type: Boolean, reflect: true }, disabled: { type: Boolean, reflect: true }, required: { type: Boolean, reflect: true }, value: { type: String, default: 'on' }, name: { type: String, reflect: true } };
  static styles = css`
:host{display:inline-flex;vertical-align:top;position:relative;width:var(--md-radio-state-layer-size,40px);height:var(--md-radio-state-layer-size,40px);outline:none;-webkit-tap-highlight-color:transparent;cursor:pointer;
--_off:var(--md-radio-icon-color,var(--md-sys-color-on-surface-variant));--_on:var(--md-radio-selected-icon-color,var(--md-sys-color-primary))}
:host([disabled]){cursor:default;pointer-events:none}
.state{position:absolute;inset:0;border-radius:50%;display:flex;align-items:center;justify-content:center;--md-ripple-hover-color:var(--_off);--md-ripple-pressed-color:var(--_on)}
.state md-ripple{border-radius:50%}
.ring{position:relative;width:var(--md-radio-icon-size,20px);height:var(--md-radio-icon-size,20px);border-radius:50%;border:2px solid var(--_off);display:flex;align-items:center;justify-content:center;transition:border-color .2s,transform .3s var(--mate-spring-fast)}
:host(:active) .ring{transform:scale(.88)}
.dot{width:10px;height:10px;border-radius:50%;background:var(--_on);transform:scale(0);transition:transform .36s var(--mate-spring-fast)}
:host([checked]) .ring{border-color:var(--_on)}:host([checked]) .dot{transform:scale(1)}
:host([disabled]) .ring{border-color:color-mix(in srgb,var(--md-sys-color-on-surface) 38%,transparent)}:host([disabled]) .dot{background:color-mix(in srgb,var(--md-sys-color-on-surface) 38%,transparent)}
md-focus-ring{border-radius:50%;--md-focus-ring-offset:0px}
input{appearance:none;-webkit-appearance:none;position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:inherit;z-index:1}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="state"><md-ripple for="in"></md-ripple><md-focus-ring for="in" part="focus-ring"></md-focus-ring><div class="ring"><div class="dot"></div></div></div><input id="in" type="radio">';
    this._in = this.$('input'); this._ariaDirty = true; this._custom = '';
    this._in.addEventListener('click', () => { if (this.disabled) return; if (!this.checked) { this.checked = true; this._uncheckOthers(); this.emit('input', { bubbles: true, composed: true }); this.emit('change', { bubbles: true }); } this._in.checked = true; });
    this._in.addEventListener('change', e => e.stopPropagation());
    this._in.addEventListener('input', e => e.stopPropagation());
    this._in.addEventListener('keydown', e => this._key(e));
  }
  get _group() {
    if (!this.name) return [this];
    const root = this.getRootNode(), f = this.form;
    return Array.from(root.querySelectorAll ? root.querySelectorAll('md-radio') : []).filter(r => r.name === this.name && r.form === f);
  }
  _uncheckOthers() { for (const r of this._group) { if (r === this) continue; if (r.checked) r.checked = false; r._schedule(); } }
  _key(e) {
    const k = e.key; if (!['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(k)) return;
    const g = this._group.filter(r => !r.disabled); if (g.length < 2) return;
    e.preventDefault(); const rtl = getComputedStyle(this).direction === 'rtl';
    const fwd = k === 'ArrowDown' || (k === 'ArrowRight' && !rtl) || (k === 'ArrowLeft' && rtl);
    const i = g.indexOf(this), n = g[(i + (fwd ? 1 : -1) + g.length) % g.length];
    n.focus(); n._in.click();
  }
  _validate() {
    const none = this.required && !this._group.some(r => r.checked);
    this._internals.setValidity(none ? { valueMissing: true } : this._custom ? { customError: true } : {}, none ? 'Please select one of these options.' : this._custom, this._in);
  }
  update() {
    const i = this._in; i.checked = this.checked; i.disabled = this.disabled; i.required = this.required;
    const g = this._group, any = g.some(r => r.checked); i.tabIndex = this.checked || (!any && g.find(r => !r.disabled) === this) ? 0 : -1;
    i.setAttribute('aria-checked', String(this.checked));
    if (this._ariaDirty) { copyAria(this, i); this._ariaDirty = false; }
    this._internals.setFormValue(this.checked ? this.value || 'on' : null); this._validate();
    if (this.checked) this._uncheckOthers();
  }
  formResetCallback() { this.checked = this.hasAttribute('checked'); }
  formStateRestoreCallback(s) { this.checked = s === 'true'; }
}

defineElement('md-radio', MdRadio);

export { MdRadio };

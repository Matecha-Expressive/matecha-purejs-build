/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-checkbox>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MdFormControl } from '../../core/form-control.js';
import { copyAria, css, defineElement } from '../../core/mate-element.js';

/* ---- Checkbox ---- */
class MdCheckbox extends MdFormControl {
  static props = { checked: { type: Boolean, reflect: true }, indeterminate: { type: Boolean, reflect: true }, disabled: { type: Boolean, reflect: true }, required: { type: Boolean, reflect: true }, error: { type: Boolean, reflect: true }, value: { type: String, default: 'on' }, name: { type: String, reflect: true } };
  static styles = css`
:host{display:inline-flex;vertical-align:top;position:relative;width:var(--md-checkbox-state-layer-size,40px);height:var(--md-checkbox-state-layer-size,40px);outline:none;-webkit-tap-highlight-color:transparent;cursor:pointer;
--_sz:var(--md-checkbox-container-size,18px);--_r:var(--md-checkbox-container-shape,2px);--_off:var(--md-checkbox-outline-color,var(--md-sys-color-on-surface-variant));--_on:var(--md-checkbox-selected-container-color,var(--md-sys-color-primary));--_mark:var(--md-checkbox-selected-icon-color,var(--md-sys-color-on-primary))}
:host([disabled]){cursor:default;pointer-events:none}
:host([error]){--_off:var(--md-sys-color-error);--_on:var(--md-sys-color-error);--_mark:var(--md-sys-color-on-error)}
.state{position:absolute;inset:0;border-radius:50%;display:flex;align-items:center;justify-content:center;--md-ripple-hover-color:var(--_off);--md-ripple-pressed-color:var(--_on)}
.state md-ripple{border-radius:50%}
.box{position:relative;width:var(--_sz);height:var(--_sz);border-radius:var(--_r);border:2px solid var(--_off);background:transparent;display:flex;align-items:center;justify-content:center;
transition:background-color .2s,border-color .2s,transform .3s var(--mate-spring-fast),border-radius .3s var(--mate-spring-fast)}
:host(:active) .box{transform:scale(.86);border-radius:5px}
:host([checked]) .box,:host([indeterminate]) .box{background:var(--_on);border-color:var(--_on)}
svg{position:absolute;inset:-2px;width:calc(100% + 4px);height:calc(100% + 4px);fill:none;stroke:var(--_mark);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.tick{stroke-dasharray:14;stroke-dashoffset:14;transition:stroke-dashoffset .3s var(--mate-ease-decel)}
.dash{stroke-dasharray:10;stroke-dashoffset:10;transition:stroke-dashoffset .25s var(--mate-ease-decel)}
:host([checked]:not([indeterminate])) .tick{stroke-dashoffset:0;transition-delay:.05s}:host([indeterminate]) .dash{stroke-dashoffset:0}
:host([disabled]) .box{border-color:color-mix(in srgb,var(--md-sys-color-on-surface) 38%,transparent)}
:host([disabled][checked]) .box,:host([disabled][indeterminate]) .box{background:color-mix(in srgb,var(--md-sys-color-on-surface) 38%,transparent);border-color:transparent}
:host([disabled]) svg{stroke:var(--md-sys-color-surface)}
md-focus-ring{border-radius:50%;--md-focus-ring-offset:0px}
input{appearance:none;-webkit-appearance:none;position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:inherit;z-index:1}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="state"><md-ripple for="in"></md-ripple><md-focus-ring for="in" part="focus-ring"></md-focus-ring><div class="box"><svg viewBox="0 0 18 18"><path class="tick" d="M5 9.4 7.9 12.3 13 6.2"/><path class="dash" d="M5.2 9h7.6"/></svg></div></div><input id="in" type="checkbox">';
    this._in = this.$('input'); this._ariaDirty = true; this._custom = '';
    this._in.addEventListener('click', e => { if (this.disabled) return; this.checked = this._in.checked; this.indeterminate = false; this._sync(); });
    this._in.addEventListener('change', e => { e.stopPropagation(); this.redispatch(e); });
  }
  _validate() { const v = this.required && !this.checked; this._internals.setValidity(v ? { valueMissing: true } : this._custom ? { customError: true } : {}, v ? 'Please check this box if you want to proceed.' : this._custom, this._in); }
  _sync() { this._internals.setFormValue(this.checked ? this.value || 'on' : null); this._validate(); }
  update() {
    const i = this._in; i.checked = this.checked; i.indeterminate = this.indeterminate; i.disabled = this.disabled; i.required = this.required;
    i.setAttribute('aria-checked', this.indeterminate ? 'mixed' : String(this.checked));
    if (this._ariaDirty) { copyAria(this, i); this._ariaDirty = false; }
    this._sync();
  }
  formResetCallback() { this.checked = this.hasAttribute('checked'); this.indeterminate = false; }
  formStateRestoreCallback(s) { this.checked = s === 'true'; }
}

defineElement('md-checkbox', MdCheckbox);

export { MdCheckbox };

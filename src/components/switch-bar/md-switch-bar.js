/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-switch-bar>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import '../switch/md-switch.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';

class MdSwitchBar extends MateElement {
  static formAssociated = true; static delegatesFocus = true;
  static props = { selected: { type: Boolean, reflect: true }, disabled: { type: Boolean, reflect: true }, label: { type: String }, name: { type: String, reflect: true }, value: { type: String, default: 'on' }, required: { type: Boolean, reflect: true } };
  static styles = css`
:host{display:block;width:100%;outline:none;-webkit-tap-highlight-color:transparent;--_bh:var(--md-switch-bar-container-height,72px);--md-ripple-hover-color:currentColor;--md-ripple-pressed-color:currentColor}
:host([disabled]){pointer-events:none;opacity:.38}
.bar{position:relative;display:flex;align-items:center;gap:16px;box-sizing:border-box;width:100%;min-height:var(--_bh);padding:12px 24px 12px 28px;border:0;margin:0;overflow:hidden;cursor:pointer;outline:none;text-align:start;
border-radius:var(--md-switch-bar-container-shape,calc(var(--_bh)/2));background:var(--md-switch-bar-container-color,var(--md-sys-color-surface-container-highest));color:var(--md-switch-bar-label-text-color,var(--md-sys-color-on-surface));
font:500 16px/24px var(--md-ref-typeface-plain,Inter,sans-serif);-webkit-touch-callout:none;touch-action:manipulation;user-select:none;-webkit-user-select:none;
transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .25s ease,color .25s ease}
:host([selected]) .bar{background:var(--md-switch-bar-selected-container-color,var(--md-sys-color-primary-container));color:var(--md-switch-bar-selected-label-text-color,var(--md-sys-color-on-primary-container))}
.bar.hold{border-radius:var(--md-switch-bar-pressed-container-shape,calc(var(--_bh)*.25))}
.text{flex:1;min-width:0;display:flex;flex-direction:column}
.sup{font:400 13px/18px var(--md-ref-typeface-plain,Inter,sans-serif);opacity:.8}.sup:not(.has){display:none}
md-switch{flex:none;pointer-events:none}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="bar" part="bar" role="switch" tabindex="0"><md-ripple part="ripple"></md-ripple><md-focus-ring part="focus-ring" inward></md-focus-ring><span class="text"><span class="lbl"><slot></slot><span class="t"></span></span><span class="sup"><slot name="supporting-text"></slot></span></span><md-switch aria-hidden="true"></md-switch></div>';
    this._bar = this.$('.bar'); this._sw = this.$('md-switch'); this._sw.inert = true; this._custom = '';
    this.bindHold(this._bar);
    const s = this.$('slot[name=supporting-text]'), sup = this.$('.sup'); const f = () => sup.classList.toggle('has', s.assignedNodes().length > 0); s.addEventListener('slotchange', f); f();
    const press = on => () => this._sw.classList.toggle('pressing', on);
    this._bar.addEventListener('pointerdown', press(true)); ['pointerup', 'pointercancel', 'pointerleave', 'contextmenu'].forEach(t => this._bar.addEventListener(t, press(false)));
    this._bar.addEventListener('click', () => this._toggle());
    this._bar.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); this._bar.click(); } });
    this._ariaDirty = true;
  }
  _toggle() { if (this.disabled) return; this.selected = !this.selected; this._sync(); this.emit('input', { bubbles: true, composed: true }); this.emit('change', { bubbles: true }); }
  _sync() { if (!this._internals) return; this._internals.setFormValue(this.selected ? (this.value || 'on') : null); const bad = this.required && !this.selected; this._internals.setValidity(bad ? { valueMissing: true } : this._custom ? { customError: true } : {}, bad ? 'Please turn this switch on if you want to proceed.' : this._custom, this._bar); }
  update() {
    this._sw.selected = this.selected; this._sw.disabled = this.disabled; this.$('.t').textContent = this.label || '';
    const b = this._bar; b.setAttribute('aria-checked', String(this.selected)); b.setAttribute('aria-disabled', String(this.disabled)); b.tabIndex = this.disabled ? -1 : 0;
    const al = this.getAttribute('aria-label') || this.label; al ? b.setAttribute('aria-label', al) : b.removeAttribute('aria-label');
    this._sync();
  }
  get form() { return this._internals ? this._internals.form : null; }
  get validity() { return this._internals.validity; } get validationMessage() { return this._internals.validationMessage; } get willValidate() { return this._internals.willValidate; }
  checkValidity() { this._sync(); return this._internals.checkValidity(); } reportValidity() { this._sync(); return this._internals.reportValidity(); } setCustomValidity(m) { this._custom = m || ''; this._sync(); }
  focus(o) { this._bar && this._bar.focus(o); }
  formResetCallback() { this.selected = this.hasAttribute('selected'); } formStateRestoreCallback(s) { this.selected = s === (this.value || 'on'); } formDisabledCallback(d) { this.disabled = d; }
}

defineElement('md-switch-bar', MdSwitchBar);

export { MdSwitchBar };

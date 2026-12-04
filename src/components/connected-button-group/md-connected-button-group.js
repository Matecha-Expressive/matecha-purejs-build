/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-connected-button> <md-connected-button-group>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';

/* ---- Connected button group (HTML .cbg/.cb) ---- */
class MdConnectedButton extends MateElement {
  static delegatesFocus = true;
  static props = { selected: { type: Boolean, reflect: true }, disabled: { type: Boolean, reflect: true }, value: { type: String, reflect: true }, label: { type: String }, hasIcon: { type: Boolean, attribute: 'has-icon', reflect: true }, pos: { type: String, attribute: 'data-pos', reflect: true } };
  static styles = css`
:host{display:inline-flex;vertical-align:top;outline:none;-webkit-tap-highlight-color:transparent;--md-ripple-hover-color:var(--md-sys-color-on-surface);--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--md-sys-color-on-surface)}
:host([disabled]){pointer-events:none;opacity:.38}
.cb{position:relative;display:inline-flex;align-items:center;justify-content:center;height:var(--md-connected-button-container-height,40px);min-width:36px;padding:0 8px;border:0;margin:0;overflow:hidden;cursor:pointer;outline:none;
background:var(--md-connected-button-container-color,var(--md-sys-color-surface-container));color:var(--md-connected-button-label-text-color,var(--md-sys-color-on-surface));font:500 13px/20px var(--md-ref-typeface-plain,Inter,sans-serif);border-radius:6px;-webkit-appearance:none;appearance:none;
transition:padding .38s var(--mate-spring-fast),background-color .25s,color .25s,border-radius .32s cubic-bezier(.2,0,0,1)}
:host([data-pos=first]) .cb{border-radius:20px 6px 6px 20px}:host([data-pos=last]) .cb{border-radius:6px 20px 20px 6px}:host([data-pos=single]) .cb{border-radius:20px}
:host([data-vertical]) .cb{width:100%}:host([data-vertical][data-pos=first]) .cb{border-radius:20px 20px 6px 6px}:host([data-vertical][data-pos=last]) .cb{border-radius:6px 6px 20px 20px}:host([data-vertical][data-pos=single]) .cb{border-radius:20px}
:host([selected]) .cb{background:var(--md-connected-button-selected-container-color,var(--md-sys-color-primary));color:var(--md-connected-button-selected-label-text-color,var(--md-sys-color-on-primary));padding:0 20px;border-radius:20px;--md-ripple-hover-color:var(--md-sys-color-on-primary);--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--md-sys-color-on-primary)}
.cb.hold{border-radius:10px!important}
.icon{display:none;align-items:center;justify-content:center;--md-icon-size:20px}:host([has-icon]) .icon{display:inline-flex}.icon ::slotted(*){font-size:20px}
.lbl{display:inline-block;max-width:0;opacity:0;white-space:nowrap;overflow:hidden;transition:max-width .38s var(--mate-spring-fast),opacity .2s,margin .3s}
:host([has-icon]) .lbl{margin-inline-start:0}
:host([selected]) .lbl,:host([show-label]) .lbl{max-width:90px;opacity:1}
:host([has-icon][selected]) .lbl,:host([has-icon][show-label]) .lbl{margin-inline-start:8px}
:host([show-label]) .cb{padding:0 12px}:host([show-label][selected]) .cb{padding:0 22px}
:host(:not([has-icon])) .lbl{max-width:none;opacity:1}`;
  build() {
    this.shadowRoot.innerHTML = '<button class="cb" part="button" type="button"><md-ripple part="ripple"></md-ripple><md-focus-ring part="focus-ring"></md-focus-ring><span class="icon"><slot name="icon"></slot></span><span class="lbl"><slot></slot><span class="t"></span></span></button>';
    this._b = this.$('.cb'); this.bindHold(this._b); const s = this.$('slot[name=icon]'); const f = () => { this.hasIcon = s.assignedNodes().length > 0; }; s.addEventListener('slotchange', f); f();
  }
  update() { this._b.disabled = this.disabled; this._b.setAttribute('aria-pressed', String(this.selected)); this.$('.t').textContent = this.label || ''; }
  focus(o) { this._b && this._b.focus(o); }
}

defineElement('md-connected-button', MdConnectedButton);

class MdConnectedButtonGroup extends MateElement {
  static props = { multiple: { type: Boolean, reflect: true }, showLabels: { type: Boolean, attribute: 'show-labels', reflect: true } };
  static styles = css`:host{display:inline-flex;align-items:center;gap:2px;vertical-align:top}`;
  build() { this.shadowRoot.innerHTML = '<slot></slot>'; this.setAttribute('role', 'group'); this.$('slot').addEventListener('slotchange', () => this._pos()); this.addEventListener('click', e => this._click(e)); }
  get buttons() { return Array.from(this.children).filter(c => c instanceof MdConnectedButton); }
  get value() { return this.buttons.filter(b => b.selected).map(b => b.value); }
  _pos() { const b = this.buttons, n = b.length; b.forEach((x, i) => { x.setAttribute('data-pos', n === 1 ? 'single' : i === 0 ? 'first' : i === n - 1 ? 'last' : 'mid'); x.toggleAttribute('show-label', this.showLabels); }); }
  update() { this._pos(); }
  _click(e) {
    const t = this.buttons.find(b => b === e.target || b.contains(e.target)); if (!t || t.disabled) return;
    if (this.multiple) t.selected = !t.selected; else { if (t.selected) return; this.buttons.forEach(b => { b.selected = b === t; }); }
    this.emit('change', { bubbles: true }); this.emit('input', { bubbles: true, composed: true });
  }
}

defineElement('md-connected-button-group', MdConnectedButtonGroup);

export { MdConnectedButton, MdConnectedButtonGroup };

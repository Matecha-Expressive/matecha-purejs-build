/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-segmented-button> <md-segmented-button-set> <md-outlined-segmented-button> <md-outlined-segmented-button-set>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';

/* ---- Segmented buttons (HTML .mate-segmented-trio / .mate-seg-btn) ---- */
class MdSegmentedButton extends MateElement {
  static delegatesFocus = true;
  static props = { selected: { type: Boolean, reflect: true }, disabled: { type: Boolean, reflect: true }, label: { type: String }, value: { type: String, reflect: true }, hasIcon: { type: Boolean, attribute: 'has-icon', reflect: true }, pos: { type: String, attribute: 'data-pos', reflect: true }, outlined: { type: Boolean, reflect: true } };
  static styles = css`
:host{display:inline-flex;vertical-align:top;outline:none;--md-ripple-hover-color:var(--md-sys-color-on-primary-container);--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--md-sys-color-on-primary-container)}
:host([disabled]){pointer-events:none;opacity:.38}
.seg{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:var(--md-segmented-button-container-height,40px);padding:0 14px;border:0;margin:0;overflow:hidden;cursor:pointer;outline:none;
background:var(--md-segmented-button-container-color,var(--md-sys-color-primary-container));color:var(--md-segmented-button-label-text-color,var(--md-sys-color-on-primary-container));font:500 13px/20px var(--md-ref-typeface-plain,Inter,sans-serif);border-radius:6px;-webkit-appearance:none;appearance:none;white-space:nowrap;
transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .25s,color .25s,padding .38s var(--mate-spring-fast)}
:host([data-pos=first]) .seg{border-radius:20px 6px 6px 20px}:host([data-pos=last]) .seg{border-radius:6px 20px 20px 6px}:host([data-pos=single]) .seg{border-radius:20px}
:host([selected]) .seg{background:var(--md-segmented-button-selected-container-color,var(--mate-seg-active-bg,var(--md-sys-color-secondary)));color:var(--md-segmented-button-selected-label-text-color,var(--mate-seg-active-text,var(--md-sys-color-on-secondary)));border-radius:20px;padding:0 18px;--md-ripple-hover-color:currentColor;--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:currentColor}
.seg.hold{border-radius:10px!important}
.icon{display:none;--md-icon-size:18px}:host([has-icon]) .icon{display:inline-flex}.icon ::slotted(*){font-size:18px}
.chk{display:none}
:host([outlined]){--md-ripple-pressed-opacity:.10;--md-ripple-hover-color:var(--md-sys-color-on-surface);--md-ripple-pressed-color:var(--md-sys-color-on-surface)}
:host([outlined]) .seg,:host([outlined][data-pos]) .seg,:host([outlined][selected]) .seg,:host([outlined]) .seg.hold{border-radius:0!important;padding:0 16px;background:var(--md-outlined-segmented-button-container-color,transparent);color:var(--md-outlined-segmented-button-label-text-color,var(--md-sys-color-on-surface));gap:0}
:host([outlined][selected]) .seg{background:var(--md-outlined-segmented-button-selected-container-color,var(--md-sys-color-secondary-container));color:var(--md-outlined-segmented-button-selected-label-text-color,var(--md-sys-color-on-secondary-container))}
:host([outlined]) .chk{display:inline-flex;align-items:center;justify-content:center;width:0;overflow:hidden;opacity:0;transition:width .3s var(--mate-spring-fast),opacity .2s}.chk svg{width:18px;height:18px;fill:currentColor;flex:none}
:host([outlined][selected]) .chk{width:18px;margin-inline-end:8px;opacity:1}:host([outlined][selected]) .icon{display:none}:host([outlined][has-icon]:not([selected])) .icon{margin-inline-end:8px}`;
  build() {
    this.shadowRoot.innerHTML = '<button class="seg" part="button" type="button" role="radio"><md-ripple></md-ripple><md-focus-ring></md-focus-ring><span class="icon"><slot name="icon"></slot></span><span class="label"><slot></slot><span class="t"></span></span></button>';
    const chk = document.createElement('span'); chk.className = 'chk'; chk.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>'; this.$('.seg').insertBefore(chk, this.$('.icon'));
    this._b = this.$('.seg'); this.bindHold(this._b); const s = this.$('slot[name=icon]'); const f = () => { this.hasIcon = s.assignedNodes().length > 0; }; s.addEventListener('slotchange', f); f();
  }
  update() { this._b.disabled = this.disabled; this._b.setAttribute('aria-checked', String(this.selected)); this.$('.t').textContent = this.label || ''; }
  focus(o) { this._b && this._b.focus(o); }
}

class MdSegmentedButtonSet extends MateElement {
  static props = { multiselect: { type: Boolean, reflect: true }, variant: { type: String, reflect: true } };
  static styles = css`:host{display:inline-flex;align-items:center;gap:3px;vertical-align:top;width:max-content;max-width:100%}
:host([variant=outlined]){gap:0;border:1px solid var(--md-outlined-segmented-button-outline-color,var(--md-sys-color-outline));border-radius:var(--md-outlined-segmented-button-container-shape,20px);overflow:hidden;box-sizing:border-box}
:host([variant=outlined]) ::slotted(:not(:first-child)){border-inline-start:1px solid var(--md-outlined-segmented-button-outline-color,var(--md-sys-color-outline))}`;
  build() { this.shadowRoot.innerHTML = '<slot></slot>'; this.setAttribute('role', 'group'); this.$('slot').addEventListener('slotchange', () => this._pos()); this.addEventListener('click', e => this._click(e)); }
  get buttons() { return Array.from(this.children).filter(c => c instanceof MdSegmentedButton); }
  get selectedItems() { return this.buttons.filter(b => b.selected); }
  _pos() { const b = this.buttons, n = b.length; b.forEach((x, i) => { x.setAttribute('data-pos', n === 1 ? 'single' : i === 0 ? 'first' : i === n - 1 ? 'last' : 'mid'); x.toggleAttribute('outlined', this.variant === 'outlined'); }); this.setAttribute('role', this.multiselect ? 'group' : 'radiogroup'); }
  update() { this._pos(); }
  selectIndex(i) { const t = this.buttons[i]; if (t) this._select(t); }
  _select(t) {
    if (this.multiselect) t.selected = !t.selected; else { if (t.selected) return; this.buttons.forEach(b => { b.selected = b === t; }); }
    this.emit('segmented-button-set-selection', { bubbles: true, composed: true, detail: { button: t, selected: t.selected, index: this.buttons.indexOf(t) } }); this.emit('change', { bubbles: true });
  }
  _click(e) { const t = this.buttons.find(b => b === e.target || b.contains(e.target)); if (t && !t.disabled) this._select(t); }
}

class MdOutlinedSegmentedButton extends MdSegmentedButton { build() { super.build(); this.outlined = true; } }

class MdOutlinedSegmentedButtonSet extends MdSegmentedButtonSet { build() { super.build(); this.variant = 'outlined'; } }

defineElement('md-segmented-button', MdSegmentedButton);

 defineElement('md-segmented-button-set', MdSegmentedButtonSet);

defineElement('md-outlined-segmented-button', MdOutlinedSegmentedButton);

 defineElement('md-outlined-segmented-button-set', MdOutlinedSegmentedButtonSet);

export { MdOutlinedSegmentedButton, MdOutlinedSegmentedButtonSet, MdSegmentedButton, MdSegmentedButtonSet };

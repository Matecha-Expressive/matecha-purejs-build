/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-filled-field> <md-outlined-field>

import { MateElement, css, defineElement } from '../../core/mate-element.js';

const FIELD_BASE_CSS = css`
:host{display:inline-flex;vertical-align:top;min-width:var(--md-field-min-width,210px);max-width:100%;text-align:start;
--_lc:var(--md-field-label-text-color,var(--md-sys-color-on-surface-variant));--_fc:var(--md-field-focus-label-text-color,var(--md-sys-color-primary));--_ec:var(--md-sys-color-error);
--_ic:var(--md-field-input-text-color,var(--md-sys-color-on-surface));--_sc:var(--md-field-supporting-text-color,var(--md-sys-color-on-surface-variant));--_h:var(--md-field-container-height,56px);
--_font:400 15px/22px var(--md-ref-typeface-plain,Inter,sans-serif)}
:host([disabled]){pointer-events:none}
.field{position:relative;display:flex;flex-direction:column;flex:1;min-width:0;font:var(--_font)}
.box{position:relative;display:flex;align-items:stretch;min-height:var(--_h);box-sizing:border-box;border-radius:var(--_r)}
.start,.end{display:none;align-items:center;flex:none;color:var(--md-field-icon-color,var(--md-sys-color-on-surface-variant));padding:0 12px;z-index:1}
:host([has-start]) .start,:host([has-end]) .end{display:flex}
.start ::slotted(*),.end ::slotted(*){--md-icon-size:24px}
.middle{position:relative;display:flex;flex:1;min-width:0;align-items:center;padding:0 16px;z-index:1}
:host([has-start]) .middle{padding-inline-start:0}:host([has-end]) .middle{padding-inline-end:0}
.content{flex:1;min-width:0;display:flex;align-items:center;color:var(--_ic);position:relative;z-index:1}
:host([resizable]) .content{align-items:stretch}
.label{position:absolute;inset-inline:16px;top:50%;max-width:calc(100% - 32px);transform:translateY(-50%);pointer-events:none;color:var(--_lc);font:var(--_font);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transform-origin:left center;
transition:transform .3s var(--mate-spring-fast),top .3s var(--mate-spring-fast),font-size .2s,color .2s;z-index:2}
:host(:dir(rtl)) .label{transform-origin:right center}
:host([has-start]) .label{inset-inline-start:0}:host([has-end]) .label{inset-inline-end:0}
:host([focused]) .label{color:var(--_fc)}
:host([error]) .label,:host([error][focused]) .label{color:var(--_ec)}
:host([required]) .label::after{content:'*'}
.supporting{display:flex;justify-content:space-between;gap:16px;padding:4px 16px 0;font:400 12px/16px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--_sc);min-height:0}
.supporting:empty{display:none}
:host([error]) .supporting{color:var(--_ec)}
.counter{flex:none;margin-inline-start:auto}
:host([disabled]) .label,:host([disabled]) .content,:host([disabled]) .supporting{opacity:.38}
:host([disabled]) .start,:host([disabled]) .end{opacity:.38}`;

class MdFieldBase extends MateElement {
  static props = {
    disabled: { type: Boolean, reflect: true }, error: { type: Boolean, reflect: true }, focused: { type: Boolean, reflect: true }, label: { type: String },
    populated: { type: Boolean, reflect: true }, required: { type: Boolean, reflect: true }, resizable: { type: Boolean, reflect: true },
    supportingText: { type: String, attribute: 'supporting-text' }, errorText: { type: String, attribute: 'error-text' },
    count: { type: Number, default: -1 }, max: { type: Number, default: -1 },
    hasStart: { type: Boolean, attribute: 'has-start', reflect: true }, hasEnd: { type: Boolean, attribute: 'has-end', reflect: true }
  };
  static styles = FIELD_BASE_CSS;
  chrome() { return ''; }
  build() {
    this.shadowRoot.innerHTML = `<div class="field" part="field"><div class="box" part="container">${this.chrome()}<div class="start"><slot name="start"></slot></div><div class="middle"><span class="label" part="label"></span><div class="content"><slot></slot></div></div><div class="end"><slot name="end"></slot></div></div><div class="supporting" part="supporting"><span class="msg"></span><span class="counter"></span></div></div>`;
    this._label = this.$('.label'); this._msg = this.$('.msg'); this._cnt = this.$('.counter');
    for (const [n, a] of [['start', 'hasStart'], ['end', 'hasEnd']]) { const s = this.$(`slot[name=${n}]`); const f = () => { this[a] = s.assignedElements({ flatten: true }).length > 0; }; s.addEventListener('slotchange', f); f(); }
    if (typeof ResizeObserver !== 'undefined') { this._ro = new ResizeObserver(() => this._measure()); this._ro.observe(this._label); }
  }
  get floated() { return this.focused || this.populated; }
  _measure() { }
  update() {
    this._label.textContent = this.label || ''; this.toggleAttribute('floated', this.floated); this.toggleAttribute('has-label', !!this.label);
    this._msg.textContent = this.error && this.errorText ? this.errorText : (this.supportingText || '');
    this._cnt.textContent = this.count >= 0 && this.max >= 0 ? `${this.count} / ${this.max}` : '';
    this._measure();
  }
  reannounceError() { }
}

class MdFilledField extends MdFieldBase {
  static styles = css`
:host{--_r:var(--md-filled-field-container-shape,16px);--_bg:var(--md-filled-field-container-color,var(--md-sys-color-surface-container));--_ind:var(--md-filled-field-active-indicator-color,var(--md-sys-color-on-surface-variant))}
.bg{position:absolute;inset:0;border-radius:inherit;background:var(--_bg);box-shadow:inset 0 0 0 0 transparent;transition:background-color .25s,box-shadow .2s,border-radius .32s cubic-bezier(.2,0,0,1)}
:host([focused]) .bg{box-shadow:inset 0 0 0 2px var(--md-sys-color-primary)}:host([error]) .bg{box-shadow:inset 0 0 0 1px var(--md-sys-color-error)}:host([error][focused]) .bg{box-shadow:inset 0 0 0 2px var(--md-sys-color-error)}
:host(:hover) .bg{background:color-mix(in srgb,var(--_bg),var(--md-sys-color-on-surface) 6%)}
:host([disabled]) .bg{background:color-mix(in srgb,var(--md-sys-color-on-surface) 4%,transparent)}
.ind{display:none;position:absolute;inset-inline:0;bottom:0;height:1px;background:var(--_ind);transition:height .2s,background-color .2s}
.ind::after{content:'';position:absolute;inset-inline:0;bottom:0;height:0;background:var(--md-sys-color-primary);transform:scaleX(0);transition:transform .3s var(--mate-ease-decel),height .2s}
:host([focused]) .ind{height:1px}:host([focused]) .ind::after{height:2px;transform:scaleX(1)}
:host([error]) .ind,:host([error]) .ind::after{background:var(--md-sys-color-error)}
.middle{padding-top:0}
.label{top:50%}
:host([floated]) .label{top:8px;transform:translateY(0) scale(.75);width:133%;inset-inline-end:auto}
:host([floated][has-label]) .content{padding-top:18px}
:host([has-label]) .content{min-height:var(--_h)}
:host([floated][has-label]) .content{align-items:flex-end;padding-bottom:8px;padding-top:24px}
:host([floated][has-label][resizable]) .content{align-items:stretch}`;
  chrome() { return '<div class="bg"></div><div class="ind"></div>'; }
}

class MdOutlinedField extends MdFieldBase {
  static styles = css`
:host{--_r:var(--md-outlined-field-container-shape,16px);--_oc:var(--md-outlined-field-outline-color,var(--md-sys-color-outline-variant));--_ow:var(--md-outlined-field-outline-width,1px);--_nw:0px}
.outline{position:absolute;inset:0;display:flex;border-radius:inherit;pointer-events:none;color:var(--_oc);z-index:0}
.o-s,.o-n,.o-e{box-sizing:border-box;border:var(--_ow) solid currentColor;transition:border-color .2s,border-width .15s}
.o-s{width:16px;border-inline-end:0;border-start-start-radius:var(--_r);border-end-start-radius:var(--_r)}
.o-n{flex:none;width:var(--_nw);border-inline:0;transition:width .25s var(--mate-spring-fast),border-color .2s,border-width .15s}
.o-e{flex:1;border-inline-start:0;border-start-end-radius:var(--_r);border-end-end-radius:var(--_r)}
:host([floated][has-label]) .o-n{border-top-color:transparent}
:host(:hover) .outline{color:var(--md-outlined-field-hover-outline-color,var(--md-sys-color-outline))}
:host([focused]) .outline{color:var(--md-sys-color-primary)}
:host([focused]) .o-s,:host([focused]) .o-n,:host([focused]) .o-e{border-width:2px}
:host([error]) .outline,:host([error][focused]) .outline{color:var(--md-sys-color-error)}
:host([disabled]) .outline{color:color-mix(in srgb,var(--md-sys-color-on-surface) 12%,transparent)}
.label{top:50%}
:host([floated]) .label{top:0;transform:translateY(-50%) scale(.75);width:133%;inset-inline-end:auto;padding-inline:0;z-index:2}
:host([floated]) .label{margin-inline-start:-4px;padding-inline:4px}
.middle{padding-top:0}
:host(.shaped){--_r:var(--md-outlined-field-container-shape,6px)}
:host([has-start]) .label,:host([has-start]) .middle{}
`;
  chrome() { return '<div class="outline"><div class="o-s"></div><div class="o-n"></div><div class="o-e"></div></div>'; }
  _measure() {
    if (!this._label) return; const on = this.floated && this.label;
    const w = on ? this._label.scrollWidth * .75 + 8 : 0; this.style.setProperty('--_nw', on ? `${Math.ceil(w)}px` : '0px');
    const hs = this.hasStart && !this.floated ? 0 : 0;
    this.$('.o-s').style.width = this.hasStart ? `${16 + this.$('.start').offsetWidth}px` : '16px';
    this._label.style.insetInlineStart = '';
  }
}

defineElement('md-filled-field', MdFilledField);

 defineElement('md-outlined-field', MdOutlinedField);

export { MdFieldBase, MdFilledField, MdOutlinedField };

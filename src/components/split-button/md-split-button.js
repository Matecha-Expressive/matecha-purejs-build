/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-split-button>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { ARROW_SVG } from '../../core/utils.js';

/* ---- Split button (HTML .mate-split-btn) ---- */
class MdSplitButton extends MateElement {
  static props = { variant: { type: String, reflect: true, default: 'filled' }, disabled: { type: Boolean, reflect: true }, open: { type: Boolean, reflect: true }, hasIcon: { type: Boolean, attribute: 'has-icon', reflect: true }, size: { type: String, reflect: true }, arrowLabel: { type: String, attribute: 'arrow-label' } };
  static styles = css`
:host{display:inline-flex;vertical-align:top;--_bg:var(--md-sys-color-primary);--_fg:var(--md-sys-color-on-primary);--_bd:transparent;--md-ripple-hover-color:var(--_fg);--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--_fg)}
:host([variant=tonal]){--_bg:var(--md-sys-color-secondary-container);--_fg:var(--md-sys-color-on-secondary-container)}
:host([variant=outlined]){--_bg:transparent;--_fg:var(--md-sys-color-primary);--_bd:var(--md-sys-color-outline-variant)}
:host([variant=elevated]){--_bg:var(--md-sys-color-surface-container-low);--_fg:var(--md-sys-color-primary)}
:host([disabled]){pointer-events:none;opacity:.38}
:host([size=xs]){--_sh:32px;--_spx:12px;--_sg:4px;--_sfs:14px;--_sic:20px;--_saw:34px}
:host([size=s]){--_sh:40px;--_spx:16px;--_sg:8px;--_sfs:14px;--_sic:20px;--_saw:38px}
:host([size=m]){--_sh:56px;--_spx:24px;--_sg:8px;--_sfs:16px;--_sic:24px;--_saw:52px}
:host([size=l]){--_sh:96px;--_spx:48px;--_sg:12px;--_sfs:24px;--_sic:32px;--_saw:80px}
:host([size=xl]){--_sh:136px;--_spx:64px;--_sg:16px;--_sfs:32px;--_sic:40px;--_saw:112px}
.split{display:inline-flex;align-items:center;gap:2px}
button{position:relative;display:inline-flex;align-items:center;justify-content:center;height:var(--_sh,40px);border:0;margin:0;background:var(--_bg);color:var(--_fg);cursor:pointer;outline:none;overflow:hidden;font:500 var(--_sfs,14px)/1.4 var(--md-ref-typeface-plain,Inter,sans-serif);letter-spacing:.01em;-webkit-appearance:none;appearance:none;
box-shadow:inset 0 0 0 1px var(--_bd);transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .25s,color .25s}
.main{gap:var(--_sg,8px);padding:0 var(--_spx,16px) 0 calc(var(--_spx,16px) + 2px);border-radius:calc(var(--_sh,40px)/2) 4px 4px calc(var(--_sh,40px)/2)}.main.hold{border-radius:calc(var(--_sh,40px)*.25) 4px 4px calc(var(--_sh,40px)*.25)}
.arrow{width:var(--_saw,38px);border-radius:4px calc(var(--_sh,40px)/2) calc(var(--_sh,40px)/2) 4px}.arrow.hold{border-radius:4px calc(var(--_sh,40px)*.25) calc(var(--_sh,40px)*.25) 4px}
.arrow svg{width:var(--_sic,20px);height:var(--_sic,20px);fill:currentColor;transition:transform .35s var(--mate-spring-fast)}:host([open]) .arrow svg{transform:rotate(180deg)}
.icon{display:none;--md-icon-size:var(--_sic,18px)}:host([has-icon]) .icon{display:inline-flex}.icon ::slotted(*){font-size:var(--_sic,18px)}
:host(:dir(rtl)) .main{border-radius:4px calc(var(--_sh,40px)/2) calc(var(--_sh,40px)/2) 4px}:host(:dir(rtl)) .arrow{border-radius:calc(var(--_sh,40px)/2) 4px 4px calc(var(--_sh,40px)/2)}`;
  build() {
    this.shadowRoot.innerHTML = `<div class="split" part="container"><button class="main" part="main" type="button"><md-ripple></md-ripple><md-focus-ring></md-focus-ring><span class="icon"><slot name="icon"></slot></span><span class="label"><slot></slot></span></button><button class="arrow" part="arrow" type="button" aria-haspopup="menu" aria-expanded="false"><md-ripple></md-ripple><md-focus-ring></md-focus-ring>${ARROW_SVG}</button></div><slot name="menu"></slot>`;
    this._main = this.$('.main'); this._arrow = this.$('.arrow'); this.bindHold(this._main); this.bindHold(this._arrow);
    const s = this.$('slot[name=icon]'); const f = () => { this.hasIcon = s.assignedNodes().length > 0; }; s.addEventListener('slotchange', f); f();
    this._arrow.addEventListener('click', () => { this.open = !this.open; this.emit('arrow-click', { bubbles: true, composed: true }); });
    this.$('slot[name=menu]').addEventListener('slotchange', () => this._wire());
  }
  get menu() { return this.$('slot[name=menu]').assignedElements()[0] || null; }
  _wire() { const m = this.menu; if (!m || m._splitBound) return; m._splitBound = true; m.anchorElement = this._arrow; m.anchorCorner = 'end-end'; m.menuCorner = 'start-end'; m.skipRestoreFocus = true; m.addEventListener('closed', () => { this.open = false; }); m.addEventListener('closing', () => { this.open = false; }); }
  update() { this._main.disabled = this._arrow.disabled = this.disabled; this._arrow.setAttribute('aria-label', this.arrowLabel || 'More options'); this._arrow.setAttribute('aria-expanded', String(this.open)); const m = this.menu; if (m) { this._wire(); if (m.open !== this.open) m.open = this.open; } }
}

defineElement('md-split-button', MdSplitButton);

export { MdSplitButton };

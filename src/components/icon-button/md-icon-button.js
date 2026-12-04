/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-icon-button> <md-filled-icon-button> <md-filled-tonal-icon-button> <md-outlined-icon-button>

import { MdButtonBase } from '../button/md-button.js';
import { css, defineElement } from '../../core/mate-element.js';
import { DIS12 } from '../../core/utils.js';

/* ---- Icon buttons ---- */
const IBTN_CSS = css`
:host{display:inline-flex;vertical-align:top;outline:none;-webkit-tap-highlight-color:transparent;width:var(--_w,40px);height:var(--_w,40px);--_gap:0}
:host([disabled]),:host([soft-disabled]){pointer-events:none}
:host([size=xs]){--_w:32px;--_r:16px;--_rp:8px;--_rs:8px;--_rsp:13px;--md-icon-button-icon-size:20px}
:host([size=s]){--_w:40px;--_r:20px;--_rp:10px;--_rs:12px;--_rsp:16px;--md-icon-button-icon-size:24px}
:host([size=m]){--_w:56px;--_r:28px;--_rp:14px;--_rs:16px;--_rsp:22px;--md-icon-button-icon-size:24px}
:host([size=l]){--_w:96px;--_r:48px;--_rp:24px;--_rs:28px;--_rsp:38px;--md-icon-button-icon-size:32px}
:host([size=xl]){--_w:136px;--_r:68px;--_rp:34px;--_rs:28px;--_rsp:54px;--md-icon-button-icon-size:40px}
.btn{-webkit-touch-callout:none;touch-action:manipulation;position:relative;display:inline-flex;align-items:center;justify-content:center;width:100%;height:100%;padding:0;margin:0;border:0;background:var(--_bg,transparent);color:var(--_fg);border-radius:var(--_r,20px);cursor:pointer;outline:none;text-decoration:none;
font-size:var(--md-icon-button-icon-size,24px);transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .25s,color .25s,transform .3s var(--mate-ease-decel)}
.btn.hold{border-radius:var(--_rs,12px)}
:host([shape=round]) .btn{border-radius:var(--_r,20px)}:host([shape=round]) .btn.hold{border-radius:var(--_rs,12px)}
:host([shape=square]) .btn{border-radius:calc(var(--_rs,12px)*1.25)}:host([shape=square]) .btn.hold,:host([shape=square][toggle][selected]) .btn.hold{border-radius:var(--_rs,12px)}
:host([toggle]) .btn{background:var(--_ubg,var(--_bg,transparent));color:var(--_ufg,var(--_fg))}
:host([toggle][selected]) .btn{background:var(--_sbg,var(--_bg,transparent));color:var(--_sfg,var(--_fg));border-radius:var(--_rs,12px)}
:host([toggle][selected]) .btn.hold{border-radius:var(--_rsp,16px)}
:host([toggle]:not([selected])) .btn.hold{border-radius:var(--_rs,12px)}
.icon{position:relative;display:inline-flex;align-items:center;justify-content:center;--md-icon-size:var(--md-icon-button-icon-size,24px)}
.icon.sel{display:none}:host([toggle][selected]) .icon.sel.has{display:inline-flex}:host([toggle][selected]) .icon.def.alt{display:none}
::slotted(*){font-size:var(--md-icon-button-icon-size,24px);--md-icon-size:var(--md-icon-button-icon-size,24px)}
:host([flip-icon-in-rtl]:dir(rtl)) .icon{transform:scaleX(-1)}
.outline{position:absolute;inset:0;border-radius:inherit;border:var(--_bw,0) solid var(--_bd,transparent);pointer-events:none}
:host([disabled]) .btn,:host([soft-disabled]) .btn{background:var(--_dbg,transparent);color:color-mix(in srgb,var(--md-sys-color-on-surface) 38%,transparent)}
:host([disabled]) .outline{border-color:color-mix(in srgb,var(--md-sys-color-on-surface) 12%,transparent)}`;

const ibVars = (n, o) => css`
:host{--md-ripple-pressed-opacity:var(--md-${n}-pressed-state-layer-opacity,0);--_r:var(--md-${n}-container-shape,20px);--_rp:var(--md-${n}-pressed-container-shape,10px);--_rs:var(--md-${n}-selected-container-shape,12px);--_rsp:var(--md-${n}-selected-pressed-container-shape,16px);
--_w:var(--md-${n}-container-width,40px);--_bg:${o.bg};--_fg:var(--md-${n}-icon-color,${o.fg});--_ubg:${o.ubg || o.bg};--_ufg:var(--md-${n}-unselected-icon-color,${o.ufg || o.fg});
--_sbg:var(--md-${n}-selected-container-color,${o.sbg || o.bg});--_sfg:var(--md-${n}-selected-icon-color,${o.sfg || o.fg});--_dbg:${o.dbg || 'transparent'};--_bw:${o.bw || '0'};--_bd:${o.bd || 'transparent'};
--md-ripple-hover-color:${o.fg};--md-ripple-pressed-color:${o.fg}}
:host([toggle]:not([selected])){--md-ripple-hover-color:${o.ufg || o.fg};--md-ripple-pressed-color:${o.ufg || o.fg}}
:host([toggle][selected]){--md-ripple-hover-color:${o.sfg || o.fg};--md-ripple-pressed-color:${o.sfg || o.fg}}`;

class MdIconButtonBase extends MdButtonBase {
  static props = { flipIconInRtl: { type: Boolean, attribute: 'flip-icon-in-rtl', reflect: true }, ariaLabelSelected: { type: String, attribute: 'aria-label-selected' } };
  static styles = IBTN_CSS;
  contentHTML() { return '<span class="icon def"><slot></slot></span><span class="icon sel"><slot name="selected"></slot></span>'; }
  _mount() {
    super._mount();
    const s = this._btn.querySelector('slot[name=selected]'), d = this._btn.querySelector('.icon.sel'), df = this._btn.querySelector('.icon.def');
    const sync = () => { const has = s.assignedNodes().length > 0; d.classList.toggle('has', has); df.classList.toggle('alt', has); };
    s.addEventListener('slotchange', sync); sync();
  }
  update() {
    super.update();
    if (this.toggle && this.selected && this.ariaLabelSelected) this._btn.setAttribute('aria-label', this.ariaLabelSelected);
    else if (this._ariaDirty === false && this.getAttribute('aria-label')) this._btn.setAttribute('aria-label', this.getAttribute('aria-label'));
  }
  get hasIcon() { return true; } set hasIcon(v) { }
}

class MdIconButton extends MdIconButtonBase { static styles = ibVars('icon-button', { bg: 'transparent', fg: 'var(--md-sys-color-on-surface-variant)', sfg: 'var(--md-sys-color-primary)' }); }

class MdFilledIconButton extends MdIconButtonBase { static styles = ibVars('filled-icon-button', { bg: 'var(--md-sys-color-primary)', fg: 'var(--md-sys-color-on-primary)', ubg: 'var(--md-sys-color-surface-container)', ufg: 'var(--md-sys-color-primary)', dbg: DIS12 }); }

class MdFilledTonalIconButton extends MdIconButtonBase { static styles = ibVars('filled-tonal-icon-button', { bg: 'var(--md-sys-color-primary-container)', fg: 'var(--md-sys-color-on-primary-container)', ubg: 'var(--md-sys-color-surface-container)', ufg: 'var(--md-sys-color-on-surface-variant)', sbg: 'var(--md-sys-color-primary-container)', sfg: 'var(--md-sys-color-on-primary-container)', dbg: DIS12 }); }

class MdOutlinedIconButton extends MdIconButtonBase { static styles = ibVars('outlined-icon-button', { bg: 'transparent', fg: 'var(--md-sys-color-on-surface-variant)', sbg: 'var(--md-sys-color-inverse-surface)', sfg: 'var(--md-sys-color-inverse-on-surface)', bw: '1px', bd: 'var(--md-sys-color-outline)' }); }

MdIconButton.styles = MdIconButton.styles + css`
:host{--_rp:var(--md-icon-button-pressed-container-shape,20px)}
.btn{transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .25s,color .25s,transform .3s var(--mate-spring-fast)}
:host(:not([toggle])) .btn.hold{background:var(--md-icon-button-pressed-container-color,var(--md-sys-color-primary-container));transform:rotate(var(--md-icon-button-pressed-rotation,35deg))}
:host([toggle]) .btn.hold{transform:rotate(var(--md-icon-button-pressed-toggle-rotation,24deg)) scale(.9)}`;

defineElement('md-icon-button', MdIconButton);

 defineElement('md-filled-icon-button', MdFilledIconButton);

defineElement('md-filled-tonal-icon-button', MdFilledTonalIconButton);

 defineElement('md-outlined-icon-button', MdOutlinedIconButton);

export { MdFilledIconButton, MdFilledTonalIconButton, MdIconButton, MdIconButtonBase, MdOutlinedIconButton };

/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-elevated-button> <md-filled-button> <md-filled-tonal-button> <md-outlined-button> <md-text-button>

import '../elevation/md-elevation.js';
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement, copyAria, css, defineElement } from '../../core/mate-element.js';
import { btnVars } from '../../core/utils.js';

const BTN_CSS = css`
:host{display:inline-flex;vertical-align:top;outline:none;-webkit-tap-highlight-color:transparent;min-width:0}
:host([size=xs]){--_h:32px;--_px:12px;--_pxi:12px;--_gap:4px;--_r:16px;--_rp:8px;--_rs:8px;--_rsp:13px;--md-button-icon-size:20px;--_fs:14px;--_lh:20px}
:host([size=s]){--_h:40px;--_px:16px;--_pxi:16px;--_gap:8px;--_r:20px;--_rp:10px;--_rs:12px;--_rsp:16px;--md-button-icon-size:20px;--_fs:14px;--_lh:20px}
:host([size=m]){--_h:56px;--_px:24px;--_pxi:24px;--_gap:8px;--_r:28px;--_rp:14px;--_rs:16px;--_rsp:22px;--md-button-icon-size:24px;--_fs:16px;--_lh:24px}
:host([size=l]){--_h:96px;--_px:48px;--_pxi:48px;--_gap:12px;--_r:48px;--_rp:24px;--_rs:28px;--_rsp:38px;--md-button-icon-size:32px;--_fs:24px;--_lh:32px}
:host([size=xl]){--_h:136px;--_px:64px;--_pxi:64px;--_gap:16px;--_r:68px;--_rp:34px;--_rs:28px;--_rsp:54px;--md-button-icon-size:40px;--_fs:32px;--_lh:40px}
:host([block]){display:flex;width:100%;--_h:var(--md-block-button-height,48px);--_r:var(--md-block-button-shape,calc(var(--_h)/2))}
:host([disabled]),:host([soft-disabled]){pointer-events:none;cursor:default}
.btn{-webkit-touch-callout:none;touch-action:manipulation;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:var(--_gap,8px);width:100%;min-width:0;height:var(--_h,40px);padding:0 var(--_px,20px);margin:0;border:0;
background:var(--_bg,transparent);color:var(--_fg);border-radius:var(--_r,20px);font:500 var(--_fs,14px)/var(--_lh,20px) var(--md-ref-typeface-plain,Inter,sans-serif);letter-spacing:.01em;text-decoration:none;text-transform:none;cursor:pointer;user-select:none;-webkit-user-select:none;outline:none;
white-space:nowrap;vertical-align:top;-webkit-appearance:none;appearance:none;overflow:visible;
transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .25s,color .25s,width .38s var(--mate-spring-fast),padding .38s var(--mate-spring-fast),transform .3s var(--mate-ease-decel),box-shadow .25s}
.btn.hold{border-radius:var(--_rs,12px)}
:host([has-icon]:not([trailing-icon])) .btn{padding-inline-start:var(--_pxi,16px)}
:host([has-icon][trailing-icon]) .btn{padding-inline-end:var(--_pxi,16px)}
:host([toggle]) .btn{background:var(--_ubg,var(--_bg,transparent));color:var(--_ufg,var(--_fg))}
:host([toggle][selected]) .btn{background:var(--_sbg,var(--_bg,transparent));color:var(--_sfg,var(--_fg));border-radius:var(--_rs,12px)}
:host([toggle][selected]) .btn.hold{border-radius:var(--_rsp,16px)}
:host([toggle]:not([selected])) .btn.hold{border-radius:var(--_rs,12px)}
:host([shape=round]) .btn{border-radius:var(--_r,20px)}:host([shape=round]) .btn.hold{border-radius:var(--_rs,12px)}
:host([shape=square]) .btn{border-radius:calc(var(--_rs,12px)*1.25)}:host([shape=square]) .btn.hold,:host([shape=square][toggle][selected]) .btn.hold{border-radius:var(--_rs,12px)}
.label{position:relative;display:inline-flex;align-items:center;overflow:hidden;text-overflow:ellipsis}
.icon{position:relative;display:none;align-items:center;justify-content:center;color:var(--_ic,inherit)}
:host([has-icon]) .icon{display:inline-flex}
:host([trailing-icon]) .icon{order:2}
::slotted([slot=icon]),slot[name=icon]::slotted(*){font-size:var(--md-button-icon-size,18px);width:var(--md-button-icon-size,18px);height:var(--md-button-icon-size,18px);--md-icon-size:var(--md-button-icon-size,18px);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}
.outline{position:absolute;inset:0;border-radius:inherit;border:var(--_bw,0) solid var(--_bd,transparent);pointer-events:none;transition:border-color .25s}
md-elevation{--md-elevation-level:var(--_el,0);transition-duration:.25s}
@media(hover:hover) and (pointer:fine){.btn:hover md-elevation{--md-elevation-level:var(--_elh,var(--_el,0))}}
.btn.hold md-elevation,.btn:active md-elevation{--md-elevation-level:var(--_elp,var(--_el,0))}
:host([disabled]) .btn,:host([soft-disabled]) .btn{background:var(--_dbg,transparent);color:color-mix(in srgb,var(--md-sys-color-on-surface) 38%,transparent);box-shadow:none}
:host([disabled]) .outline,:host([soft-disabled]) .outline{border-color:color-mix(in srgb,var(--md-sys-color-on-surface) 12%,transparent)}
:host([disabled]) md-elevation,:host([soft-disabled]) md-elevation{--md-elevation-level:0}
:host([disabled]) .label,:host([disabled]) .icon{opacity:1}
@media(forced-colors:active){.btn{border:1px solid ButtonText}}`;

class MdButtonBase extends MateElement {
  static formAssociated = true;
  static delegatesFocus = true;
  static ariaAttrs = ['aria-label', 'aria-describedby', 'aria-labelledby', 'aria-expanded', 'aria-haspopup', 'aria-controls'];
  static props = {
    disabled: { type: Boolean, reflect: true }, softDisabled: { type: Boolean, attribute: 'soft-disabled', reflect: true },
    href: { type: String, reflect: true }, download: { type: String, reflect: true }, target: { type: String, reflect: true },
    trailingIcon: { type: Boolean, attribute: 'trailing-icon', reflect: true }, hasIcon: { type: Boolean, attribute: 'has-icon', reflect: true },
    type: { type: String, reflect: true, default: 'submit' }, value: { type: String, reflect: true }, name: { type: String, reflect: true },
    toggle: { type: Boolean, reflect: true }, selected: { type: Boolean, reflect: true }, shape: { type: String, reflect: true }, size: { type: String, reflect: true }
  };
  static styles = BTN_CSS;
  contentHTML() { return '<span class="icon"><slot name="icon"></slot></span><span class="label"><slot></slot></span>'; }
  _mount() {
    const link = !!this.href, tag = link ? 'a' : 'button';
    this._isLink = link;
    this.shadowRoot.querySelectorAll('.btn').forEach(n => n.remove());
    const w = document.createElement('div');
    w.innerHTML = `<${tag} class="btn" part="button"${link ? '' : ' type="button"'}><md-focus-ring part="focus-ring"></md-focus-ring><md-elevation part="elevation"></md-elevation><span class="outline"></span><md-ripple part="ripple"></md-ripple>${this.contentHTML()}</${tag}>`;
    this._btn = w.firstElementChild; this.shadowRoot.appendChild(this._btn);
    this.bindHold(this._btn);
    const slot = this._btn.querySelector('slot[name=icon]');
    if (slot) { const sync = () => { this.hasIcon = slot.assignedNodes().length > 0 || this._iconAttr; }; slot.addEventListener('slotchange', sync); sync(); }
    this._ariaDirty = true;
  }
  build() {
    this._iconAttr = false; this._mount();
    this.addEventListener('click', e => this._onClick(e), true);
  }
  _onClick(e) {
    if (this.disabled || this.softDisabled) { e.stopImmediatePropagation(); e.preventDefault(); return; }
    if (this._isLink) return;
    if (this.toggle) { this.selected = !this.selected; this.emit('input', { bubbles: true, composed: true }); this.emit('change', { bubbles: true }); }
    const f = this.form; if (!f) return;
    if (this.type === 'submit') { this._internals.setFormValue(this.value || null); requestAnimationFrame(() => { f.requestSubmit(); this._internals.setFormValue(null); }); }
    else if (this.type === 'reset') f.reset();
  }
  update() {
    if (this._isLink !== !!this.href) this._mount();
    const b = this._btn;
    if (this._isLink) {
      this.disabled || this.softDisabled ? b.removeAttribute('href') : b.setAttribute('href', this.href);
      this.target ? b.setAttribute('target', this.target) : b.removeAttribute('target'); this.download ? b.setAttribute('download', this.download) : b.removeAttribute('download');
    } else { b.disabled = this.disabled; }
    b.setAttribute('aria-disabled', String(this.disabled || this.softDisabled));
    if (this.toggle) b.setAttribute('aria-pressed', String(this.selected)); else b.removeAttribute('aria-pressed');
    if (this._ariaDirty) { copyAria(this, b); this._ariaDirty = false; }
  }
  get form() { return this._internals ? this._internals.form : null; }
  get labels() { return this._internals ? this._internals.labels : []; }
  focus(o) { this._btn && this._btn.focus(o); }
  blur() { this._btn && this._btn.blur(); }
  click() { this._btn ? this._btn.click() : super.click(); }
  attributeChangedCallback(n, o, v) { if (n.startsWith('aria-')) { this._ariaDirty = true; this._schedule(); return; } super.attributeChangedCallback(n, o, v); }
  static get observedAttributes() { return [...super.observedAttributes, ...MdButtonBase.ariaAttrs]; }
}

class MdElevatedButton extends MdButtonBase { static styles = btnVars('elevated-button', { bg: 'var(--md-sys-color-surface-container-low)', fg: 'var(--md-sys-color-primary)', ic: 'var(--md-sys-color-primary)', sbg: 'var(--md-sys-color-primary)', sfg: 'var(--md-sys-color-on-primary)', dbg: 'color-mix(in srgb,var(--md-sys-color-on-surface) 12%,transparent)', el: 1, elh: 2 }); }

class MdFilledButton extends MdButtonBase { static styles = btnVars('filled-button', { bg: 'var(--md-sys-color-primary)', fg: 'var(--md-sys-color-on-primary)', ubg: 'var(--md-sys-color-surface-container)', ufg: 'var(--md-sys-color-on-surface)', sbg: 'var(--md-sys-color-primary)', sfg: 'var(--md-sys-color-on-primary)', dbg: 'color-mix(in srgb,var(--md-sys-color-on-surface) 12%,transparent)', elh: 1 }); }

class MdFilledTonalButton extends MdButtonBase { static styles = btnVars('filled-tonal-button', { bg: 'var(--md-sys-color-secondary-container)', fg: 'var(--md-sys-color-on-secondary-container)', sbg: 'var(--md-sys-color-secondary)', sfg: 'var(--md-sys-color-on-secondary)', dbg: 'color-mix(in srgb,var(--md-sys-color-on-surface) 12%,transparent)', elh: 1 }); }

class MdOutlinedButton extends MdButtonBase { static styles = btnVars('outlined-button', { bg: 'transparent', fg: 'var(--md-sys-color-primary)', ic: 'var(--md-sys-color-primary)', sbg: 'var(--md-sys-color-inverse-surface)', sfg: 'var(--md-sys-color-inverse-on-surface)', bw: '1px', bd: 'var(--md-sys-color-outline)' }); }

class MdTextButton extends MdButtonBase { static styles = btnVars('text-button', { bg: 'transparent', fg: 'var(--md-sys-color-primary)', ic: 'var(--md-sys-color-primary)', sbg: 'var(--md-sys-color-primary-container)', sfg: 'var(--md-sys-color-on-primary-container)', px: '12px' }) + css`:host([has-icon]:not([trailing-icon])) .btn{padding-inline-start:12px}:host([has-icon][trailing-icon]) .btn{padding-inline-end:12px}`; }

MdTextButton.styles = MdTextButton.styles + css`
:host{--_rp:var(--md-text-button-pressed-container-shape,20px)}
:host(:not([toggle])) .btn.hold{background:var(--md-text-button-pressed-container-color,var(--md-sys-color-primary-container))}`;

defineElement('md-elevated-button', MdElevatedButton);

 defineElement('md-filled-button', MdFilledButton);

defineElement('md-filled-tonal-button', MdFilledTonalButton);

 defineElement('md-outlined-button', MdOutlinedButton);

 defineElement('md-text-button', MdTextButton);

export { MdButtonBase, MdElevatedButton, MdFilledButton, MdFilledTonalButton, MdOutlinedButton, MdTextButton };

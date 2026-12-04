/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-fab> <md-branded-fab>

import { MdButtonBase } from '../button/md-button.js';
import { css, defineElement } from '../../core/mate-element.js';
import { DIS12 } from '../../core/utils.js';

/* ---- FAB ---- */
class MdFabBase extends MdButtonBase {
  static props = { variant: { type: String, reflect: true, default: 'surface' }, size: { type: String, reflect: true, default: 'medium' }, label: { type: String, reflect: true }, lowered: { type: Boolean, reflect: true } };
  static styles = css`
:host{display:inline-flex;vertical-align:top;--md-ripple-pressed-opacity:0;--_h:56px;--_r:16px;--_rs:12px;--_rp:28px;--_ic-size:24px;
--_bg:var(--md-fab-container-color,var(--md-sys-color-surface-container-high));--_fg:var(--md-fab-icon-color,var(--md-sys-color-primary));--_sh:var(--mate-shadow-floating)}
:host([variant=primary]){--_bg:var(--md-fab-primary-container-color,var(--md-sys-color-floating));--_fg:var(--md-fab-primary-icon-color,var(--md-sys-color-on-floating))}
:host([variant=secondary]){--_bg:var(--md-fab-secondary-container-color,var(--md-sys-color-secondary-container));--_fg:var(--md-sys-color-on-secondary-container)}
:host([variant=tertiary]){--_bg:var(--md-fab-tertiary-container-color,var(--md-sys-color-tertiary-container));--_fg:var(--md-sys-color-on-tertiary-container)}
:host([size=small]){--_h:40px;--_r:12px;--_rs:8px;--_rp:20px}:host([size=large]){--_h:96px;--_r:28px;--_rs:20px;--_rp:48px;--_ic-size:36px}
:host([size=medium-large]),:host([size="80"]){--_h:80px;--_r:24px;--_rs:16px;--_rp:40px;--_ic-size:28px}
:host([lowered]){--_sh:var(--mate-shadow-back)}
.btn{height:var(--_h);min-width:var(--_h);width:auto;padding:0;gap:0;background:var(--_bg);color:var(--_fg);border-radius:var(--_r);box-shadow:var(--_sh);font-weight:600;letter-spacing:0}
.btn.hold{border-radius:var(--_rs)}
:host([shape=round]) .btn{border-radius:calc(var(--_h)/2)}:host([shape=round]) .btn.hold{border-radius:var(--_rs)}
:host([shape=square]) .btn{border-radius:var(--_r)}:host([shape=square]) .btn.hold{border-radius:var(--_rs)}
:host([variant=tertiary]) .btn{transition:border-radius .35s var(--mate-spring-fast),background-color .25s,color .25s,transform .35s var(--mate-spring-fast)}
:host([variant=tertiary]) .btn.hold{border-radius:var(--_rs);transform:rotate(90deg)}
:host([label]:not([label=""])) .btn{padding:0 20px}:host([label]:not([label=""])[size=small]) .btn{padding:0 16px}:host([label]:not([label=""])[size=medium-large]) .btn,:host([label]:not([label=""])[size="80"]) .btn{padding:0 26px}:host([label]:not([label=""])[size=large]) .btn{padding:0 32px}
.icon{display:inline-flex;--md-icon-size:var(--_ic-size)}
::slotted([slot=icon]){font-size:var(--_ic-size);--md-icon-size:var(--_ic-size);width:var(--_ic-size);height:var(--_ic-size)}
.label{max-width:0;opacity:0;margin:0;transition:max-width .38s var(--mate-spring-fast),opacity .2s,margin .3s}
:host([label]:not([label=""])) .label{max-width:260px;opacity:1;margin-inline-start:10px}
md-elevation{display:none}
:host([disabled]) .btn{box-shadow:none;background:${DIS12}}
`;
  _mount() { super._mount(); this._lbl = this._btn.querySelector('.label'); }
  contentHTML() { return '<span class="icon"><slot name="icon"></slot><slot name="icon-fallback"></slot></span><span class="label"></span>'; }
  update() { super.update(); this._lbl.textContent = this.label || ''; this.hasIcon = true; if (this.label) this._btn.setAttribute('aria-label', this.getAttribute('aria-label') || this.label); }
  get hasIcon() { return true; } set hasIcon(v) { }
}

class MdFab extends MdFabBase { }

class MdBrandedFab extends MdFabBase { static props = { size: { type: String, reflect: true, default: 'medium' } }; }

defineElement('md-fab', MdFab);

 defineElement('md-branded-fab', MdBrandedFab);

export { MdBrandedFab, MdFab, MdFabBase };

/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-assist-chip> <md-suggestion-chip> <md-filter-chip> <md-input-chip> <md-chip-set>

import '../elevation/md-elevation.js';
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { CLOSE_SVG } from '../../core/utils.js';

const CHECK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>';

const CHIP_CSS = css`
:host{display:inline-flex;vertical-align:top;outline:none;-webkit-tap-highlight-color:transparent;
--_r:var(--md-chip-container-shape,calc(var(--_h)/2));--_rs:var(--md-chip-selected-container-shape,8px);--_rp:var(--md-chip-pressed-container-shape,var(--_rs));--_h:var(--md-chip-container-height,32px);
--_bg:var(--md-chip-container-color,transparent);--_fg:var(--md-chip-label-text-color,var(--md-sys-color-on-surface-variant));--_ic:var(--md-chip-icon-color,var(--md-sys-color-primary));
--_bd:var(--md-chip-outline-color,var(--md-sys-color-outline-variant));--_bw:var(--md-chip-outline-width,1px);--_el:0;--_elh:1;
--md-ripple-hover-color:var(--_fg);--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--_fg)}
:host([shape=square]){--_r:var(--md-chip-container-shape,12px)}
:host([disabled]),:host([soft-disabled]){pointer-events:none}
:host([elevated]){--_bg:var(--md-chip-elevated-container-color,var(--md-sys-color-surface-container-low));--_bw:0px;--_el:1;--_elh:2}
.chip{position:relative;display:inline-flex;align-items:center;box-sizing:border-box;height:var(--_h);border-radius:var(--_r);background:var(--_bg);color:var(--_fg);
font:500 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif);letter-spacing:.01em;
transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .25s,color .25s,box-shadow .25s}
.chip.hold{border-radius:var(--_rp)}
:host([selected]) .chip:not(.hold){border-radius:var(--_rs)}
.outline{position:absolute;inset:0;border-radius:inherit;border:var(--_bw) solid var(--_bd);pointer-events:none;transition:border-color .25s}
md-elevation{--md-elevation-level:var(--_el);transition-duration:.25s}
@media(hover:hover) and (pointer:fine){.chip:hover md-elevation{--md-elevation-level:var(--_elh)}}
.chip.hold md-elevation{--md-elevation-level:var(--_el)}
.action{position:relative;display:inline-flex;align-items:center;height:100%;box-sizing:border-box;border:0;margin:0;padding:0 12px;background:none;color:inherit;font:inherit;letter-spacing:inherit;
text-decoration:none;cursor:pointer;outline:none;border-radius:inherit;white-space:nowrap;-webkit-appearance:none;appearance:none;user-select:none;-webkit-user-select:none;flex:1;min-width:0}
.icon,.sel-icon{display:none;align-items:center;justify-content:center;flex:none;overflow:hidden;color:var(--_ic);width:var(--md-chip-icon-size,18px);height:var(--md-chip-icon-size,18px);margin-inline-end:8px}
:host([has-icon]) .icon{display:inline-flex}
.icon ::slotted(*),.sel-icon ::slotted(*),.sel-icon svg{width:var(--md-chip-icon-size,18px);height:var(--md-chip-icon-size,18px);font-size:var(--md-chip-icon-size,18px);--md-icon-size:var(--md-chip-icon-size,18px);fill:currentColor}
.label{overflow:hidden;text-overflow:ellipsis}
.remove{position:relative;display:none;align-items:center;justify-content:center;align-self:center;width:24px;height:24px;margin-inline:-4px 8px;padding:0;border:0;border-radius:50%;background:none;color:inherit;cursor:pointer;outline:none;flex:none}
.remove svg{width:18px;height:18px;fill:currentColor}
:host([removable]) .remove,:host([has-remove]) .remove{display:inline-flex}
.remove:hover{background:color-mix(in srgb,currentColor 10%,transparent)}
:host([has-remove]) .action,:host([removable]) .action{padding-inline-end:8px}
:host([disabled]) .chip,:host([soft-disabled]) .chip{color:color-mix(in srgb,var(--md-sys-color-on-surface) 38%,transparent);background:var(--_dbg,transparent)}
:host([disabled]) .outline,:host([soft-disabled]) .outline{border-color:color-mix(in srgb,var(--md-sys-color-on-surface) 12%,transparent)}
:host([disabled][elevated]) .chip{background:color-mix(in srgb,var(--md-sys-color-on-surface) 12%,transparent)}
:host([disabled]) md-elevation,:host([soft-disabled]) md-elevation{--md-elevation-level:0}
:host([disabled]) .icon{opacity:.38}
@media(forced-colors:active){.chip{border:1px solid ButtonText}}`;

class MdChip extends MateElement {
  static delegatesFocus = true;
  static ariaAttrs = ['aria-label', 'aria-describedby', 'aria-labelledby', 'aria-expanded', 'aria-haspopup', 'aria-controls'];
  static props = {
    disabled: { type: Boolean, reflect: true }, softDisabled: { type: Boolean, attribute: 'soft-disabled', reflect: true },
    alwaysFocusable: { type: Boolean, attribute: 'always-focusable', reflect: true }, label: { type: String, reflect: true },
    elevated: { type: Boolean, reflect: true }, href: { type: String, reflect: true }, target: { type: String, reflect: true }, download: { type: String },
    hasIcon: { type: Boolean, attribute: 'has-icon', reflect: true }, shape: { type: String, reflect: true }
  };
  static styles = CHIP_CSS;
  static get observedAttributes() { return [...super.observedAttributes, ...MdChip.ariaAttrs]; }
  attributeChangedCallback(n, o, v) { if (n.startsWith('aria-')) { this._ariaDirty = true; this._schedule(); return; } super.attributeChangedCallback(n, o, v); }
  get _hasRemove() { return false; }
  get _removeOnly() { return false; }
  get _interactive() { return true; }
  actionHTML() { return ''; }
  _mount() {
    const link = !!this.href && this._interactive && !this._removeOnly, tag = link ? 'a' : this._removeOnly ? 'span' : 'button';
    this._isLink = link; this._tag = tag;
    this.shadowRoot.querySelectorAll('.chip').forEach(n => n.remove());
    const w = document.createElement('div');
    w.innerHTML = `<div class="chip" part="container"><md-focus-ring part="focus-ring"></md-focus-ring><md-elevation part="elevation"></md-elevation><span class="outline"></span>` +
      `<${tag} class="action primary" part="action"${tag === 'button' ? ' type="button"' : ''}><md-ripple part="ripple"></md-ripple>` +
      `<span class="icon"><slot name="icon"></slot></span>${this.actionHTML()}<span class="label" part="label"><slot name="label"></slot><span class="txt"></span><slot></slot></span></${tag}>` +
      `<button class="remove" part="remove-button" type="button" tabindex="-1" aria-label="Remove"><slot name="remove-button">${CLOSE_SVG}</slot></button></div>`;
    this._chip = w.firstElementChild; this.shadowRoot.appendChild(this._chip);
    this._primary = this._chip.querySelector('.primary'); this._remove = this._chip.querySelector('.remove'); this._txt = this._chip.querySelector('.txt');
    this.bindHold(this._chip);
    const slot = this._chip.querySelector('slot[name=icon]');
    slot.addEventListener('slotchange', () => { this.hasIcon = slot.assignedNodes().length > 0; }); this.hasIcon = slot.assignedNodes().length > 0;
    this._remove.addEventListener('click', e => { e.stopPropagation(); this._fireRemove(); });
    this._ariaDirty = true;
  }
  build() {
    this._mount();
    this.addEventListener('click', e => this._click(e), true);
    this.addEventListener('keydown', e => this._key(e));
  }
  _fireRemove() { if (this.disabled || this.softDisabled) return; const ev = this.emit('remove', { bubbles: true, composed: true, cancelable: true }); if (!ev.defaultPrevented) this.remove(); }
  _click(e) { if (this.disabled || this.softDisabled) { e.stopImmediatePropagation(); e.preventDefault(); } }
  _key(e) { }
  update() {
    if (this._isLink !== (!!this.href && this._interactive && !this._removeOnly)) this._mount();
    this._txt.textContent = this.label || '';
    const p = this._primary, dis = this.disabled || this.softDisabled;
    if (this._isLink) {
      dis ? p.removeAttribute('href') : p.setAttribute('href', this.href);
      this.target ? p.setAttribute('target', this.target) : p.removeAttribute('target'); this.download ? p.setAttribute('download', this.download) : p.removeAttribute('download');
    } else if (this._tag === 'button') p.disabled = this.disabled && !this.alwaysFocusable;
    p.setAttribute('aria-disabled', String(dis));
    if (this.disabled && this.alwaysFocusable === false && this._tag === 'button') p.tabIndex = -1; else if (this._tabbable === false) p.tabIndex = -1; else p.removeAttribute('tabindex');
    this._remove.disabled = this.disabled; this._remove.tabIndex = this._hasRemove ? 0 : -1;
    this.toggleAttribute('has-remove', this._hasRemove);
    if (this._ariaDirty) { for (const a of MdChip.ariaAttrs) { const v = this.getAttribute(a); v !== null ? p.setAttribute(a, v) : p.removeAttribute(a); } this._ariaDirty = false; }
  }
  setTabbable(b) { this._tabbable = b; this._schedule(); }
  focus(o) { (this._removeOnly ? this._remove : this._primary).focus(o); }
  blur() { this._primary && this._primary.blur(); }
}

class MdAssistChip extends MdChip { }

class MdSuggestionChip extends MdChip { }

class MdFilterChip extends MdChip {
  static props = { selected: { type: Boolean, reflect: true }, removable: { type: Boolean, reflect: true }, hasSelectedIcon: { type: Boolean, attribute: 'has-selected-icon', reflect: true } };
  static styles = css`
:host{--_selbg:var(--md-filter-chip-selected-container-color,var(--md-sys-color-secondary-container));--_selfg:var(--md-filter-chip-selected-label-text-color,var(--md-sys-color-on-primary-container))}
.sel-icon{display:inline-flex;width:0;margin-inline-end:0;opacity:0;transition:width .3s var(--mate-spring-fast),margin .3s,opacity .2s}
:host([selected]) .sel-icon{width:var(--md-chip-icon-size,18px);margin-inline-end:8px;opacity:1}
:host([selected]) .chip{background:var(--_selbg);color:var(--_selfg);--md-ripple-hover-color:var(--_selfg);--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--_selfg);--_ic:var(--_selfg)}
:host([selected]) .outline{border-color:transparent}
:host([selected][elevated]) .chip{background:var(--_selbg)}
:host([selected]:not([has-selected-icon])) .icon.hide-when-sel{display:none}
:host([disabled][selected]) .chip{background:color-mix(in srgb,var(--md-sys-color-on-surface) 12%,transparent)}`;
  actionHTML() { return `<span class="sel-icon"><slot name="selected-icon">${CHECK_SVG}</slot></span>`; }
  _mount() { super._mount(); this._primary.setAttribute('role', 'option'); }
  get _hasRemove() { return this.removable; }
  _click(e) {
    super._click(e); if (e.defaultPrevented && (this.disabled || this.softDisabled)) return;
    if (e.composedPath().includes(this._remove)) return;
    if (this._isLink) return;
    this.selected = !this.selected; this.emit('input', { bubbles: true, composed: true }); this.emit('change', { bubbles: true });
  }
  _key(e) { if (this.removable && (e.key === 'Backspace' || e.key === 'Delete')) { e.preventDefault(); this._fireRemove(); } }
  update() { super.update(); this._primary.setAttribute('aria-selected', String(this.selected)); this._primary.setAttribute('aria-checked', String(this.selected)); this._primary.setAttribute('role', 'checkbox'); }
  get isRemovable() { return this.removable; }
}

class MdInputChip extends MdChip {
  static props = { selected: { type: Boolean, reflect: true }, removeOnly: { type: Boolean, attribute: 'remove-only', reflect: true }, avatar: { type: Boolean, reflect: true } };
  static styles = css`
:host{--_selbg:var(--md-input-chip-selected-container-color,var(--md-sys-color-secondary-container));--_selfg:var(--md-input-chip-selected-label-text-color,var(--md-sys-color-on-secondary-container))}
:host([selected]) .chip{background:var(--_selbg);color:var(--_selfg);--md-ripple-hover-color:var(--_selfg);--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--_selfg)}
:host([selected]) .outline{border-color:transparent}
:host([avatar]) .chip{border-radius:var(--md-input-chip-avatar-shape,16px)}
:host([avatar]) .icon{margin-inline-start:-4px;width:24px;height:24px;border-radius:50%}
:host([avatar]) .icon ::slotted(*){width:24px;height:24px;border-radius:50%;font-size:24px;--md-icon-size:24px}
:host([has-icon]:not([avatar])) .action{padding-inline-start:8px}
:host([remove-only]) .action{cursor:default;padding-inline-end:4px}
:host([remove-only]) md-ripple{display:none}`;
  get _hasRemove() { return true; }
  get _removeOnly() { return this.removeOnly; }
  _click(e) {
    super._click(e); if (e.defaultPrevented) return;
    if (e.composedPath().includes(this._remove) || this.removeOnly || this._isLink) return;
    this.selected = !this.selected; this.emit('input', { bubbles: true, composed: true }); this.emit('change', { bubbles: true });
  }
  _key(e) { if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); this._fireRemove(); } }
  update() { super.update(); if (this._tag === 'button') this._primary.setAttribute('aria-pressed', String(this.selected)); }
}

defineElement('md-assist-chip', MdAssistChip);

 defineElement('md-suggestion-chip', MdSuggestionChip);

defineElement('md-filter-chip', MdFilterChip);

 defineElement('md-input-chip', MdInputChip);

class MdChipSet extends MateElement {
  static styles = css`:host{display:flex;flex-wrap:wrap;gap:8px;align-items:center}`;
  build() {
    this.shadowRoot.innerHTML = '<slot></slot>'; this.setAttribute('role', 'toolbar');
    this.shadowRoot.querySelector('slot').addEventListener('slotchange', () => this._roving());
    this.addEventListener('keydown', e => this._key(e)); this.addEventListener('focusin', e => this._focusin(e)); this.addEventListener('remove', () => setTimeout(() => this._roving(), 0));
  }
  get chips() { return Array.from(this.children).filter(c => c instanceof MdChip); }
  _live() { return this.chips.filter(c => !c.disabled || c.alwaysFocusable); }
  _roving(cur) {
    const live = this._live(), t = cur && live.includes(cur) ? cur : (live.find(c => c._tabbable !== false && this._last === c) || live[0]);
    this.chips.forEach(c => c.setTabbable(c === t));
  }
  _focusin(e) { const c = e.target.closest && e.target.closest('md-assist-chip,md-filter-chip,md-input-chip,md-suggestion-chip'); if (c) { this._last = c; this._roving(c); } }
  _key(e) {
    const k = e.key; if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(k)) return;
    const live = this._live(), cur = live.findIndex(c => c === e.target || c.contains(e.target)); if (cur < 0) return;
    const rtl = getComputedStyle(this).direction === 'rtl'; let n = cur;
    if (k === 'Home') n = 0; else if (k === 'End') n = live.length - 1;
    else n = (cur + ((k === 'ArrowRight') !== rtl ? 1 : -1) + live.length) % live.length;
    e.preventDefault(); live[n].setTabbable(true); live[n].focus(); this._last = live[n]; this._roving(live[n]);
  }
}

defineElement('md-chip-set', MdChipSet);

export { MdAssistChip, MdChip, MdChipSet, MdFilterChip, MdInputChip, MdSuggestionChip };

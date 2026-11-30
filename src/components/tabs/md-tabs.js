/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-primary-tab> <md-secondary-tab> <md-tabs>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement, copyAria, css, defineElement } from '../../core/mate-element.js';
import { _reduceMotion } from '../../core/utils.js';

class MdTabBase extends MateElement {
  static delegatesFocus = true;
  static ariaAttrs = ['aria-label', 'aria-controls', 'aria-describedby'];
  static props = {
    active: { type: Boolean, reflect: true }, hasIcon: { type: Boolean, attribute: 'has-icon', reflect: true },
    iconOnly: { type: Boolean, attribute: 'icon-only', reflect: true }, inlineIcon: { type: Boolean, attribute: 'inline-icon', reflect: true }, selected: { type: Boolean }
  };
  static get observedAttributes() { return [...super.observedAttributes, ...MdTabBase.ariaAttrs]; }
  static styles = css`
:host{display:inline-flex;flex:1 0 auto;min-width:0;outline:none;-webkit-tap-highlight-color:transparent;position:relative;
--_fg:var(--md-primary-tab-label-text-color,var(--md-sys-color-on-surface-variant));--_afg:var(--md-primary-tab-active-label-text-color,var(--md-sys-color-primary));
--_ind:var(--md-primary-tab-active-indicator-color,var(--md-sys-color-primary));--_indw:var(--md-primary-tab-active-indicator-width,36px);--_indr:3px 3px 0 0;--_indh:var(--md-primary-tab-active-indicator-height,3px);
--_pad:12px 16px 14px;--md-ripple-hover-color:var(--_fg);--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--_afg)}
:host([disabled]){pointer-events:none;opacity:.38}
.tab{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:100%;min-height:var(--md-primary-tab-container-height,48px);box-sizing:border-box;padding:var(--_pad);margin:0;border:0;background:none;
color:var(--_fg);font:500 13px/20px var(--md-ref-typeface-plain,Inter,sans-serif);letter-spacing:.01em;cursor:pointer;outline:none;overflow:visible;-webkit-appearance:none;appearance:none;text-align:center;white-space:nowrap;transition:color .25s}
:host([active]) .tab{color:var(--_afg)}
:host([has-icon]) .tab{min-height:var(--md-primary-tab-with-icon-and-label-text-container-height,64px)}
:host([has-icon][inline-icon]) .tab,:host([has-icon][inline-icon][icon-only]) .tab{flex-direction:row;gap:8px;min-height:48px}
:host([icon-only]) .tab{min-height:48px}
.icon{display:none;align-items:center;justify-content:center;width:24px;height:24px}
:host([has-icon]) .icon{display:inline-flex}
.icon ::slotted(*){font-size:24px;--md-icon-size:24px}
:host([active]) .icon ::slotted(*){--md-icon-fill:1;--md-icon-weight:500}
:host([icon-only]) .label{display:none}
.indicator{position:absolute;bottom:-1px;left:50%;height:var(--_indh);width:0;border-radius:var(--_indr);background:var(--_ind);transform:translateX(-50%);transition:width .35s var(--mate-ease-decel),opacity .2s;pointer-events:none}
:host([active]) .indicator{width:var(--_indw)}
.rippleBox{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none}`;
  build() {
    this.shadowRoot.innerHTML = '<button class="tab" part="button" role="tab" type="button"><span class="rippleBox"><md-ripple part="ripple"></md-ripple></span><md-focus-ring part="focus-ring" inward></md-focus-ring><span class="icon"><slot name="icon"></slot></span><span class="label"><slot></slot></span><span class="indicator" part="indicator"></span></button>';
    this._btn = this.$('.tab'); const slot = this.$('slot[name=icon]');
    const sync = () => { this.hasIcon = slot.assignedNodes().length > 0; }; slot.addEventListener('slotchange', sync); sync();
    this._ariaDirty = true;
  }
  get isTab() { return true; }
  get selected() { return this.active; } set selected(v) { this.active = !!v; }
  attributeChangedCallback(n, o, v) { if (n.startsWith('aria-')) { this._ariaDirty = true; this._schedule(); return; } super.attributeChangedCallback(n, o, v); }
  update() {
    this._btn.setAttribute('aria-selected', String(this.active)); this._btn.tabIndex = this.active ? 0 : -1;
    this._btn.disabled = !!this.hasAttribute('disabled');
    if (this._ariaDirty) { copyAria(this, this._btn); this._ariaDirty = false; }
    if (this.hasAttribute('tab-focusable')) this._btn.tabIndex = 0;
  }
  focus(o) { this._btn && this._btn.focus(o); }
  blur() { this._btn && this._btn.blur(); }
}

class MdPrimaryTab extends MdTabBase { }

class MdSecondaryTab extends MdTabBase {
  static styles = css`
:host{--_fg:var(--md-secondary-tab-label-text-color,var(--md-sys-color-on-surface-variant));--_afg:var(--md-secondary-tab-active-label-text-color,var(--md-sys-color-on-surface));
--_ind:var(--md-secondary-tab-active-indicator-color,var(--md-sys-color-primary));--_indw:100%;--_indr:0;--_indh:var(--md-secondary-tab-active-indicator-height,3px);--_pad:16px 16px;--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--_afg)}
:host .tab{flex-direction:row;gap:8px;font-size:14px;min-height:48px}
.indicator{width:0;transition:width .35s var(--mate-ease-decel)}`;
}

defineElement('md-primary-tab', MdPrimaryTab);

 defineElement('md-secondary-tab', MdSecondaryTab);

class MdTabs extends MateElement {
  static props = { activeTabIndex: { type: Number, attribute: 'active-tab-index', reflect: true, default: -1 }, autoActivate: { type: Boolean, attribute: 'auto-activate', reflect: true } };
  static styles = css`
:host{display:flex;position:relative;width:100%;box-sizing:border-box;background:var(--md-tabs-container-color,var(--md-sys-color-surface-container));border-radius:var(--md-tabs-container-shape,12px 12px 0 0);box-shadow:inset 0 -1px 0 var(--md-divider-color,var(--md-sys-color-outline-variant))}
.tabs{display:flex;flex:1;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;scroll-behavior:smooth;border-radius:inherit;align-items:stretch}
.tabs::-webkit-scrollbar{display:none}
::slotted(*){flex:1 0 auto}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="tabs" role="tablist" part="tablist"><slot></slot></div>';
    this._slot = this.$('slot'); this._scroller = this.$('.tabs'); this._idx = -1;
    this._slot.addEventListener('slotchange', () => this._init());
    this.addEventListener('click', e => this._click(e)); this.addEventListener('keydown', e => this._key(e)); this.addEventListener('focusin', e => this._focus(e));
  }
  get tabs() { return this._slot.assignedElements({ flatten: true }).filter(e => e.isTab); }
  get activeTab() { return this.tabs.find(t => t.active) || this.tabs[this.activeTabIndex] || null; }
  set activeTab(t) { const i = this.tabs.indexOf(t); if (i >= 0) this.activeTabIndex = i; }
  _init() {
    const tabs = this.tabs; if (!tabs.length) return;
    if (this.activeTabIndex < 0 || this.activeTabIndex >= tabs.length) { const a = tabs.findIndex(t => t.active); this._p.activeTabIndex = a >= 0 ? a : 0; }
    this._apply(false);
  }
  update() { if (this._slot) this._apply(true); }
  _apply(scroll) {
    const tabs = this.tabs, i = this.activeTabIndex; tabs.forEach((t, n) => { t.active = n === i; });
    if (scroll && tabs[i]) this._scrollTo(tabs[i]);
  }
  _scrollTo(tab) {
    const s = this._scroller; if (!s || s.scrollWidth <= s.clientWidth) return;
    const l = tab.offsetLeft - s.offsetLeft, r = l + tab.offsetWidth; const target = l - (s.clientWidth - tab.offsetWidth) / 2; s.scrollTo({ left: target, behavior: _reduceMotion() ? 'auto' : 'smooth' });
  }
  scrollToTab(tab) { this._scrollTo(tab || this.activeTab); }
  _activate(tab, user) {
    const i = this.tabs.indexOf(tab); if (i < 0 || i === this.activeTabIndex || tab.disabled || tab.hasAttribute('disabled')) return;
    if (user) { const ev = this.emit('change', { bubbles: true, cancelable: true }); }
    this.activeTabIndex = i;
  }
  _click(e) { const t = e.target.closest && e.target.closest('md-primary-tab,md-secondary-tab') || this.tabs.find(x => x === e.target); if (t && t.isTab) this._activate(t, true); }
  _focus(e) { if (this.autoActivate) { const t = this.tabs.find(x => x === e.target); if (t) this._activate(t, true); } }
  _key(e) {
    const tabs = this.tabs.filter(t => !t.hasAttribute('disabled')); if (!tabs.length) return;
    const cur = tabs.findIndex(t => t === e.target); if (cur < 0) return; let n = cur; const rtl = getComputedStyle(this).direction === 'rtl';
    switch (e.key) {
      case 'ArrowRight': n = (cur + (rtl ? -1 : 1) + tabs.length) % tabs.length; break;
      case 'ArrowLeft': n = (cur + (rtl ? 1 : -1) + tabs.length) % tabs.length; break;
      case 'Home': n = 0; break; case 'End': n = tabs.length - 1; break; default: return;
    }
    e.preventDefault(); tabs.forEach(t => t.setAttribute('tab-focusable', '')); tabs[n].focus();
    tabs.forEach(t => { if (t !== tabs[n]) t.removeAttribute('tab-focusable'); }); tabs[n].setAttribute('tab-focusable', '');
    if (this.autoActivate) this._activate(tabs[n], true);
  }
}

defineElement('md-tabs', MdTabs);

export { MdPrimaryTab, MdSecondaryTab, MdTabBase, MdTabs };

/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-navigation-rail-item> <md-navigation-rail>

import '../icon-button/md-icon-button.js';
import { css, defineElement } from '../../core/mate-element.js';
import { MdNavigationBar, MdNavigationTab } from '../navigation-bar/md-navigation-bar.js';

class MdNavigationRailItem extends MdNavigationTab {
  static styles = css`
:host{display:flex;flex:none;width:100%;--md-navigation-bar-active-indicator-color:var(--md-navigation-rail-active-indicator-color,var(--md-sys-color-secondary-container));--md-navigation-bar-active-icon-color:var(--md-sys-color-on-secondary-container);
--_rd:var(--mate-rail-duration,.28s);--_re:var(--mate-rail-easing,cubic-bezier(.2,0,0,1));--_pm:max(0px,calc((var(--md-navigation-rail-collapsed-width,96px) - 72px) / 2))}
/* Expand/collapse = one continuous morph. Every size below (pill width via its side margin, pill height, tab padding, label height) uses the same duration/easing as the rail width, so nothing snaps and nothing is re-parented. */
.tab{width:100%;min-width:0;padding:2px 0;gap:0;transition:padding var(--_rd) var(--_re)}
.pill{align-self:stretch;width:auto;height:32px;margin-inline:var(--_pm);padding:0;padding-inline-start:16px;justify-content:flex-start;gap:0;transition:background-color .25s ease,height var(--_rd) var(--_re),margin var(--_rd) var(--_re),transform .36s var(--mate-spring-fast)}
.pill.hold{width:auto;transform:scale(.964)}
.label{display:block;height:16px;margin-top:4px;transition:color .2s ease,font-weight .2s ease,height var(--_rd) var(--_re),margin var(--_rd) var(--_re),opacity .18s linear .12s}
.hlabel{position:absolute;inset-inline-start:52px;top:50%;max-width:calc(100% - 68px);transform:translateY(-50%);overflow:hidden;white-space:nowrap;text-overflow:clip;pointer-events:none;opacity:0;font:500 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-navigation-bar-label-text-color,var(--md-sys-color-on-surface-variant));transition:color .2s ease,opacity .09s linear}
:host([active]) .hlabel{color:var(--md-sys-color-on-surface)}
:host([hide-inactive-label]:not([active])) .hlabel{display:none}
:host([horizontal]) .tab{flex-direction:column;min-width:0;padding:0}
:host([horizontal]) .pill{width:auto;height:56px;margin-inline:0;padding:0;padding-inline-start:16px;justify-content:flex-start;gap:0;transition:background-color .25s ease,height var(--_rd) var(--_re),margin var(--_rd) var(--_re)}
:host([horizontal][active]) .pill{padding:0;padding-inline-start:16px}
:host([horizontal]) .pill.hold{width:auto;transform:scale(.97)}
:host([horizontal]) .label{height:0;margin-top:0;opacity:0;overflow:visible;transition:color .2s ease,font-weight .2s ease,height var(--_rd) var(--_re),margin var(--_rd) var(--_re),opacity .1s linear}
:host([horizontal]) .hlabel{opacity:1;transition:color .2s ease,opacity .16s linear .08s}
@media (prefers-reduced-motion:reduce){:host{--_rd:0s}}`;

  // The rail cross-fades two labels (under the icon / beside the icon) instead of re-parenting one label,
  // so the label that lives in the pill is a visual-only mirror of the real one.
  _mount() {
    super._mount();
    this._h = document.createElement('span'); this._h.className = 'hlabel'; this._h.setAttribute('aria-hidden', 'true'); this.$('.pill').appendChild(this._h);
    this.$('.label slot').addEventListener('slotchange', () => this._syncH(true));
  }
  _syncH(force) {
    const s = this.$('.label slot'), t = this.$('.label .t'), n = s.assignedNodes({ flatten: true }), sig = n.map(x => x.textContent).join('\u0001') + '\u0002' + t.textContent;
    if (!force && sig === this._hs) return; this._hs = sig;
    this._h.replaceChildren(...n.map(x => x.cloneNode(true)), t.textContent);
  }
  update() {
    // MdNavigationTab.update() moves the label into the pill and runs a FLIP animation whenever `horizontal` flips.
    // That is exactly what made the rail stutter, so hide `horizontal` from it: the rail animates with CSS transitions only.
    const P = this._p, hz = P.horizontal; P.horizontal = false;
    try { super.update(); } finally { P.horizontal = hz; }
    this._syncH();
  }
}

defineElement('md-navigation-rail-item', MdNavigationRailItem);

class MdNavigationRail extends MdNavigationBar {
  static props = { expanded: { type: Boolean, reflect: true }, noMenu: { type: Boolean, attribute: 'no-menu', reflect: true }, itemAlign: { type: String, attribute: 'item-align', reflect: true, default: 'start' } };
  static styles = css`
:host{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;box-sizing:border-box;flex:none;width:var(--md-navigation-rail-collapsed-width,96px);height:100%;min-height:0;padding:44px 0 20px;overflow:hidden;
--_rd:var(--mate-rail-duration,.28s);--_re:var(--mate-rail-easing,cubic-bezier(.2,0,0,1));--_w0:calc(var(--md-navigation-rail-collapsed-width,96px) - 40px);
background:var(--md-navigation-rail-container-color,var(--md-sys-color-surface-container));transition:width var(--_rd) var(--_re),background-color .3s ease}
:host([expanded]){width:var(--md-navigation-rail-expanded-width,240px)}
.top{display:flex;flex-direction:column;align-items:flex-start;gap:8px;flex:none;padding:0 20px}
.menu{display:flex;transform:translateX(calc((var(--_w0) - 100%) / 2));transition:transform var(--_rd) var(--_re)}.menu[hidden]{display:none}
:host(:dir(rtl)) .menu{transform:translateX(calc((100% - var(--_w0)) / 2))}
:host([expanded]) .menu{transform:none}
.mbtn svg{width:24px;height:24px;fill:currentColor;display:block;transition:opacity .18s linear}.mbtn .open{margin-inline-start:-24px;opacity:0}:host([expanded]) .mbtn .open{opacity:1}:host([expanded]) .mbtn .closed{opacity:0}
.mbtn{--md-icon-button-pressed-rotation:0deg}
.fab{display:flex;justify-content:center;min-width:var(--_w0)}.fab ::slotted(*){flex:none}
.body{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:flex-start;margin-top:40px;padding:0 8px;overflow-x:hidden;overflow-y:auto;scrollbar-width:none;transition:padding var(--_rd) var(--_re)}
:host([item-align=center]) .body{justify-content:center}:host([item-align=end]) .body{justify-content:flex-end}
:host([expanded]) .body{padding:0 20px}
.items{display:flex;flex-direction:column;align-items:stretch;gap:12px;transition:gap var(--_rd) var(--_re)}:host([expanded]) .items{gap:0}
@media (prefers-reduced-motion:reduce){:host{--_rd:0s}}`;
  build() {
    const M = '<svg class="closed" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"/></svg><svg class="open" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18h13v-2H3zm0-5h10v-2H3zm0-7v2h13V6zm18 9.59L17.42 12 21 8.41 19.59 7l-5 5z"/></svg>';
    this.shadowRoot.innerHTML = `<div class="top" part="top"><div class="menu" part="menu"><slot name="menu"><md-icon-button class="mbtn" aria-label="Menu">${M}</md-icon-button></slot></div><div class="fab" part="fab"><slot name="fab"></slot></div></div><div class="body" part="body"><div class="items" role="tablist" part="items"><slot></slot></div></div>`;
    this.$('slot:not([name])').addEventListener('slotchange', () => this._apply()); this.$('slot[name=fab]').addEventListener('slotchange', () => this._apply());
    this.addEventListener('navigation-tab-interaction', e => this._interact(e)); this.addEventListener('keydown', e => this._rkey(e));
    this.$('.mbtn').addEventListener('click', () => this.toggle());
    this.addEventListener('click', e => { if (e.composedPath().some(n => n.nodeType === 1 && n.getAttribute('slot') === 'menu' && n.parentNode === this)) this.toggle(); });
  }
  toggle() { const ev = this.emit('navigation-rail-toggle', { bubbles: true, cancelable: true, detail: { expanded: !this.expanded } }); if (!ev.defaultPrevented) this.expanded = !this.expanded; }
  show() { this.expanded = true; } collapse() { this.expanded = false; }
  _apply() {
    this.tabs.forEach((t, i) => { t.active = i === this.activeIndex; t.horizontal = this.expanded; });
    for (const f of this.querySelectorAll(':scope > [slot=fab]')) {
      if (this.expanded) { const l = f.dataset.railLabel; if (l && !f.getAttribute('label')) f.setAttribute('label', l); }
      else { const l = f.getAttribute('label'); if (l) { f.dataset.railLabel = l; f.removeAttribute('label'); } }
    }
    this.$('.menu').hidden = this.noMenu && !this.querySelector(':scope > [slot=menu]');
    this.$('slot[name=menu]').assignedElements().forEach(m => m.toggleAttribute('data-expanded', this.expanded));
  }
  _rkey(e) {
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return; const t = this.tabs.filter(x => !x.disabled), c = t.findIndex(x => x === e.target); if (c < 0) return;
    let n = c; if (e.key === 'Home') n = 0; else if (e.key === 'End') n = t.length - 1; else n = (c + (e.key === 'ArrowDown' ? 1 : -1) + t.length) % t.length;
    e.preventDefault(); t.forEach(x => x.removeAttribute('tab-focusable')); t[n].setAttribute('tab-focusable', ''); t[n].focus();
  }
}

defineElement('md-navigation-rail', MdNavigationRail);

export { MdNavigationRail, MdNavigationRailItem };

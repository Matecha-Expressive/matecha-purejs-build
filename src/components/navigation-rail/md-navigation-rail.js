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
:host{display:flex;flex:none;width:100%;--md-navigation-bar-active-indicator-color:var(--md-navigation-rail-active-indicator-color,var(--md-sys-color-secondary-container));--md-navigation-bar-active-icon-color:var(--md-sys-color-on-secondary-container)}
.tab{width:100%;min-width:0;padding:2px 0}
.pill{width:56px}
:host([horizontal]) .tab{align-items:stretch;padding:0}
:host([horizontal]) .pill{width:100%;height:56px;padding:0 16px;justify-content:flex-start;gap:12px;box-sizing:border-box}
:host([horizontal][active]) .pill{padding:0 16px}
:host([horizontal]) .pill.hold{width:100%;transform:scale(.97)}
:host([horizontal]) .label{font:500 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif);animation:mate-rail-label .35s var(--mate-ease-decel)}
@keyframes mate-rail-label{from{opacity:0;transform:translateX(-8px)}}`;
}

defineElement('md-navigation-rail-item', MdNavigationRailItem);

class MdNavigationRail extends MdNavigationBar {
  static props = { expanded: { type: Boolean, reflect: true }, noMenu: { type: Boolean, attribute: 'no-menu', reflect: true }, itemAlign: { type: String, attribute: 'item-align', reflect: true, default: 'start' } };
  static styles = css`
:host{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;box-sizing:border-box;flex:none;width:var(--md-navigation-rail-collapsed-width,96px);height:100%;min-height:0;padding:44px 0 20px;overflow:hidden;
background:var(--md-navigation-rail-container-color,var(--md-sys-color-surface-container));transition:width .42s var(--mate-ease-decel),background-color .3s ease}
:host([expanded]){width:var(--md-navigation-rail-expanded-width,240px)}
.top{display:flex;flex-direction:column;align-items:center;gap:8px;flex:none;padding:0 20px}
:host([expanded]) .top{align-items:flex-start}
.menu{display:flex}.menu[hidden]{display:none}
.mbtn svg{width:24px;height:24px;fill:currentColor;display:block}.mbtn .open{display:none}:host([expanded]) .mbtn .open{display:block}:host([expanded]) .mbtn .closed{display:none}
.mbtn{--md-icon-button-pressed-rotation:0deg}
.fab{display:flex}.fab ::slotted(*){flex:none}
.body{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:flex-start;margin-top:40px;padding:0 8px;overflow-x:hidden;overflow-y:auto;scrollbar-width:none;transition:padding .42s var(--mate-ease-decel)}
:host([item-align=center]) .body{justify-content:center}:host([item-align=end]) .body{justify-content:flex-end}
:host([expanded]) .body{padding:0 20px}
.items{display:flex;flex-direction:column;align-items:stretch;gap:12px}:host([expanded]) .items{gap:0}`;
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

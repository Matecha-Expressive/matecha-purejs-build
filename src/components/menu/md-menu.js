/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-menu> <md-menu-item> <md-sub-menu>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { ITEM_LAYOUT, _reduceMotion, _supportsPopover, _textOf } from '../../core/utils.js';
import { MdItem } from '../list/md-list.js';

class MdMenu extends MateElement {
  static props = {
    anchor: { type: String }, positioning: { type: String, default: 'popover' }, quick: { type: Boolean, reflect: true }, hasOverflow: { type: Boolean, attribute: 'has-overflow', reflect: true },
    open: { type: Boolean, reflect: true }, xOffset: { type: Number, attribute: 'x-offset', default: 0 }, yOffset: { type: Number, attribute: 'y-offset', default: 0 },
    typeaheadDelay: { type: Number, attribute: 'typeahead-delay', default: 200 }, anchorCorner: { type: String, attribute: 'anchor-corner', default: 'end-start' }, menuCorner: { type: String, attribute: 'menu-corner', default: 'start-start' },
    stayOpenOnOutsideClick: { type: Boolean, attribute: 'stay-open-on-outside-click', reflect: true }, stayOpenOnFocusout: { type: Boolean, attribute: 'stay-open-on-focusout', reflect: true },
    skipRestoreFocus: { type: Boolean, attribute: 'skip-restore-focus', reflect: true }, defaultFocus: { type: String, attribute: 'default-focus', default: 'first-item' },
    variant: { type: String, reflect: true }, matchAnchorWidth: { type: Boolean, attribute: 'match-anchor-width' }, clampWidth: { type: Boolean, attribute: 'clamp-width' }, role: { type: String, default: 'menu' }
  };
  static styles = css`
:host{display:contents}
.surface{position:fixed;left:0;top:0;margin:0;inset:auto;z-index:var(--md-menu-z-index,3000);display:none;flex-direction:column;gap:2px;box-sizing:border-box;min-width:var(--md-menu-min-width,112px);max-width:var(--md-menu-max-width,280px);max-height:min(560px,calc(100vh - 16px));
overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;outline:none;border:0;padding:8px;color:var(--md-menu-item-label-text-color,var(--md-sys-color-on-surface));
background:var(--md-menu-container-color,var(--md-sys-color-surface-container-lowest));border-radius:var(--md-menu-container-shape,20px);box-shadow:var(--md-menu-container-shadow,var(--mate-shadow-menu,0 8px 24px rgba(0,0,0,.2)));
transform-origin:var(--_o,top left);transform:scale(.82) translateY(-8px);opacity:0;transition:transform .32s var(--mate-spring-fast),opacity .2s ease;
--_ib:var(--md-menu-item-hover-color,var(--md-sys-color-surface-container-high));--_ir:12px;--_ip:10px 12px}
:host([has-overflow]) .surface{overflow:visible}
.surface.show{display:flex}.surface.open{transform:none;opacity:1}
:host([quick]) .surface{transition:none}
:host([variant=pink]) .surface{background:var(--md-menu-container-color,var(--md-sys-color-tertiary-container));color:var(--md-sys-color-on-tertiary-container);padding:8px 0;gap:0;border-radius:var(--md-menu-container-shape,20px);
--md-menu-item-label-text-color:var(--md-sys-color-on-tertiary-container);--md-menu-item-supporting-text-color:var(--md-sys-color-on-tertiary-container);--md-menu-item-icon-color:var(--md-sys-color-on-tertiary-container);
--_ib:rgba(128,128,128,.14);--_ir:0;--_ip:12px 18px}
.surface:not([popover]){}
@media(prefers-reduced-motion:reduce){.surface{transition:none}}`;
  build() {
    this.shadowRoot.innerHTML = `<div class="surface" part="menu" tabindex="-1"${_supportsPopover ? ' popover="manual"' : ''}><slot></slot></div>`;
    this._s = this.$('.surface'); this._shown = false; this._typed = ''; this._tt = 0;
    this._onKey = e => this._key(e); this._s.addEventListener('keydown', this._onKey);
    this._s.addEventListener('focusout', () => this._focusout());
    this.addEventListener('close-menu', e => { if (this._shown) this._requestClose(e.detail && e.detail.reason); });
    this._outside = e => { if (!this.open || this.stayOpenOnOutsideClick) return; const p = e.composedPath(), a = this._anchorEl(); if (p.includes(this._s) || p.includes(this) || (a && p.includes(a))) return; this._requestClose({ kind: 'click-outside' }); };
    this._reposition = () => { if (this._shown) this._place(); };
  }
  get anchorElement() { return this._anchorP || null; } set anchorElement(v) { this._anchorP = v; if (this._shown) this._place(); }
  _anchorEl() {
    if (this._anchorP) return this._anchorP;
    if (this.anchor) { const r = this.getRootNode(); return (r.getElementById && r.getElementById(this.anchor)) || document.getElementById(this.anchor); }
    return this.parentElement;
  }
  get items() {
    const out = [];
    for (const c of Array.from(this.children)) { if (c.isSubMenu) { const it = c.item; if (it) out.push(it); } else if (c.isMenuItem) out.push(c); }
    return out;
  }
  _enabled() { return this.items.filter(i => !i.disabled); }
  get surfaceElement() { return this._s; }
  show() { this.open = true; } close() { this.open = false; }
  update() {
    this._s.setAttribute('role', this.role || 'menu');
    if (this.open && !this._shown) this._doOpen(); else if (!this.open && this._shown) this._doClose();
  }
  disconnectedCallback() { if (this._shown) this._teardown(); }
  _requestClose(reason) { if (!this.open) return; this.open = false; this._lastReason = reason; this._doClose(); }
  _doOpen() {
    this._shown = true; clearTimeout(this._closeT); const s = this._s;
    this.emit('opening', { bubbles: true, composed: true });
    s.classList.add('show'); if (_supportsPopover) { try { s.showPopover(); } catch (e) { } }
    const a = this._anchorEl();
    this._place();
    document.addEventListener('pointerdown', this._outside, true); window.addEventListener('resize', this._reposition); window.addEventListener('scroll', this._reposition, true);
    void s.offsetWidth; s.classList.add('open');
    this._items().forEach(i => { i._tabbable = false; i._schedule && i._schedule(); });
    const en = this._enabled(); let t = this.initialFocusItem && !this.initialFocusItem.disabled ? this.initialFocusItem : (this.defaultFocus === 'last-item' ? en[en.length - 1] : en[0]);
    if (this.defaultFocus === 'none' && !this.initialFocusItem) t = null;
    if (this.defaultFocus === 'list-root' && !this.initialFocusItem) { s.focus({ preventScroll: true }); t = null; }
    if (t) { this._setActive(t); requestAnimationFrame(() => { t.focus({ preventScroll: true }); t.scrollIntoView && t.scrollIntoView({ block: 'nearest' }); }); } else if (this.items[0]) this._setActive(this.items[0], true);
    this._ot = setTimeout(() => this.emit('opened', { bubbles: true, composed: true }), this.quick ? 0 : 320);
  }
  _items() { return this.items; }
  _setActive(item, soft) { this.items.forEach(i => { i._tabbable = i === item; i._schedule && i._schedule(); }); }
  _doClose() {
    if (!this._shown) return; this._shown = false; clearTimeout(this._ot); const s = this._s;
    this.emit('closing', { bubbles: true, composed: true });
    s.classList.remove('open');
    const fin = () => { s.classList.remove('show'); if (_supportsPopover) { try { s.hidePopover(); } catch (e) { } } this.emit('closed', { bubbles: true, composed: true }); };
    this._teardown();
    const a = this._anchorEl(), r = this._lastReason;
    if (!this.skipRestoreFocus && a && a.focus && !(r && r.kind === 'click-outside')) { try { a.focus({ preventScroll: true }); } catch (e) { } }
    this._lastReason = null; this.initialFocusItem = null;
    if (this.quick || _reduceMotion()) fin(); else this._closeT = setTimeout(fin, 200);
  }
  _teardown() { document.removeEventListener('pointerdown', this._outside, true); window.removeEventListener('resize', this._reposition); window.removeEventListener('scroll', this._reposition, true); }
  _focusout() {
    if (this.stayOpenOnFocusout) return;
    setTimeout(() => { if (!this._shown) return; const ae = document.activeElement, a = this._anchorEl(); if (this.contains(ae) || (ae && this._s.contains(ae)) || (a && a.contains(ae)) || this.matches(':focus-within') || this._s.matches(':focus-within')) return; this._requestClose({ kind: 'focusout' }); }, 0);
  }
  _place() {
    const s = this._s, a = this._anchorEl(), vw = document.documentElement.clientWidth || innerWidth, vh = innerHeight, m = 8;
    const A = a ? a.getBoundingClientRect() : { left: vw / 2, right: vw / 2, top: vh / 2, bottom: vh / 2, width: 0, height: 0 };
    if (this.matchAnchorWidth) s.style.minWidth = `${A.width}px`; else s.style.minWidth = '';
    s.style.maxWidth = this.clampWidth ? `${A.width}px` : '';
    s.style.left = '0px'; s.style.top = '0px';
    const W = s.offsetWidth, H = s.offsetHeight, rtl = getComputedStyle(this).direction === 'rtl';
    const [ab, ai] = (this.anchorCorner || 'end-start').split('-'), [mb, mi] = (this.menuCorner || 'start-start').split('-');
    const at = (ab0, ai0) => ({ x: ((ai0 === 'start') !== rtl) ? A.left : A.right, y: ab0 === 'start' ? A.top : A.bottom });
    const calc = (ab0, mb0) => { const p = at(ab0, ai); const mx = (mi === 'start') !== rtl; return { x: (mx ? p.x : p.x - W) + this.xOffset * (rtl ? -1 : 1), y: (mb0 === 'start' ? p.y : p.y - H) + this.yOffset, px: p.x, py: p.y }; };
    let c = calc(ab, mb);
    if (c.y + H > vh - m || c.y < m) {
      const alt = calc(ab === 'start' ? 'end' : 'start', mb === 'start' ? 'end' : 'start');
      const overflow = v => Math.max(0, m - v.y) + Math.max(0, v.y + H - (vh - m));
      if (overflow(alt) < overflow(c)) c = alt;
    }
    const x = Math.max(m, Math.min(c.x, vw - W - m)), y = Math.max(m, Math.min(c.y, vh - H - m));
    s.style.left = `${Math.round(x)}px`; s.style.top = `${Math.round(y)}px`;
    s.style.setProperty('--_o', `${Math.max(0, Math.min(W, c.px - x))}px ${Math.max(0, Math.min(H, c.py - y))}px`);
  }
  _key(e) {
    if (e._mateHandled) return; const en = this._enabled(); if (!en.length && e.key !== 'Escape') return;
    const cur = en.findIndex(i => i === e.target || i.contains(e.target) || i === document.activeElement || (i.shadowRoot && i.shadowRoot.activeElement)); let n = -1;
    switch (e.key) {
      case 'ArrowDown': n = cur < 0 ? 0 : (cur + 1) % en.length; break;
      case 'ArrowUp': n = cur < 0 ? en.length - 1 : (cur - 1 + en.length) % en.length; break;
      case 'Home': n = 0; break; case 'End': n = en.length - 1; break;
      case 'Escape': e._mateHandled = true; e.preventDefault(); this._requestClose({ kind: 'keydown', key: 'Escape' }); return;
      case 'Tab': this._requestClose({ kind: 'keydown', key: 'Tab' }); return;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { e._mateHandled = true; this._typeahead(e.key, en); }
        return;
    }
    e._mateHandled = true; e.preventDefault(); this._setActive(en[n]); en[n].focus(); en[n].scrollIntoView && en[n].scrollIntoView({ block: 'nearest' });
  }
  _typeahead(ch, en) {
    clearTimeout(this._tt); this._typed += ch.toLowerCase(); this._tt = setTimeout(() => { this._typed = ''; }, this.typeaheadDelay);
    const cur = en.findIndex(i => i._tabbable), order = [...en.slice(cur + 1), ...en.slice(0, cur + 1)];
    const hit = order.find(i => _textOf(i).toLowerCase().startsWith(this._typed)); if (hit) { this._setActive(hit); hit.focus(); }
  }
}

defineElement('md-menu', MdMenu);

class MdMenuItem extends MateElement {
  static delegatesFocus = true;
  static props = { disabled: { type: Boolean, reflect: true }, type: { type: String, reflect: true, default: 'menuitem' }, href: { type: String, reflect: true }, target: { type: String, reflect: true }, keepOpen: { type: Boolean, attribute: 'keep-open', reflect: true }, selected: { type: Boolean, reflect: true }, typeaheadText: { type: String, attribute: 'typeahead-text' } };
  static styles = css`
:host{display:flex;position:relative;outline:none;-webkit-tap-highlight-color:transparent;flex:none;min-width:0;--md-ripple-hover-color:var(--md-sys-color-on-surface);--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--md-sys-color-on-surface)}
:host([disabled]){pointer-events:none;opacity:.38}
.item{position:relative;display:flex;width:100%;box-sizing:border-box;padding:var(--md-menu-item-padding,var(--_ip,10px 12px));border:0;margin:0;background:transparent;color:inherit;border-radius:var(--md-menu-item-container-shape,var(--_ir,12px));text-decoration:none;text-align:start;
font:500 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif);cursor:pointer;outline:none;overflow:hidden;transition:background-color .2s ease,color .2s ease}
:host([data-active]) .item{background:var(--_ib,var(--md-sys-color-surface-container-high))}
@media(hover:hover) and (pointer:fine){.item:hover{background:var(--_ib,var(--md-sys-color-surface-container-high))}}
:host([selected]) .item{background:var(--md-menu-item-selected-container-color,var(--md-sys-color-tertiary-container));color:var(--md-menu-item-selected-label-text-color,var(--md-sys-color-on-tertiary-container))}
.item .row{min-height:var(--md-menu-item-container-height,24px);gap:10px}
.item .headline{font:inherit;color:inherit}.item .support{color:var(--md-menu-item-supporting-text-color,var(--md-sys-color-on-surface-variant));font-size:12px;line-height:16px}
:host([selected]) .item .support{color:inherit}
.item .start,.item .end{color:var(--md-menu-item-icon-color,var(--md-sys-color-on-surface-variant))}
:host([selected]) .item .start,:host([selected]) .item .end{color:inherit}
.item .trail-support{color:inherit;opacity:.8}
md-ripple{border-radius:inherit}
:host([data-sub]) .item .end::after{content:'chevron_right';font-family:var(--md-icon-font);font-size:16px;margin-inline-start:auto}` + ITEM_LAYOUT;
  build() { this._tabbable = false; this._mount(); this.addEventListener('click', e => this._click(e)); this.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { if (e._mateHandled) return; e.preventDefault(); this._item.click(); } }); }
  get isMenuItem() { return true; }
  _mount() {
    const tag = this.type === 'link' ? 'a' : 'div'; this._tag = tag; this.shadowRoot.querySelectorAll('.item').forEach(n => n.remove());
    const w = document.createElement('div');
    w.innerHTML = `<${tag} class="item" part="item"><md-ripple part="ripple"></md-ripple><md-focus-ring part="focus-ring" inward></md-focus-ring><div class="row"><div class="start"><slot name="start"></slot></div><div class="body"><div class="overline"><slot name="overline"></slot></div><div class="headline"><slot name="headline"></slot><slot></slot></div><div class="support"><slot name="supporting-text"></slot></div></div><div class="trail-support"><slot name="trailing-supporting-text"></slot></div><div class="end"><slot name="end"></slot></div></div></${tag}>`;
    this._item = w.firstElementChild; this.shadowRoot.appendChild(this._item); MdItem.prototype._slots.call(this);
  }
  _click(e) {
    if (this.disabled) { e.stopImmediatePropagation(); e.preventDefault(); return; }
    if (this.hasAttribute('data-sub') || this.keepOpen) return;
    this.dispatchEvent(new CustomEvent('close-menu', { bubbles: true, composed: true, detail: { initiator: this, reason: { kind: 'click-selection' }, itemPath: [this] } }));
  }
  update() {
    if (this._tag !== (this.type === 'link' ? 'a' : 'div')) this._mount();
    const it = this._item, role = this.type === 'option' ? 'option' : this.type === 'link' ? 'menuitem' : 'menuitem'; it.setAttribute('role', role); this.setAttribute('role', 'presentation');
    if (this._tag === 'a') { this.disabled ? it.removeAttribute('href') : it.setAttribute('href', this.href || ''); this.target ? it.setAttribute('target', this.target) : it.removeAttribute('target'); }
    if (this.type === 'option') it.setAttribute('aria-selected', String(this.selected)); else it.removeAttribute('aria-selected');
    it.setAttribute('aria-disabled', String(this.disabled)); it.tabIndex = this._tabbable ? 0 : -1;
  }
  focus(o) { this._item && this._item.focus(o); }
}

defineElement('md-menu-item', MdMenuItem);

class MdSubMenu extends MateElement {
  static props = { anchorCorner: { type: String, attribute: 'anchor-corner', default: 'start-end' }, menuCorner: { type: String, attribute: 'menu-corner', default: 'start-start' }, hoverOpenDelay: { type: Number, attribute: 'hover-open-delay', default: 400 }, hoverCloseDelay: { type: Number, attribute: 'hover-close-delay', default: 400 } };
  static styles = css`:host{display:block;position:relative;flex:none}::slotted([slot=item]){display:flex;width:100%}`;
  build() {
    this.shadowRoot.innerHTML = '<slot name="item"></slot><slot name="menu"></slot>';
    this.addEventListener('pointerenter', () => { clearTimeout(this._ct); if (!this.menu || this.menu.open) return; this._ot = setTimeout(() => this.show(false), this.hoverOpenDelay); });
    this.addEventListener('pointerleave', () => { clearTimeout(this._ot); if (this.menu && this.menu.open) this._ct = setTimeout(() => this.close(true), this.hoverCloseDelay); });
    this.addEventListener('click', e => { const it = this.item; if (it && e.composedPath().includes(it) && this.menu && !this.menu.open) this.show(true); });
    this.addEventListener('keydown', e => {
      const rtl = getComputedStyle(this).direction === 'rtl', fwd = rtl ? 'ArrowLeft' : 'ArrowRight', back = rtl ? 'ArrowRight' : 'ArrowLeft', it = this.item, m = this.menu; if (!m) return;
      const inItem = e.composedPath().includes(it), inMenu = e.composedPath().includes(m) && !inItem;
      if (inItem && e.key === fwd && !e._mateHandled) { e._mateHandled = true; e.preventDefault(); this.show(true); }
      else if (inMenu && e.key === back && !e._mateHandled) { e._mateHandled = true; e.preventDefault(); this.close(true); }
      else if (inMenu && e.key === 'Escape' && !e._mateHandled) { e._mateHandled = true; e.stopPropagation(); this.close(true); }
    });
    this.shadowRoot.querySelector('slot[name=item]').addEventListener('slotchange', () => this._wire());
    this.shadowRoot.querySelector('slot[name=menu]').addEventListener('slotchange', () => this._wire());
  }
  get isSubMenu() { return true; }
  get item() { return this.shadowRoot.querySelector('slot[name=item]').assignedElements()[0] || null; }
  get menu() { return this.shadowRoot.querySelector('slot[name=menu]').assignedElements()[0] || null; }
  _wire() {
    const it = this.item, m = this.menu; if (it) it.setAttribute('data-sub', ''); if (!m || !it) return;
    m.anchorElement = it; m.anchorCorner = this.anchorCorner; m.menuCorner = this.menuCorner; m.xOffset = 6; m.skipRestoreFocus = true; m.defaultFocus = 'none'; m.setAttribute('role', 'menu'); it.setAttribute('aria-haspopup', 'menu');
    if (!m._subBound) { m._subBound = true; m.addEventListener('closed', () => it.removeAttribute('data-active')); }
  }
  update() { this._wire(); }
  show(focusFirst) { const m = this.menu, it = this.item; if (!m) return; m.defaultFocus = focusFirst ? 'first-item' : 'none'; it && it.setAttribute('data-active', ''); m.open = true; }
  close(focusItem) { const m = this.menu, it = this.item; if (!m) return; m.open = false; it && it.removeAttribute('data-active'); if (focusItem && it) { it.focus(); this.parentElement && this.parentElement._setActive && this.parentElement._setActive(it); } }
}

defineElement('md-sub-menu', MdSubMenu);

export { MdMenu, MdMenuItem, MdSubMenu };

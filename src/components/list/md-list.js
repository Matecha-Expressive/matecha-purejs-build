/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-item> <md-list-item> <md-list>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { ITEM_LAYOUT, SWIPE_CSS, _SwipeCtl, _swipeActions } from '../../core/utils.js';

class MdItem extends MateElement {
  static styles = css`:host{display:flex;position:relative;flex:1;text-align:start;box-sizing:border-box}` + ITEM_LAYOUT + `.container{display:flex;width:100%;padding:var(--md-item-padding,12px 16px)}`;
  build() {
    this.shadowRoot.innerHTML = '<slot name="container"></slot><div class="container"><div class="row"><div class="start"><slot name="start"></slot></div><div class="body"><div class="overline"><slot name="overline"></slot></div><div class="headline"><slot name="headline"></slot><slot></slot></div><div class="support"><slot name="supporting-text"></slot></div></div><div class="trail-support"><slot name="trailing-supporting-text"></slot></div><div class="end"><slot name="end"></slot></div></div></div>';
    this._slots();
  }
  _slots() {
    for (const [cls, name] of [['start', 'start'], ['end', 'end'], ['overline', 'overline'], ['support', 'supporting-text'], ['trail-support', 'trailing-supporting-text']]) {
      const s = this.$(`slot[name="${name}"]`), box = this.$('.' + cls); const f = () => box.classList.toggle('has', s.assignedNodes().length > 0); s.addEventListener('slotchange', f); f();
    }
  }
}

defineElement('md-item', MdItem);

const _pxVar = (el, name, v) => { v = v == null ? '' : String(v).trim(); v ? el.style.setProperty(name, /^-?\d+(\.\d+)?$/.test(v) ? v + 'px' : v) : el.style.removeProperty(name); };

const _hVar = (el, v) => { _pxVar(el, '--md-list-item-min-height', v); (v == null || String(v).trim() === '') ? el.style.removeProperty('--md-list-item-row-min') : el.style.setProperty('--md-list-item-row-min', '0px'); };

class MdListItem extends MateElement {
  static delegatesFocus = true;
  static props = { type: { type: String, reflect: true, default: 'text' }, href: { type: String, reflect: true }, target: { type: String, reflect: true }, disabled: { type: Boolean, reflect: true }, swipeOpen: { type: Boolean, attribute: 'swipe-open', reflect: true }, tapToggle: { type: Boolean, attribute: 'tap-toggle' }, itemHeight: { type: String, attribute: 'height' }, paddingBlock: { type: String, attribute: 'padding-block' } };
  static styles = css`
:host{display:flex;position:relative;outline:none;-webkit-tap-highlight-color:transparent;--_r:var(--md-list-item-container-shape,22px);--_rp:14px;--_pos:var(--_r);
--_bg:var(--md-list-item-container-color,var(--md-sys-color-surface-container-lowest));--md-ripple-hover-color:var(--md-sys-color-on-surface);--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--md-sys-color-on-surface)}
:host([data-pos=top]){--_r:22px 22px 4px 4px;--_rp:14px 14px 8px 8px}:host([data-pos=mid]){--_r:4px;--_rp:10px}:host([data-pos=bot]){--_r:4px 4px 22px 22px;--_rp:8px 8px 14px 14px}:host([data-pos=single]){--_r:22px;--_rp:14px}
:host([data-flat]){--_r:0;--_rp:0;--_bg:var(--md-list-item-container-color,transparent)}
:host([disabled]){pointer-events:none;opacity:.38}
.item{position:relative;display:flex;width:100%;box-sizing:border-box;min-height:var(--md-list-item-min-height,0);padding:var(--md-list-item-padding,var(--md-list-item-padding-block,14px) 16px);border:0;margin:0;background:var(--_bg);color:inherit;border-radius:var(--_r);text-decoration:none;text-align:start;font:inherit;outline:none;overflow:hidden;-webkit-appearance:none;appearance:none;
transition:border-radius .35s var(--mate-spring-fast),background-color .25s}
.item.hold{border-radius:var(--_rp)}
:host([type=text]) .item{cursor:default}:host(:not([type=text])) .item{cursor:pointer}
:host(:not([type=text])) .item.hold,:host(:not([type=text])) .item:active{background:var(--md-list-item-pressed-container-color,var(--md-sys-color-surface-container))}
md-ripple{border-radius:inherit}
.sw{display:flex;width:100%;border-radius:var(--_r)}:host([has-swipe]) .sw{overflow:hidden}:host([has-swipe]) .sw:has(> .swx.hold){border-radius:var(--_rp)}
.item{flex:1;transition:border-radius .35s var(--mate-spring-fast),background-color .25s,transform .38s var(--mate-spring-spatial)}` + ITEM_LAYOUT + SWIPE_CSS;
  build() {
    this.shadowRoot.innerHTML = '';
    this._mount();
  }
  _mount() {
    const type = this.type, tag = type === 'link' ? 'a' : type === 'button' ? 'button' : 'div'; this._tag = tag;
    this.shadowRoot.querySelectorAll('.sw').forEach(n => n.remove());
    const w = document.createElement('div');
    w.innerHTML = `<div class="sw" part="swipe"><div class="swa" part="swipe-actions"><slot name="swipe-actions"></slot></div><${tag} class="item swx" part="item"${tag === 'button' ? ' type="button"' : ''}><md-ripple part="ripple"></md-ripple><md-focus-ring part="focus-ring" inward></md-focus-ring><div class="row"><div class="start"><slot name="start"></slot></div><div class="body"><div class="overline"><slot name="overline"></slot></div><div class="headline"><slot name="headline"></slot><slot></slot></div><div class="support"><slot name="supporting-text"></slot></div></div><div class="trail-support"><slot name="trailing-supporting-text"></slot></div><div class="end"><slot name="end"></slot></div></div></${tag}></div>`;
    this._sw = w.firstElementChild; this._item = this._sw.querySelector('.item'); this.shadowRoot.appendChild(this._sw); this._slots();
    if (type !== 'text') this.bindHold(this._item);
    this._initSwipe();
  }
  _slots() { MdItem.prototype._slots.call(this); }
  _initSwipe() {
    const s = this.$('slot[name=swipe-actions]');
    this._swipe = new _SwipeCtl(this, { main: this._item, actions: this.$('.swa'), can: () => this.hasAttribute('has-swipe'), tap: () => this.tapToggle, onChange: o => { this.swipeOpen = o; this.emit(o ? 'swipe-open' : 'swipe-close', { bubbles: true }); } });
    const f = () => this.toggleAttribute('has-swipe', s.assignedNodes().length > 0); s.addEventListener('slotchange', () => { f(); this._schedule(); }); f();
  }
  get isListItem() { return true; }
  update() {
    _hVar(this, this.itemHeight); _pxVar(this, '--md-list-item-padding-block', this.paddingBlock);
    const want = this.type === 'link' ? 'a' : this.type === 'button' ? 'button' : 'div'; if (want !== this._tag) this._mount();
    const it = this._item;
    if (this._tag === 'a') { this.disabled ? it.removeAttribute('href') : it.setAttribute('href', this.href); this.target ? it.setAttribute('target', this.target) : it.removeAttribute('target'); }
    if (this._tag === 'button') it.disabled = this.disabled;
    it.setAttribute('role', this.type === 'text' ? 'listitem' : 'listitem'); this.setAttribute('role', 'listitem');
    if (this._swipe) { this._swipe.apply(this.swipeOpen); _swipeActions(this.$('slot[name=swipe-actions]'), this.swipeOpen); }
    it.tabIndex = this.type === 'text' ? -1 : (this._tabbable === false ? -1 : 0);
    this.type === 'text' ? it.removeAttribute('aria-disabled') : it.setAttribute('aria-disabled', String(this.disabled));
  }
  focus(o) { this._item && this._item.focus(o); }
}

defineElement('md-list-item', MdListItem);

class MdList extends MateElement {
  static props = { flat: { type: Boolean, reflect: true }, itemHeight: { type: String, attribute: 'item-height' }, itemPaddingBlock: { type: String, attribute: 'item-padding-block' }, itemGap: { type: String, attribute: 'item-gap' } };
  static styles = css`
:host{display:flex;flex-direction:column;gap:var(--md-list-gap,2px);background:var(--md-list-container-color,transparent);padding:var(--md-list-padding,0);margin:0;position:relative}
:host([flat]){gap:0;padding:8px 0;background:var(--md-list-container-color,var(--md-sys-color-surface))}`;
  build() {
    this.shadowRoot.innerHTML = '<slot></slot>'; this.setAttribute('role', 'list');
    this.shadowRoot.querySelector('slot').addEventListener('slotchange', () => this._pos());
    this.addEventListener('keydown', e => this._key(e));
  }
  update() { _hVar(this, this.itemHeight); _pxVar(this, '--md-list-item-padding-block', this.itemPaddingBlock); _pxVar(this, '--md-list-gap', this.itemGap); this._pos(); }
  get items() { return Array.from(this.children).filter(c => c.isListItem || c.tagName === 'MD-ITEM' || c.hasAttribute('md-list-item')); }
  _pos() {
    const items = this.items.filter(i => i.isListItem), n = items.length;
    items.forEach((it, i) => { it.toggleAttribute('data-flat', this.flat); if (this.flat) it.removeAttribute('data-pos'); else it.setAttribute('data-pos', n === 1 ? 'single' : i === 0 ? 'top' : i === n - 1 ? 'bot' : 'mid'); });
    const act = items.filter(i => i.type !== 'text' && !i.disabled); items.forEach(i => { i._tabbable = act[0] === i; i._schedule(); });
  }
  _act() { return this.items.filter(i => i.isListItem && i.type !== 'text' && !i.disabled); }
  _move(d) {
    const a = this._act(); if (!a.length) return null; let c = a.findIndex(i => i._tabbable); const cur = a.findIndex(i => i === document.activeElement || i.matches(':focus-within') || i.shadowRoot.activeElement); if (cur >= 0) c = cur;
    const n = a[(Math.max(c, 0) + d + a.length) % a.length]; a.forEach(i => { i._tabbable = i === n; i._schedule(); }); n.focus(); return n;
  }
  activateNextItem() { return this._move(1); }
  activatePreviousItem() { return this._move(-1); }
  _key(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); this.activateNextItem(); } else if (e.key === 'ArrowUp') { e.preventDefault(); this.activatePreviousItem(); }
    else if (e.key === 'Home') { e.preventDefault(); const a = this._act(); if (a[0]) { a.forEach(i => { i._tabbable = i === a[0]; i._schedule(); }); a[0].focus(); } }
    else if (e.key === 'End') { e.preventDefault(); const a = this._act(), l = a[a.length - 1]; if (l) { a.forEach(i => { i._tabbable = i === l; i._schedule(); }); l.focus(); } }
  }
}

defineElement('md-list', MdList);

export { MdItem, MdList, MdListItem };

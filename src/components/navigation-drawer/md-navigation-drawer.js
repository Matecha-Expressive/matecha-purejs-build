/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-navigation-drawer-item> <md-navigation-drawer-header> <md-navigation-drawer-divider> <md-navigation-drawer>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';

/* ---- Navigation drawer (HTML .x-drawer / .x-di / .x-dh / .x-div) ---- */
class MdNavigationDrawerItem extends MateElement {
  static delegatesFocus = true;
  static props = { active: { type: Boolean, reflect: true }, disabled: { type: Boolean, reflect: true }, href: { type: String, reflect: true }, label: { type: String }, hasIcon: { type: Boolean, attribute: 'has-icon', reflect: true } };
  static styles = css`
:host{display:block;outline:none;--md-ripple-hover-color:var(--md-sys-color-on-surface);--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--md-sys-color-on-surface)}:host([disabled]){pointer-events:none;opacity:.38}
.item{position:relative;display:flex;align-items:center;gap:12px;box-sizing:border-box;width:100%;height:56px;padding:0 16px;border:0;margin:0;overflow:hidden;cursor:pointer;outline:none;background:transparent;color:var(--md-navigation-drawer-item-label-text-color,var(--md-sys-color-on-surface-variant));
border-radius:28px;font:500 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif);text-decoration:none;text-align:start;transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .25s,color .25s;-webkit-appearance:none;appearance:none}
.item.hold{border-radius:14px}
:host([active]) .item{background:var(--md-navigation-drawer-item-active-container-color,var(--md-sys-color-secondary-container));color:var(--md-navigation-drawer-item-active-label-text-color,var(--md-sys-color-on-primary-container));font-weight:700}
.icon{display:none;--md-icon-size:24px}:host([has-icon]) .icon{display:inline-flex}.icon ::slotted(*){font-size:24px}:host([active]) .icon ::slotted(*){--md-icon-fill:1;--md-icon-weight:500}
.label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.badge{margin-inline-start:auto;font-weight:700}`;
  build() { this._mount(); }
  _mount() {
    const tag = this.href ? 'a' : 'button'; this._tag = tag; this.shadowRoot.querySelectorAll('.item').forEach(n => n.remove());
    const w = document.createElement('div'); w.innerHTML = `<${tag} class="item" part="item"${tag === 'button' ? ' type="button"' : ''}><md-ripple></md-ripple><md-focus-ring inward></md-focus-ring><span class="icon"><slot name="icon"></slot></span><span class="label"><slot></slot><span class="t"></span></span><span class="badge"><slot name="badge"></slot></span></${tag}>`;
    this._b = w.firstElementChild; this.shadowRoot.appendChild(this._b); this.bindHold(this._b); const s = this.$('slot[name=icon]'); const f = () => { this.hasIcon = s.assignedNodes().length > 0; }; s.addEventListener('slotchange', f); f();
  }
  get isDrawerItem() { return true; }
  update() { if (this._tag !== (this.href ? 'a' : 'button')) this._mount(); this.$('.t').textContent = this.label || ''; this._tag === 'a' ? this._b.setAttribute('href', this.href) : (this._b.disabled = this.disabled); this._b.setAttribute('aria-current', this.active ? 'page' : 'false'); }
  focus(o) { this._b && this._b.focus(o); }
}

class MdNavigationDrawerHeader extends MateElement { static styles = css`:host{display:block;padding:16px 16px 8px;font:500 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-sys-color-on-surface-variant)}`; build() { this.shadowRoot.innerHTML = '<slot></slot>'; this.setAttribute('role', 'heading'); } }

class MdNavigationDrawerDivider extends MateElement { static styles = css`:host{display:block;height:1px;margin:8px 16px;background:var(--md-sys-color-outline-variant)}`; build() { this.setAttribute('role', 'separator'); } }

defineElement('md-navigation-drawer-item', MdNavigationDrawerItem);

 defineElement('md-navigation-drawer-header', MdNavigationDrawerHeader);

 defineElement('md-navigation-drawer-divider', MdNavigationDrawerDivider);

class MdNavigationDrawer extends MateElement {
  static props = { open: { type: Boolean, reflect: true }, standard: { type: Boolean, reflect: true }, keepOpen: { type: Boolean, attribute: 'keep-open', reflect: true }, pivot: { type: String } };
  static styles = css`
:host{display:contents}
.root{position:fixed;inset:0;z-index:var(--md-navigation-drawer-z-index,2000);pointer-events:none}
.scrim{position:absolute;inset:0;background:var(--md-navigation-drawer-scrim-color,color-mix(in srgb,var(--md-sys-color-scrim,#000) 52%,transparent));opacity:0;transition:opacity .3s}
.panel{position:absolute;inset-block:0;inset-inline-start:0;width:min(var(--md-navigation-drawer-width,320px),85%);box-sizing:border-box;overflow:auto;padding:24px 12px;background:var(--md-navigation-drawer-container-color,var(--md-sys-color-surface-container));
border-radius:0 28px 28px 0;transform:translateX(-102%);transition:transform .42s var(--mate-ease-decel);outline:none}
:host(:dir(rtl)) .panel{border-radius:28px 0 0 28px;transform:translateX(102%)}
:host([open]) .root{pointer-events:auto}:host([open]) .scrim{opacity:1}:host([open]) .panel{transform:none}
:host([standard]){display:block;width:0;overflow:hidden;transition:width .42s var(--mate-ease-decel)}:host([standard][open]){width:min(var(--md-navigation-drawer-width,320px),85%)}
:host([standard]) .root{position:relative;inset:auto;height:100%;pointer-events:auto}:host([standard]) .scrim{display:none}
:host([standard]) .panel{position:relative;width:100%;height:100%;transform:none;border-radius:0 28px 28px 0}
@media(prefers-reduced-motion:reduce){.panel,.scrim{transition:none}}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="root"><div class="scrim" part="scrim"></div><nav class="panel" part="panel" tabindex="-1"><slot></slot></nav></div>';
    this._panel = this.$('.panel'); this.$('.scrim').addEventListener('click', () => { this.open = false; });
    this.addEventListener('keydown', e => { if (e.key === 'Escape' && this.open && !this.standard) { this.open = false; } });
    this.addEventListener('click', e => { const it = e.composedPath().find(n => n.isDrawerItem); if (it && !it.disabled) { this.items.forEach(x => { x.active = x === it; }); this.emit('change', { bubbles: true, detail: { item: it } }); if (!this.standard && !this.keepOpen) this.open = false; } });
  }
  get items() { return Array.from(this.querySelectorAll('md-navigation-drawer-item')); }
  show() { this.open = true; } close() { this.open = false; } toggle() { this.open = !this.open; }
  update() { this.standard ? this._panel.removeAttribute('aria-modal') : this._panel.setAttribute('aria-modal', String(this.open)); this._panel.setAttribute('aria-hidden', String(!this.open)); if (this._was !== this.open) { if (this._was !== undefined) { this.emit('navigation-drawer-changed', { bubbles: true, composed: true, detail: { opened: this.open } }); if (this.open && !this.standard) this._panel.focus({ preventScroll: true }); } this._was = this.open; } }
}

defineElement('md-navigation-drawer', MdNavigationDrawer);

export { MdNavigationDrawer, MdNavigationDrawerDivider, MdNavigationDrawerHeader, MdNavigationDrawerItem };

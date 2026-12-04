/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-fab-menu-item> <md-fab-menu>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';

/* ---- FAB menu (HTML .mate-fab-menu-container) ---- */
class MdFabMenuItem extends MateElement {
  static delegatesFocus = true;
  static props = { disabled: { type: Boolean, reflect: true }, label: { type: String }, href: { type: String, reflect: true }, hasIcon: { type: Boolean, attribute: 'has-icon', reflect: true } };
  static styles = css`
:host{display:inline-flex;outline:none;--md-ripple-hover-color:var(--md-sys-color-on-floating,var(--md-sys-color-on-primary-container));--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--md-sys-color-on-floating,var(--md-sys-color-on-primary-container));
opacity:1;transform:none;visibility:visible;transition:opacity .22s ease,transform .38s var(--mate-spring-fast),visibility 0s;transition-delay:var(--_d,0s)}
:host([disabled]){pointer-events:none;opacity:.38}
:host([data-collapsed]){opacity:0;transform:scale(.5) translateY(16px);pointer-events:none;visibility:hidden;transition:opacity .22s ease,transform .38s var(--mate-spring-fast),visibility 0s linear .4s;transition-delay:0s,0s,.4s}
.pill{position:relative;display:inline-flex;align-items:center;gap:8px;height:56px;padding:0 24px;border:0;margin:0;overflow:hidden;border-radius:28px;cursor:pointer;outline:none;
background:var(--md-fab-menu-item-container-color,var(--md-sys-color-floating,var(--md-sys-color-primary-container)));color:var(--md-fab-menu-item-label-text-color,var(--md-sys-color-on-floating,var(--md-sys-color-on-primary-container)));font:500 16px/24px var(--md-ref-typeface-plain,Inter,sans-serif);text-decoration:none;white-space:nowrap;
transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .25s}
.pill.hold{border-radius:16px}
.icon{display:none;--md-icon-size:24px}:host([has-icon]) .icon{display:inline-flex}.icon ::slotted(*){font-size:24px;width:24px;height:24px}`;
  build() { this._mount(); }
  _mount() {
    const tag = this.href ? 'a' : 'button'; this._tag = tag; this.shadowRoot.querySelectorAll('.pill').forEach(n => n.remove());
    const w = document.createElement('div'); w.innerHTML = `<${tag} class="pill" part="button"${tag === 'button' ? ' type="button"' : ''}><md-ripple></md-ripple><md-focus-ring></md-focus-ring><span class="icon"><slot name="icon"></slot></span><span class="label"><slot></slot><span class="t"></span></span></${tag}>`;
    this._b = w.firstElementChild; this.shadowRoot.appendChild(this._b); this.bindHold(this._b); const s = this.$('slot[name=icon]'); const f = () => { this.hasIcon = s.assignedNodes().length > 0; }; s.addEventListener('slotchange', f); f();
  }
  update() { if (this._tag !== (this.href ? 'a' : 'button')) this._mount(); this.$('.t').textContent = this.label || ''; this._tag === 'a' ? this._b.setAttribute('href', this.href) : (this._b.disabled = this.disabled); }
  focus(o) { this._b && this._b.focus(o); }
}

defineElement('md-fab-menu-item', MdFabMenuItem);

class MdFabMenu extends MateElement {
  static props = { open: { type: Boolean, reflect: true }, label: { type: String } };
  static styles = css`
:host{position:relative;display:inline-flex;vertical-align:top}
.items{position:absolute;bottom:calc(100% + 8px);inset-inline-end:0;display:flex;flex-direction:column;align-items:flex-end;gap:4px;pointer-events:none}
:host([open]) .items ::slotted(*){pointer-events:auto}
.trigger{position:relative;display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;border:0;margin:0;padding:0;overflow:hidden;cursor:pointer;outline:none;border-radius:28px;
background:var(--md-fab-menu-container-color,var(--md-sys-color-primary));color:var(--md-fab-menu-icon-color,var(--md-sys-color-on-primary));-webkit-appearance:none;appearance:none;
transition:border-radius .32s cubic-bezier(.2,0,0,1),width .38s var(--mate-spring-fast),height .38s var(--mate-spring-fast),background-color .25s,color .25s;--md-ripple-hover-color:currentColor;--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:currentColor}
:host(:not([open])) .trigger{width:56px;height:56px;border-radius:16px;background:var(--md-fab-menu-collapsed-container-color,var(--md-sys-color-floating,var(--md-sys-color-primary-container)));color:var(--md-sys-color-on-floating,var(--md-sys-color-on-primary-container));box-shadow:var(--mate-shadow-floating)}
.trigger.hold{border-radius:16px}:host(:not([open])) .trigger.hold{border-radius:12px}
.glyph{display:inline-flex;transition:transform .35s var(--mate-spring-fast)}.glyph svg{width:24px;height:24px;fill:currentColor}:host([open]) .glyph{transform:rotate(45deg)}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="items" part="items" role="menu"><slot></slot></div><button class="trigger" part="trigger" type="button" aria-haspopup="menu" aria-expanded="false"><md-ripple></md-ripple><md-focus-ring></md-focus-ring><span class="glyph"><slot name="icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"/></svg></slot></span></button>';
    this._t = this.$('.trigger'); this.bindHold(this._t); this._t.addEventListener('click', () => this.toggle());
    this.$('slot:not([name])').addEventListener('slotchange', () => this._stagger());
    this.addEventListener('click', e => { if (this.open && this.items.some(i => i === e.target || i.contains(e.target))) { this.open = false; } });
    this.addEventListener('keydown', e => { if (e.key === 'Escape' && this.open) { this.open = false; this._t.focus(); } });
    document.addEventListener('pointerdown', this._out = e => { if (this.open && !e.composedPath().includes(this)) this.open = false; }, true);
    requestAnimationFrame(() => this._stagger());
  }
  disconnectedCallback() { document.removeEventListener('pointerdown', this._out, true); }
  get items() { return Array.from(this.children).filter(c => c instanceof MdFabMenuItem); }
  show() { this.open = true; } close() { this.open = false; } toggle() { this.open = !this.open; }
  _stagger() { const it = this.items, n = it.length; it.forEach((x, i) => { x.style.setProperty('--_d', `${((n - 1 - i) * .04 + .02).toFixed(2)}s`); x.toggleAttribute('data-collapsed', !this.open); }); }
  update() { this._t.setAttribute('aria-expanded', String(this.open)); this._t.setAttribute('aria-label', this.label || (this.open ? 'Close menu' : 'Open menu')); this._stagger(); this.emit(this.open ? 'open' : 'close', { bubbles: false }); }
}

defineElement('md-fab-menu', MdFabMenu);

export { MdFabMenu, MdFabMenuItem };

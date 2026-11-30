/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-toolbar-fab> <md-fab-toolbar>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';

class MdToolbarFab extends MateElement {
  static delegatesFocus = true;
  static props = { disabled: { type: Boolean, reflect: true }, vertical: { type: Boolean, reflect: true }, label: { type: String } };
  static styles = css`
:host{display:inline-flex;flex:none;outline:none;-webkit-tap-highlight-color:transparent;--_w:80px;--_hh:56px;--md-ripple-hover-color:var(--md-sys-color-on-primary);--md-ripple-pressed-color:var(--md-sys-color-on-primary);--md-ripple-pressed-opacity:0}
:host([vertical]){--_w:56px;--_hh:80px}:host([disabled]){pointer-events:none;opacity:.38}
.b{position:relative;display:inline-flex;align-items:center;justify-content:center;width:var(--_w);height:var(--_hh);border:0;margin:0;padding:0;overflow:hidden;cursor:pointer;outline:none;-webkit-touch-callout:none;touch-action:manipulation;
border-radius:calc(min(var(--_w),var(--_hh))/2);background:var(--md-toolbar-fab-container-color,var(--md-sys-color-primary));color:var(--md-toolbar-fab-icon-color,var(--md-sys-color-on-primary));transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .25s}
.b.hold{border-radius:calc(min(var(--_w),var(--_hh))*.25)}::slotted(*){--md-icon-size:24px;font-size:24px}`;
  build() { this.shadowRoot.innerHTML = '<button class="b" part="button" type="button"><md-ripple></md-ripple><md-focus-ring></md-focus-ring><slot></slot></button>'; this._b = this.$('.b'); this.bindHold(this._b); }
  update() { this._b.disabled = this.disabled; const l = this.label || this.getAttribute('aria-label'); l ? this._b.setAttribute('aria-label', l) : this._b.removeAttribute('aria-label'); }
  focus(o) { this._b && this._b.focus(o); }
}

defineElement('md-toolbar-fab', MdToolbarFab);

class MdFabToolbar extends MateElement {
  static props = { expanded: { type: Boolean, reflect: true }, horizontal: { type: Boolean, reflect: true }, variant: { type: String, reflect: true, default: 'vibrant' }, autoClose: { type: Boolean, attribute: 'auto-close', reflect: true } };
  static styles = css`
:host{position:relative;display:inline-flex;vertical-align:top;--_r:32px}
.tb{position:absolute;display:flex;align-items:center;justify-content:space-around;gap:8px;box-sizing:border-box;padding:12px 6px;bottom:calc(100% + 8px);inset-inline-end:0;flex-direction:column;
background:var(--md-fab-toolbar-container-color,var(--md-sys-color-primary-container));color:var(--md-fab-toolbar-icon-color,var(--md-sys-color-on-primary-container));border-radius:var(--_r);
clip-path:inset(100% 0 0 0 round var(--_r));opacity:0;visibility:hidden;pointer-events:none;transform-origin:50% 100%;
transition:clip-path .46s var(--mate-spring-spatial),opacity .2s ease,visibility 0s linear .46s}
:host([horizontal]) .tb{bottom:0;inset-inline-end:calc(100% + 8px);flex-direction:row;padding:6px 12px;clip-path:inset(0 0 0 100% round var(--_r));transform-origin:100% 50%}
:host([variant=tonal]) .tb{background:var(--md-fab-toolbar-container-color,var(--md-sys-color-surface-container-high));color:var(--md-sys-color-on-surface-variant)}
:host([variant=filled]) .tb{background:var(--md-fab-toolbar-container-color,var(--md-sys-color-primary));color:var(--md-sys-color-on-primary)}
:host([expanded]) .tb{clip-path:inset(0 0 0 0 round var(--_r));opacity:1;visibility:visible;pointer-events:auto;transition:clip-path .46s var(--mate-spring-spatial),opacity .2s ease,visibility 0s}
.tb ::slotted(*){opacity:0;transform:scale(.6);transition:transform .38s var(--mate-spring-fast),opacity .22s ease;transition-delay:var(--_d,0s);color:inherit;--md-icon-button-icon-color:currentColor;--md-icon-button-hover-icon-color:currentColor;--md-icon-button-pressed-icon-color:currentColor;--md-ripple-hover-color:currentColor;--md-ripple-pressed-color:currentColor;--md-icon-button-pressed-rotation:0deg;--md-icon-button-pressed-container-color:rgba(128,128,128,.18)}
:host([expanded]) .tb ::slotted(*){opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.tb,.tb ::slotted(*){transition:none}}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="tb" part="toolbar" role="toolbar"><slot></slot></div><slot name="fab"></slot>';
    this.$('slot:not([name])').addEventListener('slotchange', () => this._stagger());
    this.addEventListener('click', e => {
      const p = e.composedPath(); if (p.some(n => n.nodeType === 1 && n.getAttribute && n.getAttribute('slot') === 'fab' && n.parentNode === this)) { this.toggle(); return; }
      if (this.autoClose && this.expanded && p.some(n => n.nodeType === 1 && n.parentNode === this && !n.getAttribute('slot'))) this.expanded = false;
    });
    this.addEventListener('keydown', e => { if (e.key === 'Escape' && this.expanded) { this.expanded = false; const f = this.querySelector('[slot=fab]'); f && f.focus && f.focus(); } });
    document.addEventListener('pointerdown', this._out = e => { if (this.expanded && !e.composedPath().includes(this)) this.expanded = false; }, true);
  }
  disconnectedCallback() { document.removeEventListener('pointerdown', this._out, true); }
  toggle() { const ev = this.emit('toggle', { bubbles: true, cancelable: true, detail: { expanded: !this.expanded } }); if (!ev.defaultPrevented) this.expanded = !this.expanded; }
  show() { this.expanded = true; } close() { this.expanded = false; }
  _stagger() { const it = Array.from(this.children).filter(c => !c.getAttribute('slot')), n = it.length; it.forEach((x, i) => x.style.setProperty('--_d', this.expanded ? `${(.05 + i * .035).toFixed(3)}s` : '0s')); const tb = this.$('.tb'); tb.style.setProperty('--_r', this.horizontal ? '32px' : '36px'); void n; }
  update() { this._stagger(); const f = this.querySelector('[slot=fab]'); if (f) f.setAttribute('aria-expanded', String(this.expanded)); this.emit('expanded-change', { bubbles: false, detail: { expanded: this.expanded } }); }
}

defineElement('md-fab-toolbar', MdFabToolbar);

export { MdFabToolbar, MdToolbarFab };

/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-card>

import '../elevation/md-elevation.js';
import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { SWIPE_CSS, _SwipeCtl, _swipeActions } from '../../core/utils.js';

/* ---- Card (HTML .mate-card / .mate-post-card, no shadows) ---- */
class MdCard extends MateElement {
  static props = { variant: { type: String, reflect: true, default: 'filled' }, interactive: { type: Boolean, reflect: true }, disabled: { type: Boolean, reflect: true }, href: { type: String, reflect: true }, swipeOpen: { type: Boolean, attribute: 'swipe-open', reflect: true }, tapToggle: { type: Boolean, attribute: 'tap-toggle' } };
  static styles = css`
:host{display:block;position:relative;--_r:var(--md-card-container-shape,22px);--_rp:14px;--_bg:var(--md-card-container-color,var(--md-sys-color-surface-container-lowest));--md-ripple-hover-color:var(--md-sys-color-on-surface);--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--md-sys-color-on-surface);outline:none}
:host([variant=elevated]){--_bg:var(--md-card-container-color,var(--md-sys-color-surface-container-low))}
:host([variant=tonal]){--_bg:var(--md-card-container-color,var(--md-sys-color-surface-container))}
:host([variant=outlined]){--_bg:var(--md-card-container-color,var(--md-sys-color-surface))}
:host([disabled]){pointer-events:none;opacity:.38}
.card{position:relative;display:flex;flex-direction:column;gap:12px;box-sizing:border-box;height:100%;padding:var(--md-card-padding,16px);background:var(--_bg);color:var(--md-sys-color-on-surface);border-radius:var(--_r);overflow:hidden;
transition:border-radius .35s var(--mate-spring-fast),background-color .25s ease,box-shadow .25s,transform .38s var(--mate-spring-spatial)}
.sw{height:100%;border-radius:var(--_r)}:host([has-swipe]) .sw{overflow:hidden}:host([has-swipe]) .sw:has(> .swx.hold){border-radius:var(--_rp)}
:host([interactive]) .card{cursor:pointer}.card.hold{border-radius:var(--_rp)}
:host([interactive]) .card.hold{background:var(--md-card-pressed-container-color,var(--md-sys-color-surface-container))}
.outline{position:absolute;inset:0;border-radius:inherit;border:1px solid var(--md-sys-color-outline-variant);pointer-events:none;display:none}:host([variant=outlined]) .outline{display:block}
md-elevation{--md-elevation-level:0}:host([variant=elevated]) md-elevation{--md-elevation-level:1}@media(hover:hover) and (pointer:fine){:host([variant=elevated][interactive]) .card:hover md-elevation{--md-elevation-level:2}}
:host([variant=elevated][interactive]) .card.hold md-elevation{--md-elevation-level:1}
.body{display:flex;flex-direction:column;gap:12px;min-width:0;position:relative}
::slotted([slot=media]){display:block;width:100%;border-radius:18px;overflow:hidden;object-fit:cover}
.actions{display:none;gap:8px;justify-content:flex-end;position:relative}.actions.has{display:flex}
md-ripple,md-focus-ring{display:none}:host([interactive]) md-ripple,:host([interactive]) md-focus-ring{display:flex}
:host([interactive]) md-focus-ring:not([visible]){display:none}` + SWIPE_CSS;
  build() {
    this.shadowRoot.innerHTML = '<div class="sw" part="swipe"><div class="swa" part="swipe-actions"><slot name="swipe-actions"></slot></div><div class="card swx" part="container"><md-elevation></md-elevation><span class="outline"></span><md-ripple part="ripple"></md-ripple><md-focus-ring part="focus-ring"></md-focus-ring><slot name="media"></slot><div class="body"><slot name="header"></slot><slot></slot></div><div class="actions"><slot name="actions"></slot></div></div></div>';
    this._c = this.$('.card'); this.bindHold(this._c);
    const ss = this.$('slot[name=swipe-actions]'); this._swipe = new _SwipeCtl(this, { main: this._c, actions: this.$('.swa'), can: () => this.hasAttribute('has-swipe'), tap: () => this.tapToggle, onChange: o => { this.swipeOpen = o; this.emit(o ? 'swipe-open' : 'swipe-close', { bubbles: true }); } });
    const fs = () => this.toggleAttribute('has-swipe', ss.assignedNodes().length > 0); ss.addEventListener('slotchange', () => { fs(); this._schedule(); }); fs(); const s = this.$('slot[name=actions]'), a = this.$('.actions'); const f = () => a.classList.toggle('has', s.assignedNodes().length > 0); s.addEventListener('slotchange', f); f();
    this.addEventListener('keydown', e => { if (this.interactive && (e.key === 'Enter' || e.key === ' ') && e.target === this) { e.preventDefault(); this.click(); } });
    this.addEventListener('click', () => { if (this.interactive && this.href && !this.disabled) location.href = this.href; });
  }
  update() { this._swipe.apply(this.swipeOpen); _swipeActions(this.$('slot[name=swipe-actions]'), this.swipeOpen);
    if (this.interactive) { this.setAttribute('role', this.href ? 'link' : 'button'); this.tabIndex = this.disabled ? -1 : 0; } else { this.removeAttribute('tabindex'); this.removeAttribute('role'); } }
}

defineElement('md-card', MdCard);

export { MdCard };

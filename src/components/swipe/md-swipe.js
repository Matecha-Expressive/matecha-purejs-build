/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-swipe-action> <md-swipe-item>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { SWIPE_CSS, _SwipeCtl, _swipeActions } from '../../core/utils.js';

/* ---- Swipe item (HTML .mate-swipe-row + 3 vertical capsule actions) ---- */
class MdSwipeAction extends MateElement {
  static delegatesFocus = true;
  static props = { variant: { type: String, reflect: true, default: 'tonal' }, disabled: { type: Boolean, reflect: true }, label: { type: String } };
  static styles = css`
:host{display:inline-flex;--_bg:var(--md-swipe-action-container-color,var(--md-sys-color-primary-container));--_fg:var(--md-swipe-action-icon-color,var(--md-sys-color-on-primary-container));outline:none;-webkit-tap-highlight-color:transparent}
:host([variant=primary]){--_bg:var(--md-swipe-action-container-color,var(--md-sys-color-primary));--_fg:var(--md-swipe-action-icon-color,var(--md-sys-color-on-primary))}
:host([variant=tertiary]){--_bg:var(--md-swipe-action-container-color,var(--md-sys-color-tertiary-container));--_fg:var(--md-swipe-action-icon-color,var(--md-sys-color-on-tertiary-container))}
:host([variant=error]){--_bg:var(--md-swipe-action-container-color,var(--md-sys-color-error-container));--_fg:var(--md-swipe-action-icon-color,var(--md-sys-color-on-error-container))}
:host([disabled]){pointer-events:none;opacity:.38}
.cap{position:relative;display:inline-flex;align-items:center;justify-content:center;width:50px;height:76px;border:0;padding:0;margin:0;border-radius:25px;overflow:hidden;cursor:pointer;outline:none;background:var(--_bg);color:var(--_fg);
-webkit-touch-callout:none;touch-action:manipulation;--md-ripple-hover-color:var(--_fg);--md-ripple-pressed-color:var(--_fg);--md-ripple-pressed-opacity:0;transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .25s,transform .3s var(--mate-spring-fast)}
.cap.hold{border-radius:12px}::slotted(*){--md-icon-size:24px;font-size:24px}`;
  build() { this.shadowRoot.innerHTML = '<button class="cap" part="button" type="button"><md-ripple></md-ripple><md-focus-ring></md-focus-ring><slot></slot></button>'; this._b = this.$('.cap'); this.bindHold(this._b); }
  update() { this._b.disabled = this.disabled; this.label ? this._b.setAttribute('aria-label', this.label) : this._b.removeAttribute('aria-label'); }
  focus(o) { this._b.focus(o); }
}

class MdSwipeItem extends MateElement {
  static props = { open: { type: Boolean, reflect: true }, noTapToggle: { type: Boolean, attribute: 'no-tap-toggle', reflect: true } };
  static styles = css`
:host{display:block;position:relative}
.sw{display:flex;overflow:hidden;border-radius:var(--md-swipe-item-container-shape,20px);transition:border-radius .35s var(--mate-spring-fast)}.sw:has(.main.hold){border-radius:14px}
.main{flex:1;min-width:0;box-sizing:border-box;display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:inherit;background:var(--md-swipe-item-container-color,var(--md-sys-color-surface-container-lowest));color:var(--md-sys-color-on-surface);
cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;transition:transform .38s var(--mate-spring-spatial),background-color .25s ease}` + SWIPE_CSS;
  build() {
    this.shadowRoot.innerHTML = '<div class="sw" part="row"><div class="swa" part="actions"><slot name="actions"></slot></div><div class="main swx" part="main"><slot></slot></div></div>';
    this._sw = this.$('.sw'); this.bindHold(this.$('.main'));
    this._swipe = new _SwipeCtl(this, { main: this.$('.main'), actions: this.$('.swa'), tap: () => !this.noTapToggle, onChange: o => { this.open = o; this.emit(o ? 'swipe-open' : 'swipe-close', { bubbles: true }); } });
    this.$('slot[name=actions]').addEventListener('slotchange', () => this._schedule());
    this.addEventListener('keydown', e => { if (e.key === 'Escape' && this.open) this.open = false; });
  }
  get actions() { return this.$('slot[name=actions]').assignedElements(); }
  update() { this._swipe.apply(this.open); _swipeActions(this.$('slot[name=actions]'), this.open); }
}

defineElement('md-swipe-action', MdSwipeAction);

 defineElement('md-swipe-item', MdSwipeItem);

export { MdSwipeAction, MdSwipeItem };

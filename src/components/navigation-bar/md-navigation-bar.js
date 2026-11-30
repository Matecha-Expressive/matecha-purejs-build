/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-navigation-tab> <md-navigation-bar>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';

/* ---- Navigation bar (HTML .mate-navbar / .mate-nav-item / .mate-nav-pill) ---- */
class MdNavigationTab extends MateElement {
  static delegatesFocus = true;
  static props = { active: { type: Boolean, reflect: true }, disabled: { type: Boolean, reflect: true }, hideInactiveLabel: { type: Boolean, attribute: 'hide-inactive-label', reflect: true }, label: { type: String }, badgeValue: { type: String, attribute: 'badge-value' }, showBadge: { type: Boolean, attribute: 'show-badge', reflect: true }, href: { type: String, reflect: true }, horizontal: { type: Boolean, reflect: true }, hasActiveIcon: { type: Boolean, attribute: 'has-active-icon', reflect: true } };
  static styles = css`
:host{display:inline-flex;flex:1;min-width:0;justify-content:center;outline:none;-webkit-tap-highlight-color:transparent;--md-ripple-hover-color:var(--md-sys-color-on-surface);--md-ripple-pressed-opacity:0;--md-ripple-pressed-color:var(--md-sys-color-on-surface)}
:host([disabled]){pointer-events:none;opacity:.38}
.tab{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:68px;padding:2px 6px;border:0;margin:0;background:none;cursor:pointer;outline:none;color:var(--md-sys-color-on-surface-variant);text-decoration:none;font:inherit;-webkit-appearance:none;appearance:none}
.pill{position:relative;display:flex;align-items:center;justify-content:center;gap:6px;height:32px;width:64px;border-radius:999px;background:transparent;
transition:background-color .25s ease,width .36s var(--mate-spring-fast),padding .36s var(--mate-spring-fast)}
.pill.hold{width:54px}
:host([active]) .pill{background:var(--md-navigation-bar-active-indicator-color,var(--md-sys-color-primary-container));color:var(--md-navigation-bar-active-icon-color,var(--md-sys-color-on-primary-container))}
.ico{display:inline-flex;align-items:center;justify-content:center;position:relative;--md-icon-size:24px}
.ico ::slotted(*){font-size:24px}
:host([active]) .ico ::slotted(*){--md-icon-fill:1;--md-icon-weight:600}
slot[name=active-icon]{display:none}:host([active][has-active-icon]) slot[name=active-icon]{display:contents}:host([active][has-active-icon]) slot[name=inactive-icon]{display:none}
.label{font:500 12px/16px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-navigation-bar-label-text-color,var(--md-sys-color-on-surface-variant));transition:color .2s ease,font-weight .2s ease;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;max-width:100%}
:host([active]) .label{color:var(--md-sys-color-on-surface);font-weight:600}
:host([hide-inactive-label]:not([active])) .label{display:none}
.badge{position:absolute;top:-4px;inset-inline-start:calc(100% - 6px);min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:var(--md-sys-color-error);color:var(--md-sys-color-on-error);font:500 11px/16px var(--md-ref-typeface-plain,Inter,sans-serif);text-align:center;display:none;box-sizing:border-box}
:host([show-badge]) .badge{display:block}.badge.dot{min-width:6px;width:6px;height:6px;padding:0;top:-2px;inset-inline-start:calc(100% - 4px)}
:host([horizontal]) .tab{flex-direction:row;min-width:auto}
:host([horizontal]) .pill{width:auto;height:40px;padding:0 12px}:host([horizontal][active]) .pill{padding:0 18px}:host([horizontal]) .pill.hold{width:auto;transform:scale(.94)}
`;
  build() { this._mount(); }
  _mount() {
    const tag = this.href ? 'a' : 'button'; this._tag = tag; this.shadowRoot.querySelectorAll('.tab').forEach(n => n.remove());
    const w = document.createElement('div'); w.innerHTML = `<${tag} class="tab" part="button" role="tab"${tag === 'button' ? ' type="button"' : ''}><md-focus-ring part="focus-ring"></md-focus-ring><span class="pill"><md-ripple part="ripple"></md-ripple><span class="ico"><slot name="inactive-icon"></slot><slot name="active-icon"></slot><span class="badge"></span></span></span><span class="label"><slot></slot><span class="t"></span></span></${tag}>`;
    this._b = w.firstElementChild; this.shadowRoot.appendChild(this._b); this.bindHold(this.$('.pill'));
    const s = this.$('slot[name=active-icon]'); const f = () => { this.hasActiveIcon = s.assignedNodes().length > 0; }; s.addEventListener('slotchange', f); f();
    this._b.addEventListener('click', () => { if (!this.disabled) this.emit('navigation-tab-interaction', { bubbles: true, composed: true, detail: { state: this } }); });
  }
  get isNavigationTab() { return true; }
  update() {
    if (this._tag !== (this.href ? 'a' : 'button')) this._mount();
    this._b.setAttribute('aria-selected', String(this.active)); this._b.tabIndex = this.active ? 0 : -1; this.$('.t').textContent = this.label || '';
    const lab = this.$('.label'), pill = this.$('.pill'); if (this.horizontal) { if (lab.parentElement !== pill) pill.appendChild(lab); } else if (lab.parentElement !== this._b) this._b.appendChild(lab);
    const hz = !!this.horizontal, E = 'cubic-bezier(.34,1.56,.64,1)';
    if (this._hz !== undefined && this._hz !== hz && this._ho && this.animate && !(typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      const nx = this.offsetLeft, ny = this.offsetTop, dx = this._ho.x - nx, dy = this._ho.y - ny;
      if (dx || dy) this.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 440, easing: E });
      pill.animate([{ width: this._ho.pw + 'px', height: this._ho.ph + 'px' }, { width: pill.offsetWidth + 'px', height: pill.offsetHeight + 'px' }], { duration: 440, easing: E });
      lab.animate(hz ? [{ opacity: 0, transform: 'translateX(-12px)' }, { opacity: 1, transform: 'none' }] : [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: 80, easing: 'cubic-bezier(.05,.7,.1,1)', fill: 'backwards' });
    }
    this._hz = hz; this._ho = { x: this.offsetLeft, y: this.offsetTop, pw: pill.offsetWidth, ph: pill.offsetHeight };
    if (this._tag === 'a') this._b.setAttribute('href', this.href); else this._b.disabled = this.disabled;
    const bd = this.$('.badge'); bd.textContent = this.badgeValue || ''; bd.classList.toggle('dot', !this.badgeValue); const al = this.getAttribute('aria-label'); al ? this._b.setAttribute('aria-label', al) : this._b.removeAttribute('aria-label');
    if (this.hasAttribute('tab-focusable')) this._b.tabIndex = 0;
  }
  focus(o) { this._b && this._b.focus(o); }
}

defineElement('md-navigation-tab', MdNavigationTab);

class MdNavigationBar extends MateElement {
  static props = { activeIndex: { type: Number, attribute: 'active-index', reflect: true, default: 0 }, hideInactiveLabels: { type: Boolean, attribute: 'hide-inactive-labels', reflect: true }, horizontal: { type: Boolean, reflect: true } };
  static styles = css`
:host{display:flex;width:100%;box-sizing:border-box;flex-shrink:0;background:var(--md-navigation-bar-container-color,var(--md-sys-color-surface-container));padding:10px 8px 14px;justify-content:space-around;align-items:center;transition:background-color .3s ease}
:host([horizontal]){padding:12px 10px 16px}.bar{display:flex;flex:1;align-items:center;justify-content:space-around;gap:4px}`;
  build() { this.shadowRoot.innerHTML = '<div class="bar" role="tablist" part="bar"><slot></slot></div>'; this.$('slot').addEventListener('slotchange', () => this._apply()); this.addEventListener('navigation-tab-interaction', e => this._interact(e)); this.addEventListener('keydown', e => this._key(e)); }
  get tabs() { return Array.from(this.children).filter(c => c.isNavigationTab); }
  get activeTab() { return this.tabs[this.activeIndex] || null; } set activeTab(t) { const i = this.tabs.indexOf(t); if (i >= 0) this.activeIndex = i; }
  update() { this._apply(); }
  _apply() { this.tabs.forEach((t, i) => { t.active = i === this.activeIndex; t.hideInactiveLabel = this.hideInactiveLabels; t.horizontal = this.horizontal; }); }
  _interact(e) { const t = e.detail.state, i = this.tabs.indexOf(t); if (i < 0 || i === this.activeIndex) return; const ev = this.emit('navigation-bar-activated', { bubbles: true, cancelable: true, detail: { tab: t, activeIndex: i } }); if (!ev.defaultPrevented) { this.activeIndex = i; this.emit('change', { bubbles: true }); } }
  _key(e) { if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return; const t = this.tabs.filter(x => !x.disabled), c = t.findIndex(x => x === e.target); if (c < 0) return; const rtl = getComputedStyle(this).direction === 'rtl'; let n = c; if (e.key === 'Home') n = 0; else if (e.key === 'End') n = t.length - 1; else n = (c + ((e.key === 'ArrowRight') !== rtl ? 1 : -1) + t.length) % t.length; e.preventDefault(); t.forEach(x => x.removeAttribute('tab-focusable')); t[n].setAttribute('tab-focusable', ''); t[n].focus(); }
}

defineElement('md-navigation-bar', MdNavigationBar);

export { MdNavigationBar, MdNavigationTab };

/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-top-app-bar>

import '../icon-button/md-icon-button.js';
import '../search-bar/md-search-bar.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';

/* ---- Top app bar (HTML .mate-top-bar / .x-bar) ---- */
class MdTopAppBar extends MateElement {
  static props = { type: { type: String, reflect: true, default: 'small' }, headline: { type: String }, subtitle: { type: String }, scrolled: { type: Boolean, reflect: true }, sticky: { type: Boolean, reflect: true }, scrollTarget: { type: String, attribute: 'scroll-target' },
    circleLeading: { type: Boolean, attribute: 'circle-leading', reflect: true }, back: { type: Boolean, reflect: true }, backLabel: { type: String, attribute: 'back-label', default: 'Back' }, centered: { type: Boolean, reflect: true },
    searchPlaceholder: { type: String, attribute: 'search-placeholder', default: 'Search' } };
  static styles = css`
:host{display:block;box-sizing:border-box;width:100%;background:var(--md-top-app-bar-container-color,var(--md-sys-color-surface));color:var(--md-sys-color-on-surface);transition:background-color .25s ease,box-shadow .25s;z-index:5}
:host([sticky]){position:sticky;top:0}:host([scrolled]){background:var(--md-top-app-bar-scrolled-container-color,var(--md-sys-color-surface-container))}
.bar{display:flex;flex-direction:column;padding:8px 16px;box-sizing:border-box}
.row{display:flex;align-items:center;gap:8px;min-height:48px}
.lead,.trail{display:flex;align-items:center;gap:8px;flex:none}.trail{margin-inline-start:auto}
.title{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center}
.tt{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:500 21px/28px var(--md-ref-typeface-brand,Inter,sans-serif);letter-spacing:-.01em}
.sub,.bsub{display:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:500 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-top-app-bar-subtitle-color,var(--md-sys-color-on-surface-variant))}
.sub.has,.bsub.has{display:block}
:host([type=center-aligned]) .title{text-align:center}:host([type=center-aligned]) .lead,:host([type=center-aligned]) .trail{min-width:48px}
:host([type=center-aligned]) .tt{font-weight:400;font-size:24px;line-height:32px}
.big{display:none;padding:0 0 12px;margin-top:auto;flex-direction:column}
.bt{overflow:hidden;text-overflow:ellipsis;font:400 28px/36px var(--md-ref-typeface-brand,Inter,sans-serif);letter-spacing:-.01em;color:var(--md-sys-color-on-surface)}
:host([type=medium]) .bar{min-height:112px}:host([type=large]) .bar{min-height:152px}
:host([type=medium]) .title,:host([type=large]) .title{display:none}:host([type=medium]) .big,:host([type=large]) .big{display:flex}
:host([type=large]) .bt{font-size:36px;line-height:44px}:host([type=large]) .bsub{font-size:16px;line-height:24px}
:host([centered]) .big{text-align:center}
.srch{display:none;flex:1;min-width:0}:host([type=search]) .srch{display:flex}:host([type=search]) .title{display:none}
.srch ::slotted(*),.srch md-search-bar{flex:1;min-width:0}
.back{--md-icon-button-pressed-rotation:0deg;transition:transform .3s var(--mate-spring-fast),border-radius .32s cubic-bezier(.2,0,0,1),background-color .25s}.back[hidden]{display:none}.back svg{width:24px;height:24px;fill:currentColor;display:block}
.back:active{transform:scale(.9) translateX(-2px)}
:host([circle-leading]) .row{gap:16px}
:host([circle-leading]) ::slotted([slot=leading]),:host([circle-leading]) .back{width:var(--md-top-app-bar-leading-size,48px);height:var(--md-top-app-bar-leading-size,48px);border-radius:50%;background:var(--md-top-app-bar-leading-container-color,var(--md-sys-color-surface-container-high));color:var(--md-top-app-bar-leading-icon-color,var(--md-sys-color-on-surface-variant))}
::slotted([slot=leading]){border-radius:20px;transition:transform .3s var(--mate-spring-fast),border-radius .32s cubic-bezier(.2,0,0,1),background-color .25s,color .25s}
::slotted([slot=leading]:active){transform:scale(.9) translateX(-2px);border-radius:14px;background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container)}`;
  build() {
    this.shadowRoot.innerHTML = '<header class="bar" part="bar"><div class="row"><div class="lead"><md-icon-button class="back" part="back-button" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"/></svg></md-icon-button><slot name="leading"></slot></div>' +
      '<div class="title" part="headline"><div class="tt"><slot name="headline"></slot><span class="h"></span></div><div class="sub"><slot name="subtitle"></slot><span class="s"></span></div></div>' +
      '<div class="srch" part="search"><slot name="search"><md-search-bar class="sb" size="m" alignment="start"><svg slot="leading-icon" viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14"/></svg><slot name="search-trailing" slot="trailing-icon"></slot></md-search-bar></slot></div>' +
      '<div class="trail"><slot name="trailing"></slot></div></div><div class="big"><div class="bt"><slot name="headline-large"></slot><span class="h"></span></div><div class="bsub"><span class="s"></span></div></div></header>';
    this._bk = this.$('.back'); this._bk.addEventListener('click', () => this.emit('back', { bubbles: true, composed: true, cancelable: true }));
    this._onScroll = e => { const t = e.target === document ? document.scrollingElement : e.target; this.scrolled = (t.scrollTop || 0) > 2; };
    this.$('slot[name=subtitle]').addEventListener('slotchange', () => this._schedule());
  }
  update() {
    this._bk.hidden = !this.back; this._bk.setAttribute('aria-label', this.backLabel || 'Back');
    for (const h of this.$$('.h')) h.textContent = this.headline || ''; for (const s of this.$$('.s')) s.textContent = this.subtitle || '';
    const has = !!this.subtitle || this.$('slot[name=subtitle]').assignedNodes().length > 0; this.$('.sub').classList.toggle('has', has); this.$('.bsub').classList.toggle('has', !!this.subtitle);
    const sb = this.$('.sb'); if (sb) sb.placeholder = this.searchPlaceholder;
    const t = this.scrollTarget ? document.querySelector(this.scrollTarget) : null;
    if (this._t !== t) { if (this._t) this._t.removeEventListener('scroll', this._onScroll); this._t = t; if (t) t.addEventListener('scroll', this._onScroll, { passive: true }); }
  }
}

defineElement('md-top-app-bar', MdTopAppBar);

export { MdTopAppBar };

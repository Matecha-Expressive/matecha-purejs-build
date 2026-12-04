/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-search-bar>

import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { CLOSE_SVG } from '../../core/utils.js';

/* ---- md-search-bar (HTML .x-search: 48px pill, surface-container-high, centered text) ---- */
class MdSearchBar extends MateElement {
  static formAssociated = true; static delegatesFocus = true;
  static props = { value: { type: String }, placeholder: { type: String, default: 'Search' }, disabled: { type: Boolean, reflect: true }, name: { type: String, reflect: true }, label: { type: String }, clearable: { type: Boolean, reflect: true, default: true }, alignment: { type: String, reflect: true, default: 'center' }, hasLeadingIcon: { type: Boolean, attribute: 'has-leading-icon', reflect: true }, hasTrailingIcon: { type: Boolean, attribute: 'has-trailing-icon', reflect: true }, hasNavigationIcon: { type: Boolean, attribute: 'has-navigation-icon', reflect: true }, hasActions: { type: Boolean, attribute: 'has-actions', reflect: true }, size: { type: String, reflect: true }, barHeight: { type: Number, attribute: 'bar-height', default: 0 } };
  static styles = css`
:host{display:flex;width:100%;vertical-align:top;--_h:var(--_hx,var(--md-search-bar-container-height,var(--_hs,48px)))}
:host([size=xs]){--_hs:40px}:host([size=s]){--_hs:48px}:host([size=m]){--_hs:56px}:host([size=l]){--_hs:64px}:host([size=xl]){--_hs:72px}
:host([size=l]) .in,:host([size=xl]) .in{font-size:18px}
:host([disabled]){pointer-events:none;opacity:.38}
.bar{position:relative;display:flex;align-items:center;flex:1;gap:8px;min-width:0;height:var(--_h);box-sizing:border-box;padding:0 16px;border-radius:var(--md-search-bar-container-shape,calc(var(--_h)/2));background:var(--md-search-bar-container-color,var(--md-sys-color-surface-container-high));color:var(--md-sys-color-on-surface);
transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .25s,box-shadow .25s}
.bar:focus-within{box-shadow:inset 0 0 0 2px var(--md-sys-color-primary)}
.in{flex:1;min-width:0;height:100%;border:0;outline:none;background:transparent;color:inherit;font:400 16px/24px var(--md-ref-typeface-plain,Inter,sans-serif);padding:0;-webkit-appearance:none;appearance:none}
:host([alignment=center]) .in{text-align:center}:host([alignment=center]) .bar:focus-within .in{text-align:start}
.in::placeholder{color:var(--md-sys-color-on-surface-variant);opacity:1}
.lead,.trail{display:none;align-items:center;flex:none;color:var(--md-sys-color-on-surface-variant)}
:host([has-leading-icon]) .lead,:host([has-trailing-icon]) .trail{display:flex}
.nav,.act{display:none;align-items:center;flex:none;gap:4px;color:var(--md-sys-color-on-surface)}
:host([has-navigation-icon]) .nav{display:flex;margin-inline-end:8px}:host([has-actions]) .act{display:flex;margin-inline-start:8px}
.nav ::slotted(*),.act ::slotted(*){--md-icon-size:24px}
.clear{display:none;width:32px;height:32px;margin-inline-end:-8px;border:0;padding:0;border-radius:50%;background:none;color:var(--md-sys-color-on-surface-variant);cursor:pointer;align-items:center;justify-content:center;flex:none}
.clear svg{width:20px;height:20px;fill:currentColor}.clear:hover{background:color-mix(in srgb,var(--md-sys-color-on-surface) 8%,transparent)}
.bar.has .clear{display:inline-flex}:host(:not([clearable])) .clear{display:none!important}
.in::-webkit-search-cancel-button{display:none}`;
  build() {
    this.shadowRoot.innerHTML = `<span class="nav" part="navigation"><slot name="navigation-icon"></slot></span><div class="bar" part="container"><span class="lead"><slot name="leading-icon"></slot></span><input class="in" part="input" type="search" enterkeyhint="search" autocomplete="off"><button class="clear" type="button" aria-label="Clear" tabindex="-1">${CLOSE_SVG}</button><span class="trail"><slot name="trailing-icon"></slot></span></div><span class="act" part="actions"><slot name="actions"></slot></span>`;
    this._in = this.$('.in'); this._bar = this.$('.bar'); const i = this._in;
    i.addEventListener('input', () => { this._p.value = i.value; this._f(); this._schedule(); }); i.addEventListener('change', e => this.redispatch(e));
    i.addEventListener('keydown', e => { if (e.key === 'Enter') this.emit('search', { bubbles: true, composed: true }); else if (e.key === 'Escape' && this.value) { e.preventDefault(); this.clear(); } });
    this.$('.clear').addEventListener('click', () => { this.clear(); i.focus(); });
    for (const [n, a] of [['leading-icon', 'hasLeadingIcon'], ['trailing-icon', 'hasTrailingIcon'], ['navigation-icon', 'hasNavigationIcon'], ['actions', 'hasActions']]) { const s = this.$(`slot[name=${n}]`); const f = () => { this[a] = s.assignedNodes().length > 0; }; s.addEventListener('slotchange', f); f(); }
    this.bindHold(this._bar, 'hold');
  }
  _f() { this._internals && this._internals.setFormValue(this.disabled ? null : this.value); }
  clear() { this._p.value = ''; this._in.value = ''; this._f(); this._schedule(); this.emit('input', { bubbles: true, composed: true }); this.emit('clear', { bubbles: true, composed: true }); }
  update() { this.barHeight > 0 ? this.style.setProperty('--_hx', this.barHeight + 'px') : this.style.removeProperty('--_hx'); const i = this._in; if (i.value !== this.value) i.value = this.value; i.placeholder = this.placeholder; i.disabled = this.disabled; this.name ? i.setAttribute('name', this.name) : i.removeAttribute('name'); const l = this.label || this.getAttribute('aria-label') || this.placeholder; l && i.setAttribute('aria-label', l); this._bar.classList.toggle('has', !!this.value); this._f(); }
  get form() { return this._internals ? this._internals.form : null; }
  focus(o) { this._in.focus(o); } blur() { this._in.blur(); } select() { this._in.select(); }
  formResetCallback() { this.value = this.getAttribute('value') || ''; } formStateRestoreCallback(s) { this.value = String(s ?? ''); } formDisabledCallback(d) { this.disabled = d; }
}

defineElement('md-search-bar', MdSearchBar);

export { MdSearchBar };

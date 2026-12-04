/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-search-view>

import '../ripple/md-ripple.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { CLOSE_SVG, _SV_BACK, _SV_SEARCH, _reduceMotion } from '../../core/utils.js';

class MdSearchView extends MateElement {
  static delegatesFocus = true;
  static props = { open: { type: Boolean, reflect: true }, fullscreen: { type: Boolean, reflect: true }, anchor: { type: String }, trigger: { type: String }, value: { type: String }, placeholder: { type: String, default: 'Search' }, quick: { type: Boolean, reflect: true }, name: { type: String, reflect: true }, noClear: { type: Boolean, attribute: 'no-clear', reflect: true }, heading: { type: String } };
  static styles = css`
:host{display:contents}
.root{position:fixed;inset:0;z-index:var(--md-search-view-z-index,2700);display:none;pointer-events:none}
.root.show{display:block;pointer-events:auto}
.scrim{position:absolute;inset:0;background:transparent}
:host([fullscreen]) .scrim{display:none}
.surface{position:fixed;display:flex;flex-direction:column;box-sizing:border-box;overflow:hidden;outline:none;
background:var(--md-search-view-container-color,var(--md-sys-color-surface-container-high));color:var(--md-search-view-text-color,var(--md-sys-color-on-surface));border-radius:var(--md-search-view-container-shape,28px);
font:400 16px/24px var(--md-ref-typeface-plain,Inter,sans-serif)}
:host([fullscreen]) .surface{inset:0;width:100%;height:100%;border-radius:0;background:var(--md-search-view-fullscreen-container-color,var(--md-sys-color-surface-container))}
.head{display:flex;align-items:center;gap:4px;flex:none;box-sizing:border-box;height:var(--md-search-view-header-height,56px);padding:0 8px 0 8px}
:host([fullscreen]) .head{height:var(--md-search-view-fullscreen-header-height,64px)}
.lead,.clear{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;width:48px;height:48px;border:0;margin:0;padding:0;border-radius:50%;background:none;color:var(--md-search-view-icon-color,var(--md-sys-color-on-surface));cursor:pointer;outline:none;
overflow:hidden;transition:background-color .2s,transform .3s var(--mate-spring-fast);--md-ripple-hover-color:currentColor;--md-ripple-pressed-color:currentColor}
.lead:hover,.clear:hover{background:color-mix(in srgb,currentColor 8%,transparent)}.lead:active,.clear:active{transform:scale(.9)}
.lead svg,.clear svg{width:24px;height:24px;fill:currentColor;display:block}
.lead ::slotted(*){--md-icon-size:24px}
.nav{display:contents}.nav ::slotted(*){--md-icon-size:24px;flex:none;color:var(--md-search-view-icon-color,var(--md-sys-color-on-surface))}
:host(:not([fullscreen])) .lead{cursor:default}:host(:not([fullscreen])) .lead:hover{background:none}:host(:not([fullscreen])) .lead:active{transform:none}
.ic-back{display:none}:host([fullscreen]) .ic-back{display:block}:host([fullscreen]) .ic-search{display:none}
.in{flex:1;min-width:0;height:100%;border:0;margin:0;padding:0 4px;outline:none;background:transparent;color:inherit;font:inherit;letter-spacing:.01em;caret-color:var(--md-sys-color-primary);-webkit-appearance:none;appearance:none}
.in::placeholder{color:var(--md-search-view-placeholder-color,var(--md-sys-color-on-surface-variant));opacity:1}.in::-webkit-search-cancel-button{display:none}
.clear{visibility:visible}.clear.hide{display:none}
.divider{flex:none;height:1px;background:var(--md-search-view-divider-color,var(--md-sys-color-outline-variant))}.surface.bare .divider{display:none}
.body{position:relative;flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain}
:host(:not([fullscreen])) .body{max-height:var(--md-search-view-docked-max-height,min(420px,calc(100vh - 160px)))}
.empty{display:none;flex-direction:column;align-items:center;gap:12px;padding:32px 24px;text-align:center;color:var(--md-sys-color-on-surface);font:400 22px/28px var(--md-ref-typeface-brand,Inter,sans-serif)}
.body.is-empty .empty{display:flex}
::slotted(md-list){--md-list-container-color:transparent}
.rh{display:none;padding:16px 16px 4px;font:500 12px/16px var(--md-ref-typeface-plain,Inter,sans-serif);letter-spacing:.5px;color:var(--md-search-view-heading-color,var(--md-sys-color-on-surface-variant))}.rh.has{display:block}
.empty ::slotted(md-icon){--md-icon-size:24px;color:var(--md-sys-color-primary)}
.surface .divider,.surface .body{opacity:0;transition:opacity .18s ease .08s}.root.on .surface .divider,.root.on .surface .body{opacity:1}
.surface .head>*{opacity:0;transition:opacity .15s ease .05s}.root.on .surface .head>*{opacity:1}
:host([quick]) .surface *{transition:none!important}`;
  build() {
    this.shadowRoot.innerHTML = `<div class="root" part="root"><div class="scrim" part="scrim"></div><div class="surface" part="surface" role="dialog" aria-modal="true"><div class="head" part="header"><span class="nav" part="navigation"><slot name="navigation-icon"></slot></span><button class="lead" part="leading" type="button" aria-label="Back"><md-ripple></md-ripple><slot name="leading-icon"><span class="ic-back">${_SV_BACK}</span><span class="ic-search">${_SV_SEARCH}</span></slot></button><input class="in" part="input" type="search" enterkeyhint="search" autocomplete="off" spellcheck="false"><button class="clear" part="clear" type="button" aria-label="Clear"><md-ripple></md-ripple>${CLOSE_SVG}</button><slot name="trailing-icon"></slot></div><div class="divider"></div><div class="body is-empty" part="body"><div class="rh" part="heading"></div><slot></slot><div class="empty" part="empty"><slot name="empty"></slot></div></div></div></div>`;
    this._root = this.$('.root'); this._s = this.$('.surface'); this._in = this.$('.in'); this._body = this.$('.body'); this._clear = this.$('.clear'); this._lead = this.$('.lead'); this._shown = false; this._a = null;
    const i = this._in;
    i.addEventListener('input', () => { this._p.value = i.value; this._schedule(); });
    i.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { this.emit('search', { bubbles: true, composed: true, detail: { value: this.value } }); } });
    this._clear.addEventListener('click', () => { if (this.value) { this._p.value = ''; i.value = ''; this._schedule(); i.focus(); this.emit('input', { bubbles: true, composed: true }); this.emit('clear', { bubbles: true, composed: true }); } else this.close(); });
    this._lead.addEventListener('click', () => { this.fullscreen ? this.close() : i.focus(); });
    this.$('.scrim').addEventListener('click', () => this.close());
    this._esc = e => { if (e.key === 'Escape' && this.open) { e.stopPropagation(); this.close(); } };
    const f = () => { const has = Array.from(this.childNodes).some(n => (n.nodeType === 1 && !n.slot) || (n.nodeType === 3 && n.textContent.trim())), emp = this.querySelector('[slot=empty]'); this._body.classList.toggle('is-empty', !has); this._s.classList.toggle('bare', !this.fullscreen && !has && !emp); };
    this.$('slot:not([name])').addEventListener('slotchange', f); this.$('slot[name=empty]').addEventListener('slotchange', f); this._f = f; f();
    this._rs = () => { if (this._shown) this._layout(); };
    this._onA = () => { if (!this._suppress && !this.open) { this._origin = this._a; this.open = true; } };
    /* any element can open the view: trigger="#btn1, #btn2" / "btn1 btn2" / ".open-search" (delegated, so late-added elements work) */
    this._dc = e => {
      const t = (this.trigger || '').trim(); if (!t || this._suppress || this.open) return;
      const sel = t.split(/[\s,]+/).filter(Boolean).map(k => (/^[A-Za-z_][\w-]*$/.test(k) && document.getElementById(k)) ? '#' + k : k).join(',');
      let hit = null; for (const n of e.composedPath()) { if (n.nodeType === 1 && n.matches) { try { if (n.matches(sel)) { hit = n; break; } } catch (er) { break; } } }
      if (hit) { this._origin = hit; this.open = true; }
    };
  }
  get anchorElement() { return this._ap || null; } set anchorElement(v) { this._ap = v; this._bind(); }
  _anchorEl() { if (this._ap) return this._ap; if (this.anchor) { const r = this.getRootNode(); return (r.getElementById && r.getElementById(this.anchor)) || document.getElementById(this.anchor); } return null; }
  _bind() { const a = this._anchorEl(); if (a === this._a) return; if (this._a) { this._a.removeEventListener('click', this._onA); this._a.removeEventListener('focusin', this._onA); } this._a = a; if (a) { a.addEventListener('click', this._onA); a.addEventListener('focusin', this._onA); a.setAttribute('aria-haspopup', 'dialog'); } }
  connectedCallback() { super.connectedCallback(); this._bind(); window.addEventListener('resize', this._rs); document.addEventListener('click', this._dc, true); }
  disconnectedCallback() { document.removeEventListener('click', this._dc, true); window.removeEventListener('resize', this._rs); document.removeEventListener('keydown', this._esc, true); if (this._a) { this._a.removeEventListener('click', this._onA); this._a.removeEventListener('focusin', this._onA); this._a = null; } }
  show(from) { if (from instanceof Element) this._origin = from; this.open = true; } close() { this.open = false; } toggle() { this.open = !this.open; }
  focus(o) { this._in && this._in.focus(o); } select() { this._in.select(); }
  update() {
    this._bind(); const i = this._in; if (i.value !== this.value) i.value = this.value; i.placeholder = this.placeholder; this.name ? i.setAttribute('name', this.name) : i.removeAttribute('name');
    i.setAttribute('aria-label', this.getAttribute('aria-label') || this.placeholder || 'Search');
    this._clear.classList.toggle('hide', this.noClear || (this.fullscreen && !this.value)); { const rh = this.$('.rh'); rh.textContent = this.heading || ''; rh.classList.toggle('has', !!this.heading); } this._f();
    if (this.open && !this._shown) this._open(); else if (!this.open && this._shown) this._close(); else if (this._shown) this._layout();
  }
  _rect() { const a = this._anchorEl() || this._origin; return a && a.isConnected ? a.getBoundingClientRect() : null; }
  _orect() { const a = this._origin || this._anchorEl(); return a && a.isConnected ? a.getBoundingClientRect() : null; }
  _layout() {
    const s = this._s, A = this._rect(), vw = document.documentElement.clientWidth || innerWidth, vh = innerHeight;
    if (this.fullscreen) { s.style.left = s.style.top = s.style.width = s.style.height = s.style.right = ''; return; }
    const w = A ? Math.max(A.width, 280) : Math.min(560, vw - 32), left = A ? Math.min(A.left, Math.max(8, vw - w - 8)) : (vw - w) / 2, top = A ? A.top : 16;
    s.style.left = left + 'px'; s.style.top = top + 'px'; s.style.width = w + 'px'; s.style.right = 'auto'; s.style.height = 'auto'; s.style.maxHeight = `${Math.max(120, vh - top - 16)}px`;
  }
  _clip(open) {
    const s = this._s, A = this._orect(), vw = document.documentElement.clientWidth || innerWidth, vh = innerHeight, S = s.getBoundingClientRect(); const full = 'inset(0px 0px 0px 0px round ' + (this.fullscreen ? 0 : 28) + 'px)'; let from;
    if (!A) from = 'inset(0px 0px 100% 0px round 24px)';
    else if (this.fullscreen) from = `inset(${A.top}px ${Math.max(0, vw - A.right)}px ${Math.max(0, vh - A.bottom)}px ${A.left}px round ${A.height / 2}px)`;
    else from = `inset(${Math.max(0, A.top - S.top)}px ${Math.max(0, S.right - A.right)}px ${Math.max(0, S.bottom - A.bottom)}px ${Math.max(0, A.left - S.left)}px round ${A.height / 2}px)`;
    return open ? [from, full] : [full, from];
  }
  _open() {
    this._shown = true; clearTimeout(this._ct); const a = this._anchorEl(); this._a2 = document.activeElement;
    if (a && 'value' in a && typeof a.value === 'string' && !this.value) { this._p.value = a.value; }
    this._in.value = this.value; this._clear.classList.toggle('hide', this.noClear || (this.fullscreen && !this.value));
    this.emit('open', { bubbles: true, composed: true }); const r = this._root; r.classList.add('show'); this._layout(); this._f();
    if (a) a.setAttribute('aria-expanded', 'true');
    document.addEventListener('keydown', this._esc, true);
    const [f, t] = this._clip(true); if (this._anim) this._anim.cancel();
    if (!this.quick && !_reduceMotion() && this._s.animate) { this._anim = this._s.animate([{ clipPath: f }, { clipPath: t }], { duration: 380, easing: 'cubic-bezier(.05,.7,.1,1)', fill: 'both' }); this._anim.onfinish = () => { this._anim && this._anim.cancel(); this._anim = null; }; }
    requestAnimationFrame(() => { r.classList.add('on'); this._in.focus({ preventScroll: true }); });
    clearTimeout(this._ot); this._ot = setTimeout(() => this.emit('opened', { bubbles: true, composed: true }), this.quick ? 0 : 380);
  }
  _close() {
    this._shown = false; clearTimeout(this._ot); const a = this._anchorEl(), r = this._root; this.emit('close', { bubbles: true, composed: true });
    document.removeEventListener('keydown', this._esc, true); r.classList.remove('on');
    if (a) { a.setAttribute('aria-expanded', 'false'); if ('value' in a) { try { a.value = this.value; } catch (e) { } } }
    const fin = () => { r.classList.remove('show'); if (this._anim) { this._anim.cancel(); this._anim = null; }
      this._suppress = true; setTimeout(() => { this._suppress = false; }, 350);
      const t = this._origin || a || this._a2; this._origin = null; if (t && t.focus) { try { t.focus({ preventScroll: true }); } catch (e) { } } this.emit('closed', { bubbles: true, composed: true }); };
    if (this.quick || _reduceMotion() || !this._s.animate) { fin(); return; }
    this._suppress = true; const [f, t] = this._clip(false); if (this._anim) this._anim.cancel();
    this._anim = this._s.animate([{ clipPath: f }, { clipPath: t }], { duration: 260, easing: 'cubic-bezier(.3,0,.8,.15)', fill: 'both' }); this._anim.onfinish = fin;
  }
}

defineElement('md-search-view', MdSearchView);

export { MdSearchView };

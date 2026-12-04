/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-side-sheet>

import '../ripple/md-ripple.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { CLOSE_SVG, _SV_BACK, _reduceMotion } from '../../core/utils.js';

/* ---- Side sheet (M3): modal (scrim, slides over content) or standard (docked, pushes content). ---- */
class MdSideSheet extends MateElement {
  static props = { open: { type: Boolean, reflect: true }, standard: { type: Boolean, reflect: true }, position: { type: String, reflect: true, default: 'end' }, headline: { type: String }, back: { type: Boolean, reflect: true }, noClose: { type: Boolean, attribute: 'no-close', reflect: true }, hasActions: { type: Boolean, attribute: 'has-actions', reflect: true }, quick: { type: Boolean, reflect: true }, returnValue: { type: String, attribute: 'return-value' } };
  static styles = css`
:host{display:contents}
:host([standard]){display:block;flex:none;width:0;overflow:hidden;transition:width .4s var(--mate-spring-spatial);align-self:stretch}
:host([standard][open]){width:var(--md-side-sheet-width,360px)}
:host([standard][quick]){transition:none}
.root{position:fixed;inset:0;z-index:var(--md-side-sheet-z-index,2500);display:none;pointer-events:none}
.root.show{display:block;pointer-events:auto}
:host([standard]) .root{position:relative;inset:auto;z-index:auto;display:block;pointer-events:auto;height:100%;width:var(--md-side-sheet-width,360px)}
.scrim{position:absolute;inset:0;background:var(--md-side-sheet-scrim-color,color-mix(in srgb,var(--md-sys-color-scrim,#000) 32%,transparent));opacity:0;transition:opacity .3s ease}.root.on .scrim{opacity:1}:host([standard]) .scrim{display:none}
.sheet{position:absolute;top:0;bottom:0;inset-inline-end:0;display:flex;flex-direction:column;box-sizing:border-box;width:min(var(--md-side-sheet-width,360px),calc(100vw - 56px));max-width:100%;outline:none;overflow:hidden;
background:var(--md-side-sheet-container-color,var(--md-sys-color-surface-container-low));color:var(--md-sys-color-on-surface);font:400 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif);
border-radius:var(--md-side-sheet-container-shape,16px 0 0 16px);box-shadow:var(--md-side-sheet-container-shadow,var(--mate-shadow-dialog,0 4px 24px rgba(0,0,0,.2)));
transform:translateX(105%);transition:transform .45s var(--mate-spring-spatial)}
:host([position=start]) .sheet{inset-inline-end:auto;inset-inline-start:0;border-radius:var(--md-side-sheet-container-shape,0 16px 16px 0);transform:translateX(-105%)}
:host(:dir(rtl)) .sheet{transform:translateX(-105%)}:host(:dir(rtl)[position=start]) .sheet{transform:translateX(105%)}
.root.on .sheet{transform:none}.root.leaving .sheet{transition:transform .3s var(--mate-ease-accel)}
:host([standard]) .sheet{position:relative;inset:auto;width:100%;height:100%;transform:none;box-shadow:none;border-radius:var(--md-side-sheet-standard-container-shape,16px);transition:none}
:host([quick]) .sheet,:host([quick]) .scrim{transition:none}
.head{flex:none;display:flex;align-items:center;gap:4px;min-height:64px;box-sizing:border-box;padding:12px 16px 12px 12px}
.title{flex:1;min-width:0;padding:0 4px;font:400 22px/28px var(--md-ref-typeface-brand,Inter,sans-serif);color:var(--md-side-sheet-headline-color,var(--md-sys-color-on-surface-variant));overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:host(:not([back])) .back{display:none}:host(:not([back])) .head{padding-inline-start:24px}:host([no-close]) .close{display:none}
.ib{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;width:40px;height:40px;border:0;margin:0;padding:0;border-radius:50%;background:none;color:var(--md-sys-color-on-surface-variant);cursor:pointer;outline:none;overflow:hidden;transition:background-color .2s,transform .3s var(--mate-spring-fast);--md-ripple-hover-color:currentColor;--md-ripple-pressed-color:currentColor}
.ib:hover{background:color-mix(in srgb,currentColor 8%,transparent)}.ib:active{transform:scale(.9)}
.ib svg{width:24px;height:24px;fill:currentColor;display:block}.ib ::slotted(*){--md-icon-size:24px}
.content{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 24px 16px}
.divider{display:none;flex:none;height:1px;background:var(--md-side-sheet-divider-color,var(--md-sys-color-outline-variant))}
.actions{display:none;flex:none;align-items:center;gap:8px;padding:16px 24px 24px;flex-wrap:wrap}
:host([has-actions]) .divider{display:block}:host([has-actions]) .actions{display:flex}
@media(prefers-reduced-motion:reduce){.sheet,.scrim,:host([standard]){transition:none}}`;
  build() {
    this.shadowRoot.innerHTML = `<div class="root" part="root"><div class="scrim" part="scrim"></div><div class="sheet" part="sheet" role="dialog" tabindex="-1"><div class="head" part="header"><button class="ib back" part="back" type="button" aria-label="Back"><md-ripple></md-ripple><slot name="back-icon">${_SV_BACK}</slot></button><div class="title" part="headline" id="t"><slot name="headline"></slot><span class="ht"></span></div><button class="ib close" part="close" type="button" aria-label="Close"><md-ripple></md-ripple><slot name="close-icon">${CLOSE_SVG}</slot></button></div><div class="content" part="content"><slot></slot></div><div class="divider" part="divider"></div><div class="actions" part="actions"><slot name="actions"></slot></div></div></div>`;
    this._root = this.$('.root'); this._sheet = this.$('.sheet'); this._shown = false;
    this.$('.scrim').addEventListener('click', () => this._cancel());
    this.$('.close').addEventListener('click', () => this._cancel('close'));
    this.$('.back').addEventListener('click', () => { const ev = this.emit('back', { bubbles: true, composed: true, cancelable: true }); if (!ev.defaultPrevented) this._cancel('back'); });
    this._esc = e => { if (e.key === 'Escape' && this.open && !this.standard) { e.stopPropagation(); this._cancel('escape'); } };
    this.addEventListener('click', e => { const el = e.composedPath().find(n => n.hasAttribute && n.hasAttribute('dialog-action')); if (el) this.close(el.getAttribute('dialog-action')); });
    const a = this.$('slot[name=actions]'), f = () => { this.hasActions = a.assignedNodes().length > 0; }; a.addEventListener('slotchange', f); f();
  }
  show() { this.open = true; } close(v) { if (v !== undefined) this._p.returnValue = String(v); this.open = false; } toggle() { this.open = !this.open; }
  _cancel(why) { const ev = this.emit('cancel', { cancelable: true, detail: { reason: why || 'scrim' } }); if (!ev.defaultPrevented) this.close(); }
  disconnectedCallback() { document.removeEventListener('keydown', this._esc, true); }
  update() {
    this.$('.ht').textContent = this.headline || ''; this._sheet.setAttribute('aria-modal', String(!this.standard)); this._sheet.setAttribute('aria-labelledby', 't');
    if (this.open && !this._shown) this._show(); else if (!this.open && this._shown) this._hide();
  }
  _show() {
    this._shown = true; clearTimeout(this._ct); this._prev = document.activeElement; this.emit('open', { bubbles: true, composed: true });
    const r = this._root; r.classList.remove('leaving'); r.classList.add('show'); void r.offsetWidth; requestAnimationFrame(() => r.classList.add('on'));
    if (!this.standard) { document.addEventListener('keydown', this._esc, true); this._sheet.focus({ preventScroll: true }); }
    clearTimeout(this._ot); this._ot = setTimeout(() => this.emit('opened', { bubbles: true, composed: true }), this.quick ? 0 : 450);
  }
  _hide() {
    this._shown = false; clearTimeout(this._ot); this.emit('close', { bubbles: true, composed: true }); document.removeEventListener('keydown', this._esc, true);
    const r = this._root; r.classList.add('leaving'); r.classList.remove('on');
    const fin = () => { r.classList.remove('show', 'leaving'); if (!this.standard && this._prev && this._prev.focus && document.contains(this._prev)) { try { this._prev.focus({ preventScroll: true }); } catch (e) { } } this.emit('closed', { bubbles: true, composed: true }); };
    if (this.quick || this.standard || _reduceMotion()) fin(); else this._ct = setTimeout(fin, 320);
  }
}

defineElement('md-side-sheet', MdSideSheet);

export { MdSideSheet };

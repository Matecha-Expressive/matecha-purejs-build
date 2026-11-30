/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-dialog>

import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { _reduceMotion } from '../../core/utils.js';

class MdDialog extends MateElement {
  static props = {
    open: { type: Boolean, reflect: true }, quick: { type: Boolean, reflect: true }, returnValue: { type: String, attribute: 'return-value' },
    type: { type: String, reflect: true }, noFocusTrap: { type: Boolean, attribute: 'no-focus-trap', reflect: true }, fullscreen: { type: Boolean, reflect: true }, stacked: { type: Boolean, reflect: true }
  };
  static styles = css`
:host{display:contents}
dialog{position:fixed;inset:0;margin:0;padding:0;border:0;width:100%;height:100%;max-width:none;max-height:none;background:transparent;color:var(--md-sys-color-on-surface);overflow:visible;outline:none}
dialog:not([open]){display:none}
dialog::backdrop{background:transparent}
dialog[open]{display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:24px}
.scrim{position:fixed;inset:0;background:var(--md-dialog-scrim-color,color-mix(in srgb,var(--md-sys-color-scrim,#000) 52%,transparent));opacity:0;transition:opacity .25s ease}
.panel{position:relative;display:flex;flex-direction:column;box-sizing:border-box;min-width:280px;width:var(--md-dialog-container-width,auto);max-width:min(var(--md-dialog-container-max-width,560px),100%);max-height:min(var(--md-dialog-container-max-height,560px),100%);
background:var(--md-dialog-container-color,var(--mate-dialog-bg,var(--md-sys-color-surface-container-high)));color:var(--md-dialog-supporting-text-color,var(--md-sys-color-on-surface-variant));border-radius:var(--md-dialog-container-shape,28px);padding:24px;
box-shadow:var(--md-dialog-container-shadow,var(--mate-shadow-dialog,0 16px 36px rgba(0,0,0,.25)));transform:scale(.88) translateY(12px);opacity:0;
transition:transform .35s var(--mate-spring-fast),opacity .2s ease,background-color .25s ease}
.visible .scrim{opacity:1}.visible .panel{transform:none;opacity:1}
:host([quick]) .scrim,:host([quick]) .panel{transition:none}
.icon{display:none;justify-content:center;margin-bottom:16px;color:var(--md-dialog-icon-color,var(--md-sys-color-secondary));--md-icon-size:24px}.icon.has{display:flex}
.headline{display:none;margin:0 0 14px;font:500 22px/28px var(--md-ref-typeface-brand,Inter,sans-serif);color:var(--md-dialog-headline-color,var(--md-sys-color-on-surface))}.headline.has{display:block}
.icon.has~.headline{text-align:center}
.content{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;font:400 14px/1.5 var(--md-ref-typeface-plain,Inter,sans-serif);border-block:1px solid transparent;margin-inline:-24px;padding-inline:24px;transition:border-color .2s}
.content.top{border-top-color:var(--md-sys-color-outline-variant)}.content.bottom{border-bottom-color:var(--md-sys-color-outline-variant)}
.actions{display:none;justify-content:flex-end;align-items:center;gap:12px;margin-top:24px;flex:none;flex-wrap:wrap}.actions.has{display:flex}
:host([stacked]) .actions{flex-direction:column;align-items:stretch;justify-content:flex-start;flex-wrap:nowrap;gap:8px}
:host([stacked]) .headline{text-align:center}:host([stacked]) .actions ::slotted(*){width:100%}
:host([stacked]) .actions ::slotted(:not([block])){display:flex;flex-direction:column;gap:8px}
:host([stacked]) .panel{width:var(--md-dialog-container-width,min(100%,360px))}
:host([fullscreen]) dialog[open]{padding:0}
:host([fullscreen]) .panel{width:100%;height:100%;max-width:none;max-height:none;border-radius:0;background:var(--md-sys-color-surface);transform:translateY(100%);opacity:1;transition:transform .4s var(--mate-ease-decel),background-color .25s}
:host([fullscreen]) .visible .panel{transform:none}
:host([fullscreen]) .actions{margin-top:auto;padding-top:16px}
@media(prefers-reduced-motion:reduce){.scrim,.panel{transition:none}}`;
  build() {
    this.shadowRoot.innerHTML = '<dialog part="dialog"><div class="scrim" part="scrim"></div><div class="panel" part="container"><div class="icon"><slot name="icon"></slot></div><h2 class="headline" part="headline" id="hl"><slot name="headline"></slot></h2><div class="content" part="content"><slot name="content"></slot><slot></slot></div><div class="actions" part="actions"><slot name="actions"></slot></div></div></dialog>';
    this._d = this.$('dialog'); this._panel = this.$('.panel'); this._content = this.$('.content'); this._shown = false;
    for (const [c, n] of [['.icon', 'icon'], ['.headline', 'headline'], ['.actions', 'actions']]) { const s = this.$(`slot[name=${n}]`), box = this.$(c); const f = () => box.classList.toggle('has', s.assignedNodes().length > 0); s.addEventListener('slotchange', f); f(); }
    this._d.addEventListener('cancel', e => { e.preventDefault(); this._cancel(); });
    this.$('.scrim').addEventListener('click', () => this._cancel());
    this._d.addEventListener('click', e => { if (e.target === this._d) this._cancel(); });
    this._d.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); this._cancel(); } });
    this.addEventListener('submit', e => { const f = e.target; if (f && f.method === 'dialog') { e.preventDefault(); this.close(e.submitter ? (e.submitter.value || '') : ''); } });
    this.addEventListener('click', e => { const el = e.composedPath().find(n => n.hasAttribute && n.hasAttribute('dialog-action')); if (el && el.getAttribute('dialog-action') !== null) this.close(el.getAttribute('dialog-action')); });
    this._content.addEventListener('scroll', () => this._dividers());
    this.$('slot[name=actions]').addEventListener('slotchange', () => this._blockify());
    if (typeof ResizeObserver !== 'undefined') { this._ro = new ResizeObserver(() => this._dividers()); this._ro.observe(this._content); }
  }
  _blockify() {
    const B = 'md-text-button,md-filled-button,md-filled-tonal-button,md-outlined-button,md-elevated-button';
    for (const el of this.$('slot[name=actions]').assignedElements()) { if (el.matches(B)) el.toggleAttribute('block', this.stacked); else el.querySelectorAll(B).forEach(b => b.toggleAttribute('block', this.stacked)); }
  }
  _dividers() { const c = this._content; c.classList.toggle('top', c.scrollTop > 0); c.classList.toggle('bottom', c.scrollTop + c.clientHeight < c.scrollHeight - 1); }
  _cancel() { if (this.type === 'alert') return; const ev = this.emit('cancel', { cancelable: true }); if (!ev.defaultPrevented) this.close(); }
  show() { this.open = true; } close(v) { if (v !== undefined) this._p.returnValue = String(v); this.open = false; }
  update() {
    this._blockify();
    const d = this._d; d.setAttribute('role', this.type === 'alert' ? 'alertdialog' : 'dialog'); d.setAttribute('aria-modal', 'true');
    const hl = this.querySelector('[slot=headline]'); hl ? d.setAttribute('aria-labelledby', 'hl') : d.removeAttribute('aria-labelledby');
    if (this.open && !this._shown) this._show(); else if (!this.open && this._shown) this._hide();
  }
  _show() {
    this._shown = true; clearTimeout(this._ct); this.emit('open', { bubbles: true, composed: true });
    this._prev = document.activeElement; if (!this._d.open) { try { this.noFocusTrap ? this._d.show() : this._d.showModal(); } catch (e) { this._d.setAttribute('open', ''); } }
    this._d.classList.remove('visible'); void this._d.offsetWidth; requestAnimationFrame(() => { this._d.classList.add('visible'); this._dividers(); });
    const af = this.querySelector('[autofocus]'); if (af) af.focus && af.focus();
    clearTimeout(this._ot); this._ot = setTimeout(() => this.emit('opened', { bubbles: true, composed: true }), this.quick ? 0 : 350);
  }
  _hide() {
    this._shown = false; clearTimeout(this._ot); this.emit('close', { bubbles: true, composed: true });
    this._d.classList.remove('visible');
    const fin = () => { if (this._d.open) this._d.close(); if (this._prev && this._prev.focus && document.contains(this._prev)) { try { this._prev.focus({ preventScroll: true }); } catch (e) { } } this.emit('closed', { bubbles: true, composed: true }); };
    if (this.quick || _reduceMotion()) fin(); else this._ct = setTimeout(fin, 250);
  }
  get dialogElement() { return this._d; }
}

defineElement('md-dialog', MdDialog);

export { MdDialog };

/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// Core — MdPickerBase, shell shared by md-time-picker and md-date-picker

import { MateElement, css } from './mate-element.js';
import { _reduceMotion } from './utils.js';

class MdPickerBase extends MateElement {
  static props = { open: { type: Boolean, reflect: true }, inline: { type: Boolean, reflect: true }, quick: { type: Boolean, reflect: true }, locale: { type: String }, okLabel: { type: String, attribute: 'ok-label', default: 'OK' }, cancelLabel: { type: String, attribute: 'cancel-label', default: 'Cancel' } };
  static styles = css`
:host{display:contents}:host([inline]){display:block}
dialog{position:fixed;inset:0;margin:0;padding:0;border:0;width:100%;height:100%;max-width:none;max-height:none;background:transparent;color:var(--md-sys-color-on-surface);overflow:visible;outline:none}
dialog:not([open]){display:none}dialog::backdrop{background:transparent}
dialog[open]{display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:16px}
.scrim{position:fixed;inset:0;background:var(--md-picker-scrim-color,color-mix(in srgb,var(--md-sys-color-scrim,#000) 52%,transparent));opacity:0;transition:opacity .25s ease}
.panel{position:relative;display:flex;flex-direction:column;box-sizing:border-box;width:var(--md-picker-width,min(340px,calc(100vw - 32px)));max-height:calc(100dvh - 32px);overflow:auto;padding:12px 12px 8px;
background:var(--md-picker-container-color,var(--md-sys-color-surface-container-high));color:var(--md-sys-color-on-surface);border-radius:var(--md-picker-container-shape,28px);box-shadow:var(--md-picker-container-shadow,var(--mate-shadow-dialog,0 16px 36px rgba(0,0,0,.25)));
transform:scale(.9) translateY(12px);opacity:0;transition:transform .38s var(--mate-spring-fast),opacity .2s ease;font:400 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif)}
.visible .scrim{opacity:1}.visible .panel{transform:none;opacity:1}
:host([quick]) .scrim,:host([quick]) .panel{transition:none}
:host([inline]) dialog,:host([inline]) dialog[open]{position:static;display:block;width:auto;height:auto;padding:0;background:none}
:host([inline]) .scrim{display:none}:host([inline]) .panel{transform:none;opacity:1;box-shadow:none;max-height:none}
.actions{display:flex;align-items:center;gap:8px;padding:12px 4px 4px}.sp{flex:1}
.ib{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;width:48px;height:48px;border:0;padding:0;margin:0;border-radius:50%;background:none;color:var(--md-sys-color-on-surface-variant);cursor:pointer;outline:none;overflow:hidden;
transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .2s,transform .3s var(--mate-spring-fast);-webkit-tap-highlight-color:transparent}
.ib:hover{background:color-mix(in srgb,currentColor 8%,transparent)}.ib.hold{border-radius:12px;background:color-mix(in srgb,currentColor 12%,transparent)}.ib svg{width:24px;height:24px}
md-text-button{--md-text-button-label-text-color:var(--md-picker-action-color,var(--md-sys-color-primary))}
@media(prefers-reduced-motion:reduce){.scrim,.panel{transition:none}}`;
  _loc() { return this.locale || document.documentElement.lang || (typeof navigator !== 'undefined' && navigator.language) || 'en'; }
  panelCSS() { return ''; }
  build() {
    this.shadowRoot.innerHTML = '<dialog part="dialog"><div class="scrim" part="scrim"></div><div class="panel" part="container"><div class="body" part="body"></div><div class="actions" part="actions"><span class="lead"></span><span class="sp"></span><md-text-button class="cancel"></md-text-button><md-text-button class="ok"></md-text-button></div></div></dialog>';
    this._d = this._d || this.$('dialog'); this._panel = this.$('.panel'); this._body = this.$('.body'); this._shown = false;
    const st = document.createElement('style'); st.textContent = this.panelCSS(); this.shadowRoot.appendChild(st);
    this.$('.cancel').addEventListener('click', () => this._cancel()); this.$('.ok').addEventListener('click', () => this._ok());
    this.$('.scrim').addEventListener('click', () => this._cancel());
    this._d.addEventListener('cancel', e => { e.preventDefault(); this._cancel(); });
    this._d.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); this._cancel(); } });
    this.init();
  }
  init() { }
  show() { this.open = true; } close() { this.open = false; }
  _cancel() { const ev = this.emit('cancel', { cancelable: true }); if (!ev.defaultPrevented) { if (this.inline) this.refresh(); else this.close(); } }
  _ok() { if (!this.valid()) return; this.emit('change', { bubbles: true, detail: this.detail() }); if (!this.inline) this.close(); }
  valid() { return true; } detail() { return {}; } refresh() { }
  update() {
    this.$('.cancel').textContent = this.cancelLabel; this.$('.ok').textContent = this.okLabel; this.$('.ok').disabled = !this.valid();
    this.sync();
    if (this.inline) { this._d.setAttribute('open', ''); this._d.classList.add('visible'); return; }
    if (this.open && !this._shown) this._show(); else if (!this.open && this._shown) this._hide();
  }
  sync() { }
  _show() {
    this._shown = true; clearTimeout(this._ct); this._prev = document.activeElement; this.emit('open', { bubbles: true, composed: true }); this.refresh();
    if (!this._d.open) { try { this._d.showModal(); } catch (e) { this._d.setAttribute('open', ''); } }
    this._d.classList.remove('visible'); void this._d.offsetWidth; requestAnimationFrame(() => { this._d.classList.add('visible'); this.opened(); });
    clearTimeout(this._ot); this._ot = setTimeout(() => this.emit('opened', { bubbles: true, composed: true }), this.quick ? 0 : 380);
  }
  opened() { }
  _hide() {
    this._shown = false; clearTimeout(this._ot); this.emit('close', { bubbles: true, composed: true }); this._d.classList.remove('visible');
    const fin = () => { if (this._d.open) this._d.close(); if (this._prev && this._prev.focus && document.contains(this._prev)) { try { this._prev.focus({ preventScroll: true }); } catch (e) { } } this.emit('closed', { bubbles: true, composed: true }); };
    if (this.quick || _reduceMotion()) fin(); else this._ct = setTimeout(fin, 240);
  }
}

export { MdPickerBase };

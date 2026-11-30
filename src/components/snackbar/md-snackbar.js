/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-snackbar>

import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { CLOSE_SVG } from '../../core/utils.js';

/* ---- Snackbar (HTML .mate-snackbar + showToast) ---- */
class MdSnackbar extends MateElement {
  static props = { open: { type: Boolean, reflect: true }, message: { type: String }, actionLabel: { type: String, attribute: 'action-label' }, closeButton: { type: Boolean, attribute: 'close-button', reflect: true }, duration: { type: Number, default: 4000 }, quick: { type: Boolean, reflect: true } };
  static styles = css`
:host{position:fixed;inset-inline:16px;bottom:calc(var(--md-snackbar-offset,16px) + env(safe-area-inset-bottom,0px));display:flex;justify-content:center;pointer-events:none;z-index:var(--md-snackbar-z-index,2500)}
.bar{display:flex;align-items:center;justify-content:space-between;gap:12px;box-sizing:border-box;width:min(100%,560px);padding:12px 16px;border-radius:var(--md-snackbar-container-shape,14px);
background:var(--md-snackbar-container-color,var(--md-sys-color-inverse-surface));color:var(--md-snackbar-supporting-text-color,var(--md-sys-color-inverse-on-surface));font:500 13px/20px var(--md-ref-typeface-plain,Inter,sans-serif);
box-shadow:var(--mate-shadow-floating,0 6px 18px rgba(0,0,0,.25));transform:translateY(20px);opacity:0;visibility:hidden;transition:transform .3s var(--mate-spring-fast),opacity .22s ease,visibility 0s .3s}
:host([open]) .bar{transform:none;opacity:1;visibility:visible;pointer-events:auto;transition:transform .3s var(--mate-spring-fast),opacity .22s ease,visibility 0s}
:host([quick]) .bar{transition:none}
.msg{flex:1;min-width:0}.act{display:flex;align-items:center;gap:4px;flex:none}
.act ::slotted([slot=action]),.actbtn{border:0;background:none;color:var(--md-snackbar-action-label-text-color,var(--md-sys-color-inverse-primary));font:600 13px/20px var(--md-ref-typeface-plain,Inter,sans-serif);padding:8px 12px;border-radius:999px;cursor:pointer;outline:none}
.actbtn:hover{background:color-mix(in srgb,var(--md-sys-color-inverse-primary) 12%,transparent)}.actbtn:empty{display:none}
.x{display:none;width:32px;height:32px;border:0;padding:0;border-radius:50%;background:none;color:inherit;cursor:pointer;align-items:center;justify-content:center}.x svg{width:18px;height:18px;fill:currentColor}:host([close-button]) .x{display:inline-flex}.x:hover{background:color-mix(in srgb,currentColor 12%,transparent)}`;
  build() {
    this.shadowRoot.innerHTML = `<div class="bar" part="container" role="status" aria-live="polite"><div class="msg" part="message"><slot></slot><span class="m"></span></div><div class="act"><slot name="action"></slot><button class="actbtn" type="button"></button><button class="x" type="button" aria-label="Dismiss">${CLOSE_SVG}</button></div></div>`;
    this._q = []; this.$('.actbtn').addEventListener('click', () => { this.emit('action', { bubbles: true, composed: true }); this._end('action'); }); this.$('.x').addEventListener('click', () => this._end('dismiss'));
    this.addEventListener('click', e => { if (e.composedPath().some(n => n.slot === 'action')) { this.emit('action', { bubbles: true, composed: true }); this._end('action'); } });
    this._pause = () => clearTimeout(this._t); this.$('.bar').addEventListener('pointerenter', this._pause); this.$('.bar').addEventListener('pointerleave', () => this._arm());
  }
  _arm() { clearTimeout(this._t); if (this.open && this.duration > 0) this._t = setTimeout(() => this._end('timeout'), this.duration); }
  /** show('Saved') or show('Deleted', {action:'Undo', duration:5000}) → Promise<'action'|'dismiss'|'timeout'> */
  show(message, o = {}) {
    return new Promise(res => {
      const run = () => { this._res = res; if (message != null) this._p.message = String(message); this._p.actionLabel = o.action || o.actionLabel || ''; if (o.duration != null) this._p.duration = o.duration; this.closeButton = !!o.closeButton; this.open = true; };
      if (this.open) { this._q.push(run); this._end('replaced', true); } else run();
    });
  }
  close(reason) { this._end(reason || 'dismiss'); }
  _end(reason, keepQueue) { if (!this.open) return; clearTimeout(this._t); this.open = false; const r = this._res; this._res = null; this.emit('closed', { bubbles: true, composed: true, detail: { reason } }); r && r(reason); setTimeout(() => { const n = this._q.shift(); n && n(); }, this.quick ? 0 : 320); }
  update() { this.$('.m').textContent = this.message || ''; const b = this.$('.actbtn'); b.textContent = this.actionLabel || ''; if (this.open && !this._was) { this.emit('opened', { bubbles: true, composed: true }); } this._was = this.open; this._arm(); }
}

defineElement('md-snackbar', MdSnackbar);

export { MdSnackbar };

/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-bottom-sheet>

import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { _INTERACTIVE, _reduceMotion } from '../../core/utils.js';

class MdBottomSheet extends MateElement {
  static props = { open: { type: Boolean, reflect: true }, standard: { type: Boolean, reflect: true }, expanded: { type: Boolean, reflect: true }, noDragHandle: { type: Boolean, attribute: 'no-drag-handle', reflect: true }, quick: { type: Boolean, reflect: true }, returnValue: { type: String, attribute: 'return-value' } };
  static styles = css`
:host{display:contents}
.root{position:fixed;inset:0;z-index:var(--md-bottom-sheet-z-index,2400);display:none;pointer-events:none}
.root.show{display:block}:host(:not([standard])) .root.show{pointer-events:auto}
.scrim{position:absolute;inset:0;background:var(--md-bottom-sheet-scrim-color,color-mix(in srgb,var(--md-sys-color-scrim,#000) 32%,transparent));opacity:0;transition:opacity .3s ease}.root.on .scrim{opacity:1}:host([standard]) .scrim{display:none}
.sheet{position:absolute;left:50%;bottom:0;width:min(100%,var(--md-bottom-sheet-max-width,640px));box-sizing:border-box;display:flex;flex-direction:column;pointer-events:auto;outline:none;
height:var(--_h,auto);max-height:calc(100dvh - 24px);background:var(--md-bottom-sheet-container-color,var(--md-sys-color-surface-container-low));color:var(--md-sys-color-on-surface);
border-radius:var(--md-bottom-sheet-container-shape,28px 28px 0 0);box-shadow:var(--md-bottom-sheet-container-shadow,var(--mate-shadow-dialog,0 -4px 24px rgba(0,0,0,.2)));
transform:translate(-50%,100%);transition:transform .45s var(--mate-spring-spatial),height .4s var(--mate-ease-decel)}
.root.on .sheet{transform:translate(-50%,var(--_dy,0px))}.sheet.drag{transition:none!important}.root.leaving .sheet{transition:transform .3s var(--mate-ease-accel),height .4s var(--mate-ease-decel)}
:host([quick]) .sheet,:host([quick]) .scrim{transition:none}
.grab{flex:none;display:flex;justify-content:center;padding:22px 0 14px;cursor:grab;outline:none;touch-action:none}:host([no-drag-handle]) .grab{display:none}
.grab .bar{width:32px;height:4px;border-radius:2px;background:var(--md-bottom-sheet-handle-color,var(--md-sys-color-on-surface-variant));opacity:.4;transition:width .25s var(--mate-spring-fast),opacity .2s}
.grab:hover .bar,.grab:focus-visible .bar{opacity:.7}.sheet.drag .bar{width:44px;opacity:.7}
.content{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 var(--md-bottom-sheet-padding,16px) 16px;font:400 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif)}
:host([no-drag-handle]) .content{padding-top:16px}
@media(prefers-reduced-motion:reduce){.sheet,.scrim{transition:none}}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="root" part="root"><div class="scrim" part="scrim"></div><div class="sheet" part="sheet" role="dialog" tabindex="-1"><div class="grab" part="drag-handle" role="button" tabindex="0" aria-label="Expand or collapse"><span class="bar"></span></div><div class="content" part="content"><slot></slot></div></div></div>';
    this._root = this.$('.root'); this._sheet = this.$('.sheet'); this._content = this.$('.content'); this._shown = false; this._dy = 0;
    this.$('.scrim').addEventListener('click', () => this._cancel());
    this.$('.grab').addEventListener('click', () => { if (!this._dragged) this.expanded = !this.expanded; }); this.$('.grab').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.expanded = !this.expanded; } });
    this._esc = e => { if (e.key === 'Escape' && this.open) { e.stopPropagation(); this._cancel(); } };
    this.addEventListener('click', e => { const el = e.composedPath().find(n => n.hasAttribute && n.hasAttribute('dialog-action')); if (el) this.close(el.getAttribute('dialog-action')); });
    this.addEventListener('submit', e => { const f = e.target; if (f && f.method === 'dialog') { e.preventDefault(); this.close(e.submitter ? (e.submitter.value || '') : ''); } });
    const sh = this._sheet; let d = null;
    sh.addEventListener('pointerdown', e => { if (e.button > 0 || e.composedPath().some(n => n.matches && n.matches(_INTERACTIVE) && !n.classList.contains('grab'))) return; d = { y: e.clientY, t: performance.now(), moved: false, id: e.pointerId, fromGrab: e.composedPath().some(n => n.classList && n.classList.contains('grab')) }; this._dragged = false; });
    sh.addEventListener('pointermove', e => {
      if (!d || d.id !== e.pointerId) return; const dy = e.clientY - d.y;
      if (!d.moved) { if (Math.abs(dy) < 8) return; if (!d.fromGrab && this._content.scrollTop > 0 && dy > 0) { d = null; return; } if (!d.fromGrab && dy < 0 && this.expanded) { d = null; return; } d.moved = true; sh.classList.add('drag'); try { sh.setPointerCapture(d.id); } catch (er) { } }
      this._dy = dy > 0 ? dy : (this.expanded ? 0 : dy * .15); this._root.style.setProperty('--_dy', this._dy + 'px');
    });
    const up = e => {
      if (!d || d.id !== e.pointerId) return; const moved = d.moved, v = this._dy / Math.max(1, performance.now() - d.t); d = null; sh.classList.remove('drag'); if (!moved) return;
      this._dragged = true; setTimeout(() => { this._dragged = false; }, 0); const dy = this._dy; this._dy = 0; this._root.style.setProperty('--_dy', '0px');
      if (dy > 110 || v > .6) { this.expanded ? (this.expanded = false) : this.close('swipe'); } else if ((dy < -30 || v < -.5) && !this.expanded) this.expanded = true;
    };
    sh.addEventListener('pointerup', up); sh.addEventListener('pointercancel', up);
    if (typeof ResizeObserver !== 'undefined') { this._ro = new ResizeObserver(() => { if (this._shown) this._height(); }); this._ro.observe(this._content); }
    window.addEventListener('resize', this._rs = () => { if (this._shown) this._height(); });
  }
  show() { this.open = true; } close(v) { if (v !== undefined) this._p.returnValue = String(v); this.open = false; } toggle() { this.open = !this.open; }
  _cancel() { const ev = this.emit('cancel', { cancelable: true }); if (!ev.defaultPrevented) this.close(); }
  _height() {
    const sh = this._sheet, vh = innerHeight; let h;
    if (this.expanded) h = vh - (parseFloat(getComputedStyle(this).getPropertyValue('--md-bottom-sheet-expanded-gap')) || 72);
    else { const g = this.noDragHandle ? 0 : this.$('.grab').offsetHeight, nat = g + this._content.scrollHeight, cap = Math.min(vh - 24, (parseFloat(getComputedStyle(this).getPropertyValue('--md-bottom-sheet-partial-height')) || vh * .6)); h = Math.min(nat, cap); }
    sh.style.setProperty('--_h', Math.max(120, Math.round(h)) + 'px');
  }
  disconnectedCallback() { document.removeEventListener('keydown', this._esc, true); window.removeEventListener('resize', this._rs); }
  update() {
    this._sheet.setAttribute('aria-modal', String(!this.standard)); if (this._wasExp !== undefined && this._wasExp !== this.expanded) this.emit(this.expanded ? 'expand' : 'collapse', { bubbles: true }); this._wasExp = this.expanded;
    if (this.open && !this._shown) this._show(); else if (!this.open && this._shown) this._hide(); else if (this._shown) this._height();
  }
  _show() {
    this._shown = true; clearTimeout(this._ct); this._prev = document.activeElement; this.emit('open', { bubbles: true, composed: true });
    const r = this._root; r.classList.remove('leaving'); r.classList.add('show'); this._dy = 0; r.style.setProperty('--_dy', '0px'); this._height(); void r.offsetWidth; requestAnimationFrame(() => r.classList.add('on'));
    document.addEventListener('keydown', this._esc, true); if (!this.standard) this._sheet.focus({ preventScroll: true });
    clearTimeout(this._ot); this._ot = setTimeout(() => this.emit('opened', { bubbles: true, composed: true }), this.quick ? 0 : 450);
  }
  _hide() {
    this._shown = false; clearTimeout(this._ot); this.emit('close', { bubbles: true, composed: true }); document.removeEventListener('keydown', this._esc, true);
    const r = this._root; r.classList.add('leaving'); r.classList.remove('on'); r.style.setProperty('--_dy', '0px'); this.expanded = false;
    const fin = () => { r.classList.remove('show', 'leaving'); if (!this.standard && this._prev && this._prev.focus && document.contains(this._prev)) { try { this._prev.focus({ preventScroll: true }); } catch (e) { } } this.emit('closed', { bubbles: true, composed: true }); };
    if (this.quick || _reduceMotion()) fin(); else this._ct = setTimeout(fin, 320);
  }
}

defineElement('md-bottom-sheet', MdBottomSheet);

export { MdBottomSheet };

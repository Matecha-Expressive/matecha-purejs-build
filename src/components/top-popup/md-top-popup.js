/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-top-popup>

import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { _INTERACTIVE, _reduceMotion } from '../../core/utils.js';

class MdTopPopup extends MateElement {
  static props = { open: { type: Boolean, reflect: true }, modal: { type: Boolean, reflect: true }, duration: { type: Number, default: 0 }, noSwipeDismiss: { type: Boolean, attribute: 'no-swipe-dismiss', reflect: true }, quick: { type: Boolean, reflect: true }, returnValue: { type: String, attribute: 'return-value' } };
  static styles = css`
:host{display:contents}
.root{position:fixed;inset:0;z-index:var(--md-top-popup-z-index,2600);display:none;pointer-events:none}
.root.show{display:block}
.scrim{position:absolute;inset:0;background:var(--md-top-popup-scrim-color,color-mix(in srgb,var(--md-sys-color-scrim,#000) 40%,transparent));opacity:0;transition:opacity .25s ease;pointer-events:none}
:host([modal]) .scrim{pointer-events:auto}.root.on .scrim{opacity:1}:host(:not([modal])) .scrim{display:none}
.wrap{position:absolute;top:0;left:0;right:0;display:flex;justify-content:center;pointer-events:none}
.panel{pointer-events:auto;box-sizing:border-box;width:min(100%,var(--md-top-popup-max-width,560px));padding:calc(24px + env(safe-area-inset-top,0px)) 24px 24px;outline:none;
background:var(--md-top-popup-container-color,var(--md-sys-color-surface-container));color:var(--md-top-popup-supporting-text-color,var(--md-sys-color-on-surface-variant));
border-radius:0 0 var(--md-top-popup-container-shape,28px) var(--md-top-popup-container-shape,28px);box-shadow:var(--md-top-popup-container-shadow,var(--mate-shadow-dialog,0 8px 24px rgba(0,0,0,.2)));
transform:translateY(calc(-100% - 32px));transition:transform .45s var(--mate-spring-spatial);touch-action:pan-x;will-change:transform}
.root.on .panel{transform:translateY(var(--_dy,0px))}.panel.drag{transition:none!important}
.root.leaving .panel{transition:transform .3s var(--mate-ease-accel)}
:host([quick]) .panel,:host([quick]) .scrim{transition:none}
.icon{display:none;justify-content:center;margin-bottom:12px;color:var(--md-top-popup-icon-color,var(--md-sys-color-secondary));--md-icon-size:24px}.icon.has{display:flex}
.headline{display:none;margin:0 0 8px;text-align:center;font:500 24px/32px var(--md-ref-typeface-brand,Inter,sans-serif);color:var(--md-top-popup-headline-color,var(--md-sys-color-on-surface))}.headline.has{display:block}
.content{text-align:center;font:400 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif)}
.actions{display:none;justify-content:flex-end;align-items:center;gap:8px;margin-top:20px;flex-wrap:wrap}.actions.has{display:flex}
.actions ::slotted(*){--md-filled-tonal-button-container-color:var(--md-top-popup-action-container-color,var(--md-sys-color-primary));--md-filled-tonal-button-label-text-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-filled-tonal-button-icon-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-filled-tonal-button-hover-state-layer-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-filled-tonal-button-pressed-state-layer-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-text-button-container-color:var(--md-top-popup-action-container-color,var(--md-sys-color-primary));--md-text-button-label-text-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-text-button-icon-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-text-button-hover-state-layer-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-text-button-pressed-state-layer-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-outlined-button-container-color:var(--md-top-popup-action-container-color,var(--md-sys-color-primary));--md-outlined-button-label-text-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-outlined-button-icon-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-outlined-button-hover-state-layer-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-outlined-button-pressed-state-layer-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-elevated-button-container-color:var(--md-top-popup-action-container-color,var(--md-sys-color-primary));--md-elevated-button-label-text-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-elevated-button-icon-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-elevated-button-hover-state-layer-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-elevated-button-pressed-state-layer-color:var(--md-top-popup-action-label-text-color,var(--md-sys-color-on-primary));--md-outlined-button-outline-color:transparent;}
@media(prefers-reduced-motion:reduce){.panel,.scrim{transition:none}}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="root" part="root"><div class="scrim" part="scrim"></div><div class="wrap"><div class="panel" part="container" tabindex="-1"><div class="icon"><slot name="icon"></slot></div><h2 class="headline" part="headline" id="hl"><slot name="headline"></slot></h2><div class="content" part="content"><slot name="content"></slot><slot></slot></div><div class="actions" part="actions"><slot name="actions"></slot></div></div></div></div>';
    this._root = this.$('.root'); this._panel = this.$('.panel'); this._shown = false; this._dy = 0;
    for (const [c, n] of [['.icon', 'icon'], ['.headline', 'headline'], ['.actions', 'actions']]) { const s = this.$(`slot[name=${n}]`), b = this.$(c); const f = () => b.classList.toggle('has', s.assignedNodes().length > 0); s.addEventListener('slotchange', f); f(); }
    this.$('.scrim').addEventListener('click', () => this._cancel());
    this._esc = e => { if (e.key === 'Escape' && this.open) { e.stopPropagation(); this._cancel(); } };
    this.addEventListener('submit', e => { const f = e.target; if (f && f.method === 'dialog') { e.preventDefault(); this.close(e.submitter ? (e.submitter.value || '') : ''); } });
    this.addEventListener('click', e => { const el = e.composedPath().find(n => n.hasAttribute && n.hasAttribute('dialog-action')); if (el) this.close(el.getAttribute('dialog-action')); });
    const p = this._panel; let d = null;
    p.addEventListener('pointerdown', e => { if (this.noSwipeDismiss || e.button > 0 || e.composedPath().some(n => n.matches && n.matches(_INTERACTIVE))) return; d = { y: e.clientY, t: performance.now(), moved: false, id: e.pointerId }; });
    p.addEventListener('pointermove', e => {
      if (!d) return; const dy = Math.min(0, e.clientY - d.y);
      if (!d.moved) { if (dy > -6) return; d.moved = true; p.classList.add('drag'); try { p.setPointerCapture(d.id); } catch (er) { } }
      this._dy = dy; this._root.style.setProperty('--_dy', dy + 'px');
    });
    const up = e => { if (!d) return; const m = d.moved, v = (this._dy) / Math.max(1, performance.now() - d.t); d = null; p.classList.remove('drag'); if (!m) return; if (this._dy < -Math.min(72, p.offsetHeight * .3) || v < -.5) { this.close('swipe'); } else { this._dy = 0; this._root.style.setProperty('--_dy', '0px'); } };
    p.addEventListener('pointerup', up); p.addEventListener('pointercancel', up);
    p.addEventListener('pointerenter', () => clearTimeout(this._at)); p.addEventListener('pointerleave', () => this._arm()); p.addEventListener('focusin', () => clearTimeout(this._at)); p.addEventListener('focusout', () => this._arm());
  }
  show() { this.open = true; } close(v) { if (v !== undefined) this._p.returnValue = String(v); this.open = false; }
  toggle() { this.open = !this.open; }
  _cancel() { const ev = this.emit('cancel', { cancelable: true }); if (!ev.defaultPrevented) this.close(); }
  _arm() { clearTimeout(this._at); if (this.open && this.duration > 0) this._at = setTimeout(() => this.close('timeout'), this.duration); }
  disconnectedCallback() { document.removeEventListener('keydown', this._esc, true); clearTimeout(this._at); }
  update() {
    const modal = this.modal; this._panel.setAttribute('role', modal ? 'dialog' : 'status'); modal ? this._panel.setAttribute('aria-modal', 'true') : this._panel.removeAttribute('aria-modal');
    this.querySelector('[slot=headline]') ? this._panel.setAttribute('aria-labelledby', 'hl') : this._panel.removeAttribute('aria-labelledby');
    if (this.open && !this._shown) this._show(); else if (!this.open && this._shown) this._hide();
  }
  _show() {
    this._shown = true; clearTimeout(this._ct); this._prev = document.activeElement; this.emit('open', { bubbles: true, composed: true });
    const r = this._root; r.classList.remove('leaving'); r.classList.add('show'); this._dy = 0; r.style.setProperty('--_dy', '0px'); void r.offsetWidth;
    requestAnimationFrame(() => r.classList.add('on'));
    document.addEventListener('keydown', this._esc, true); if (this.modal) this._panel.focus({ preventScroll: true });
    const af = this.querySelector('[autofocus]'); if (af && af.focus) af.focus();
    clearTimeout(this._ot); this._ot = setTimeout(() => this.emit('opened', { bubbles: true, composed: true }), this.quick ? 0 : 450); this._arm();
  }
  _hide() {
    this._shown = false; clearTimeout(this._ot); clearTimeout(this._at); this.emit('close', { bubbles: true, composed: true });
    document.removeEventListener('keydown', this._esc, true); const r = this._root; r.classList.add('leaving'); r.classList.remove('on'); r.style.setProperty('--_dy', '0px');
    const fin = () => { r.classList.remove('show', 'leaving'); if (this.modal && this._prev && this._prev.focus && document.contains(this._prev)) { try { this._prev.focus({ preventScroll: true }); } catch (e) { } } this.emit('closed', { bubbles: true, composed: true }); };
    if (this.quick || _reduceMotion()) fin(); else this._ct = setTimeout(fin, 320);
  }
}

defineElement('md-top-popup', MdTopPopup);

export { MdTopPopup };

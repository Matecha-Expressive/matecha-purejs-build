/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-ripple>

import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { _controlOf } from '../../core/utils.js';

class MdRipple extends MateElement {
  static props = { disabled: { type: Boolean, reflect: true } };
  static styles = css`
:host{display:flex;position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none;-webkit-tap-highlight-color:transparent;
--_hover:var(--md-ripple-hover-opacity,.08);--_press:var(--md-ripple-pressed-opacity,.08);--_c:var(--md-ripple-hover-color,var(--md-sys-color-on-surface))}
:host([disabled]){display:none}
.layer{position:absolute;inset:0;border-radius:inherit;background:var(--_c);opacity:0;transition:opacity .15s linear}
.layer.hover{opacity:var(--_hover)}.layer.press{opacity:var(--_press);transition-duration:.05s}
.wave{position:absolute;border-radius:50%;background:radial-gradient(closest-side,var(--md-ripple-pressed-color,var(--_c)) max(calc(100% - 70px),65%),transparent 100%);opacity:0;transform:scale(.2);will-change:transform,opacity}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="layer"></div>';
    this._layer = this.$('.layer'); this._hover = false; this._press = false;
    this._bind = () => {
      const c = _controlOf(this); if (c === this._ctl) return;
      this._unbind(); this._ctl = c; if (!c) return;
      const on = (t, f) => { c.addEventListener(t, f); (this._offs = this._offs || []).push(() => c.removeEventListener(t, f)); };
      on('pointerenter', e => { if (e.pointerType !== 'touch') { this._hover = true; this._sync(); } });
      on('pointerleave', () => { this._hover = false; this._release(); this._sync(); });
      on('pointerdown', e => {
        if (this.disabled || e.button > 0) return; this._start(e);
        const up = () => { this._release(); document.removeEventListener('pointerup', up, true); document.removeEventListener('pointercancel', up, true); };
        document.addEventListener('pointerup', up, true); document.addEventListener('pointercancel', up, true);
      });
      on('pointerup', () => this._release()); on('pointercancel', () => this._release()); on('contextmenu', () => this._release()); on('lostpointercapture', () => this._release());
      on('keydown', e => { if (e.key === 'Enter' || e.key === ' ') this._start(null); });
      on('keyup', () => this._release());
    };
  }
  _unbind() { (this._offs || []).forEach(f => f()); this._offs = []; }
  connected() { }
  connectedCallback() { super.connectedCallback(); this._bind(); }
  disconnectedCallback() { this._unbind(); this._ctl = null; }
  update() { this._bind(); }
  _sync() { this._layer.classList.toggle('hover', this._hover && !this.disabled); this._layer.classList.toggle('press', this._press && !this.disabled); }
  _start(e) {
    /* MateUI HTML has no expanding wave: a press only shows the state layer + the component's own shape/transform effect.
       The wave is opt-in via <md-ripple wave> and is kept small and short. */
    if (!this.hasAttribute('wave')) { this._press = true; this._sync(); return; }
    const r = this.getBoundingClientRect(), size = Math.max(r.width, r.height), x = e ? e.clientX - r.left : r.width / 2, y = e ? e.clientY - r.top : r.height / 2;
    const far = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)), d = Math.min(Math.max(far * 2, size), size * 1.15);
    const w = document.createElement('span'); w.className = 'wave'; w.style.cssText = `width:${d}px;height:${d}px;left:${x - d / 2}px;top:${y - d / 2}px`;
    this.shadowRoot.appendChild(w); this._press = true; this._sync();
    const a = w.animate([{ transform: 'scale(.2)', opacity: 1 }, { transform: 'scale(1)', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.05,.7,.1,1)', fill: 'forwards' });
    (this._waves = this._waves || []).push({ w, a, t: performance.now() });
  }
  _release() {
    this._press = false; this._sync();
    for (const o of (this._waves || [])) {
      if (o.done) continue; o.done = true;
      const go = () => { const f = o.w.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: 'linear', fill: 'forwards' }); f.onfinish = () => o.w.remove(); };
      o.a.finished.then(go, go);
    }
    this._waves = (this._waves || []).filter(o => !o.done);
  }
}

defineElement('md-ripple', MdRipple);

export { MdRipple };

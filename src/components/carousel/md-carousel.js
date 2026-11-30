/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-carousel-item> <md-carousel>

import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { _reduceMotion } from '../../core/utils.js';

class MdCarouselItem extends MateElement {
  static props = { label: { type: String } };
  static styles = css`
:host{position:absolute;top:0;left:0;height:100%;display:block;box-sizing:border-box;will-change:transform,width;-webkit-user-select:none;user-select:none;outline:none}
.it{position:relative;width:100%;height:100%;overflow:hidden;border-radius:var(--md-carousel-item-shape,28px);background:var(--md-carousel-item-container-color,var(--md-sys-color-surface-container-high));color:var(--md-sys-color-on-surface);transition:border-radius .32s cubic-bezier(.2,0,0,1),transform .3s var(--mate-ease-decel)}
.it.hold{border-radius:var(--md-carousel-item-pressed-shape,20px)}
::slotted(img),::slotted(picture),::slotted(video){display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-user-drag:none}
::slotted(:not(img):not(picture):not(video)){box-sizing:border-box;width:100%;height:100%}`;
  build() { this.shadowRoot.innerHTML = '<div class="it" part="item"><slot></slot></div>'; this.bindHold(this.$('.it')); this.setAttribute('role', 'group'); this.setAttribute('aria-roledescription', 'slide'); }
}

defineElement('md-carousel-item', MdCarouselItem);

class MdCarousel extends MateElement {
  static props = { variant: { type: String, reflect: true, default: 'multi-browse' }, activeIndex: { type: Number, attribute: 'active-index', reflect: true, default: 0 }, itemWidth: { type: Number, attribute: 'item-width', default: 200 }, gap: { type: Number, default: 8 } };
  static styles = css`
:host{display:block;position:relative;overflow:hidden;height:var(--md-carousel-height,240px);touch-action:pan-y;outline:none;-webkit-user-select:none;user-select:none}
.track{position:absolute;inset:0}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="track" part="track" role="group" aria-roledescription="carousel"><slot></slot></div>';
    this._p0 = 0; this._W = 0; this._raf = 0; this._d = null; this.setAttribute('tabindex', '0');
    this.$('slot').addEventListener('slotchange', () => { this._clampIdx(); this._render(); });
    if (typeof ResizeObserver !== 'undefined') { this._ro = new ResizeObserver(() => { this._W = this.clientWidth; this._render(); }); this._ro.observe(this); }
    this.addEventListener('pointerdown', e => { if (e.button > 0) return; this._stop(); this._d = { x0: e.clientX, y0: e.clientY, p: this._p0, t: performance.now(), lx: e.clientX, lt: performance.now(), v: 0, moved: false, id: e.pointerId }; });
    this.addEventListener('pointermove', e => {
      const d = this._d; if (!d || d.id !== e.pointerId) return; const dx = e.clientX - d.x0;
      if (!d.moved) { if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - d.y0)) return; d.moved = true; try { this.setPointerCapture(d.id); } catch (er) { } }
      const now = performance.now(); d.v = (e.clientX - d.lx) / Math.max(1, now - d.lt); d.lx = e.clientX; d.lt = now;
      this._p0 = Math.min(this.items.length - 1, Math.max(0, d.p - dx / this._pitch())); this._render();
    });
    const up = e => {
      const d = this._d; if (!d || d.id !== e.pointerId) return; this._d = null;
      if (d.moved) { this._swallow = true; setTimeout(() => { this._swallow = false; }, 0); const tgt = Math.round(Math.min(this.items.length - 1, Math.max(0, this._p0 - d.v * 180 / this._pitch()))); this._go(tgt, true); }
    };
    this.addEventListener('pointerup', up); this.addEventListener('pointercancel', up);
    this.addEventListener('click', e => { if (this._swallow) { e.stopPropagation(); e.preventDefault(); return; } const it = this.items.find(i => i === e.target || i.contains(e.target)); if (it) { const i = this.items.indexOf(it); if (this.variant !== 'full-screen' && Math.abs(i - Math.round(this._p0)) >= 1 && !(this.variant === 'uncontained')) this._go(i, true); } }, true);
    this.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); this.next(); } else if (e.key === 'ArrowLeft') { e.preventDefault(); this.prev(); } else if (e.key === 'Home') { e.preventDefault(); this._go(0, true); } else if (e.key === 'End') { e.preventDefault(); this._go(this.items.length - 1, true); } });
    this.addEventListener('wheel', e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); if (this._wl) return; this._wl = true; setTimeout(() => { this._wl = false; }, 280); e.deltaX > 0 ? this.next() : this.prev(); }, { passive: false });
  }
  get items() { return Array.from(this.children).filter(c => c instanceof MdCarouselItem); }
  _pitch() { const W = this._W || this.clientWidth || 1; return Math.max(40, (this.variant === 'uncontained' ? this.itemWidth : this.variant === 'full-screen' ? W : this._lms(W)[0]) + this.gap); }
  _lms(W) { if (this.variant === 'hero') { const S = Math.max(40, W * .12); return [W - S - this.gap, S, 0]; } return [W * .5, W * .3, W * .15]; }
  _bp() {
    const W = this._W || this.clientWidth, v = this.variant;
    if (v === 'full-screen') return [[-1, 0], [0, W], [1, W]]; if (v === 'uncontained') return [[-1, 0], [0, this.itemWidth], [50, this.itemWidth]];
    const [L, M, S] = this._lms(W); return v === 'hero' ? [[-1, 0], [0, L], [1, S], [2, 0]] : [[-1, 0], [0, L], [1, M], [2, S], [3, 0]];
  }
  _size(d, bp) { if (d <= bp[0][0]) return 0; for (let k = 1; k < bp.length; k++) { if (d <= bp[k][0]) { const [d0, s0] = bp[k - 1], [d1, s1] = bp[k]; return s0 + (s1 - s0) * (d - d0) / (d1 - d0); } } return bp[bp.length - 1][1]; }
  _render() {
    const items = this.items, bp = this._bp(); if (!this._W) this._W = this.clientWidth; let x = 0;
    items.forEach((it, i) => { const w = Math.max(0, this._size(i - this._p0, bp)); it.style.width = w + 'px'; it.style.transform = `translateX(${x}px)`; it.style.visibility = w < 1 ? 'hidden' : 'visible'; x += w + (w > 0.5 ? this.gap : 0); it.setAttribute('aria-hidden', String(w < 1)); });
  }
  _clampIdx() { const n = this.items.length; if (n) { this._p0 = Math.min(n - 1, Math.max(0, this._p0)); } }
  _stop() { cancelAnimationFrame(this._raf); this._raf = 0; }
  _go(i, user) {
    const n = this.items.length; if (!n) return; i = Math.min(n - 1, Math.max(0, i)); const from = this._p0, to = i; this._stop();
    const changed = i !== this._idx; this._idx = i; if (this.activeIndex !== i) { this.activeIndex = i; }
    if (changed && user) this.emit('change', { bubbles: true, detail: { index: i } });
    if (this.matches(':focus-within') === false) { /* keep focus behaviour native */ }
    if (_reduceMotion() || Math.abs(from - to) < .001) { this._p0 = to; this._render(); return; }
    const t0 = performance.now(), dur = 420, ease = t => 1 - Math.pow(1 - t, 4);
    const step = now => { const k = Math.min(1, (now - t0) / dur); this._p0 = from + (to - from) * ease(k); this._render(); if (k < 1) this._raf = requestAnimationFrame(step); else this._raf = 0; };
    this._raf = requestAnimationFrame(step);
  }
  next() { this._go(Math.round(this._p0) + 1, true); } prev() { this._go(Math.round(this._p0) - 1, true); } scrollToIndex(i) { this._go(i, true); }
  update() { if (this._idx !== this.activeIndex && !this._d) { this._idx = this.activeIndex; this._go(this.activeIndex, false); } this._render(); }
}

defineElement('md-carousel', MdCarousel);

export { MdCarousel, MdCarouselItem };

/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-pull-to-refresh>

import '../loading-indicator/md-loading-indicator.js';
import '../progress/md-progress.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';

class MdPullToRefresh extends MateElement {
  static props = { refreshing: { type: Boolean, reflect: true }, threshold: { type: Number, default: 72 }, variant: { type: String, reflect: true, default: 'expressive' }, disabled: { type: Boolean, reflect: true } };
  static styles = css`
:host{display:block;position:relative;overflow:hidden;min-height:96px;--_e:.4s cubic-bezier(.05,.7,.1,1)}
.scroller{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior-y:contain;-webkit-overflow-scrolling:touch}
.scroller.pulling{user-select:none;-webkit-user-select:none}
.content{min-height:100%;transform:translateY(var(--_p,0px));transition:transform var(--_t,0s);will-change:transform}
.indicator{position:absolute;top:0;left:50%;z-index:2;width:var(--_is,48px);height:var(--_is,48px);margin-left:calc(var(--_is,48px)/-2);display:flex;align-items:center;justify-content:center;border-radius:50%;pointer-events:none;
transform:translateY(calc(var(--_p,0px)/2 - var(--_is,48px)/2)) scale(var(--_s,0));opacity:var(--_o,0);transition:transform var(--_t,0s),opacity var(--_t,0s)}
:host([variant=classic]) .indicator{--_is:40px;background:var(--md-pull-to-refresh-container-color,var(--md-sys-color-surface-container-high));box-shadow:var(--md-pull-to-refresh-container-shadow,0 1px 4px rgba(0,0,0,.2))}
.exp,.cls{display:none;align-items:center;justify-content:center}
:host(:not([variant=classic])) .exp{display:flex}:host([variant=classic]) .cls{display:flex;transform:rotate(var(--_r,0deg))}
md-circular-progress{--md-circular-progress-size:24px;--md-circular-progress-active-indicator-color:var(--md-pull-to-refresh-indicator-color,var(--md-sys-color-on-surface));--md-circular-progress-track-color:transparent}
md-loading-indicator{--md-loading-indicator-size:48px}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="indicator" part="indicator" aria-hidden="true"><span class="exp"></span><span class="cls"><md-circular-progress max="1"></md-circular-progress></span></div><div class="scroller" part="scroller"><div class="content" part="content"><slot></slot></div></div>';
    this._sc = this.$('.scroller'); this._exp = this.$('.exp'); this._ci = this.$('md-circular-progress'); this._pull = 0; this._d = null;
    const sc = this._sc;
    sc.addEventListener('touchstart', e => { if (this.disabled || this.refreshing || sc.scrollTop > 0) { this._d = null; return; } this._d = { y: e.touches[0].clientY, active: false }; }, { passive: true });
    sc.addEventListener('touchmove', e => {
      const d = this._d; if (!d) return; const dy = e.touches[0].clientY - d.y;
      if (!d.active) { if (dy > 6 && sc.scrollTop <= 0) d.active = true; else { if (dy < -4) this._d = null; return; } }
      if (e.cancelable) e.preventDefault(); this._move(dy);
    }, { passive: false });
    sc.addEventListener('touchend', () => this._end()); sc.addEventListener('touchcancel', () => this._end());
    sc.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button > 0 || this.disabled || this.refreshing || sc.scrollTop > 0) return; this._d = { y: e.clientY, active: false, mouse: true }; });
    this._wm = e => { const d = this._d; if (!d || !d.mouse) return; const dy = e.clientY - d.y; if (!d.active) { if (dy > 6) d.active = true; else return; } this._move(dy); };
    this._wu = () => { if (this._d && this._d.mouse) this._end(); };
  }
  connectedCallback() { super.connectedCallback(); window.addEventListener('pointermove', this._wm); window.addEventListener('pointerup', this._wu); window.addEventListener('pointercancel', this._wu); }
  disconnectedCallback() { window.removeEventListener('pointermove', this._wm); window.removeEventListener('pointerup', this._wu); window.removeEventListener('pointercancel', this._wu); }
  get scroller() { return this._sc; }
  _show(on) { if (on && !this._exp.firstChild) this._exp.innerHTML = '<md-loading-indicator contained></md-loading-indicator>'; else if (!on) this._exp.innerHTML = ''; }
  _set(p, s, o, t) { const st = this.style; st.setProperty('--_p', p + 'px'); st.setProperty('--_s', s); st.setProperty('--_o', o); st.setProperty('--_t', t); }
  _move(dy) {
    const cap = this.threshold * 1.6, p = cap * Math.tanh(dy * .6 / cap); this._pull = p; this._sc.classList.add('pulling');
    this._show(true); const k = Math.min(1, p / (this.threshold * .6));
    this._set(p, k, k, '0s'); this.style.setProperty('--_r', (p * 3) + 'deg'); this._ci.indeterminate = false; this._ci.value = Math.min(.9, p / this.threshold);
    if (!this._armed && p >= this.threshold * .85) { this._armed = true; this.emit('pull-ready', { bubbles: true }); } else if (p < this.threshold * .85) this._armed = false;
  }
  _end() {
    const d = this._d; this._d = null; if (!d || !d.active) return; this._sc.classList.remove('pulling');
    if (this._pull >= this.threshold * .85) this._start(); else this._settle();
  }
  _start() {
    const ev = this.emit('refresh', { bubbles: true, composed: true, cancelable: true, detail: { done: () => { this.refreshing = false; } } });
    if (ev.defaultPrevented) { this._settle(); return; } this.refreshing = true;
  }
  refresh() { if (!this.refreshing) { this._pull = this.threshold; this._start(); } }
  done() { this.refreshing = false; }
  _settle() { this._pull = 0; this._armed = false; this._set(0, 0, 0, 'var(--_e)'); clearTimeout(this._ht); this._ht = setTimeout(() => { if (!this.refreshing && !this._d) this._show(false); }, 420); }
  update() {
    if (this.refreshing) { clearTimeout(this._ht); this._show(true); const rest = this.threshold * .9; this._pull = rest; this._set(rest, 1, 1, 'var(--_e)'); this._ci.indeterminate = true; this.setAttribute('aria-busy', 'true'); }
    else { this.removeAttribute('aria-busy'); if (!this._d) { this._ci.indeterminate = false; this._ci.value = 0; this._settle(); } }
  }
}

defineElement('md-pull-to-refresh', MdPullToRefresh);

export { MdPullToRefresh };

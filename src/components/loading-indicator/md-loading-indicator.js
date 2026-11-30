/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-loading-indicator>

import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { _reduceMotion, _ticker } from '../../core/utils.js';

/* ---- Loading indicator (HTML xLoad: morphing lobed shapes + rotation) ---- */
class MdLoadingIndicator extends MateElement {
  static props = { contained: { type: Boolean, reflect: true } };
  static styles = css`
:host{display:inline-flex;align-items:center;justify-content:center;vertical-align:top;width:var(--md-loading-indicator-size,48px);height:var(--md-loading-indicator-size,48px);border-radius:50%;box-sizing:border-box;--_f:var(--md-loading-indicator-active-indicator-color,var(--md-sys-color-primary))}
:host([contained]){background:var(--md-loading-indicator-container-color,var(--md-sys-color-floating,var(--md-sys-color-primary-container)));--_f:var(--md-loading-indicator-contained-active-indicator-color,var(--md-sys-color-on-floating,var(--md-sys-color-on-primary-container)));padding:calc(var(--md-loading-indicator-size,48px)*.14)}
svg{display:block;width:100%;height:100%;overflow:visible}path{fill:var(--_f)}`;
  /* Measured from the Material reference animation: 7 shapes (lobes / relative amplitude), 667 ms per shape (4.67 s loop),
     ~139° of rotation per shape.  Within one shape the rotation is fast while it morphs (~330°/s), slow in the middle (~45°/s)
     and fast again right before the next morph (~370°/s); the morph itself is a quick spring (~0.2 s) with a slight overshoot. */
  static SH = [[10, .12], [9, .045], [5, .075], [2, .10], [8, .08], [4, .115], [2, .18]];
  static T = 667; static ROT = 139;
  static _g = (() => {
    const X = [0, .25, .5, .75, 1], Y = [0, .39, .45, .55, 1], n = 4, d = [], m = [];
    for (let i = 0; i < n; i++) d.push((Y[i + 1] - Y[i]) / (X[i + 1] - X[i]));
    m[0] = d[0]; m[n] = d[n - 1]; for (let i = 1; i < n; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
    return u => { u = Math.min(1, Math.max(0, u)); const i = Math.min(n - 1, Math.floor(u / .25)), h = .25, t = (u - X[i]) / h, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * Y[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * Y[i + 1] + (t3 - t2) * h * m[i + 1]; };
  })();
  build() { this.shadowRoot.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><path/></svg>'; this._path = this.$('path'); this.setAttribute('role', 'progressbar'); this._f = (ph, t) => this._draw(t); }
  connectedCallback() { super.connectedCallback(); if (!_reduceMotion()) _ticker.add(this._f); this._draw(performance.now()); }
  disconnectedCallback() { _ticker.del(this._f); }
  _draw(t) {
    const C = MdLoadingIndicator, SH = C.SH, n = SH.length, seg = Math.floor(t / C.T), u = (t % C.T) / C.T, from = SH[(seg + n - 1) % n], to = SH[seg % n];
    const mu = Math.min(1, u / .3), c1 = 1.1, e = 1 + (c1 + 1) * Math.pow(mu - 1, 3) + c1 * Math.pow(mu - 1, 2);
    const rot = (seg + C._g(u)) * C.ROT * Math.PI / 180, R = 15 * (1 + .045 * Math.sin(Math.PI * Math.min(1, u / .35)));
    let d = ''; for (let i = 0; i <= 120; i++) { const th = i / 120 * Math.PI * 2, r = R * (1 + (1 - e) * from[1] * Math.cos(from[0] * th) + e * to[1] * Math.cos(to[0] * th)); d += (i ? 'L' : 'M') + (24 + Math.cos(th + rot) * r).toFixed(2) + ' ' + (24 + Math.sin(th + rot) * r).toFixed(2); }
    this._path.setAttribute('d', d + 'Z');
  }
}

defineElement('md-loading-indicator', MdLoadingIndicator);

export { MdLoadingIndicator };

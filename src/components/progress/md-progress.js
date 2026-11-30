/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-linear-progress> <md-circular-progress>

import { MateElement, copyAria, css, defineElement } from '../../core/mate-element.js';
import { _reduceMotion, _ticker } from '../../core/utils.js';

const _clamp01 = v => Math.min(1, Math.max(0, v));

const _easeInOut = e => e < .5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2;

const _easeOut = e => 1 - Math.pow(1 - e, 3);

const _wavyLine = (x0, x1, cy, amp, f, ph) => {
  if (x1 <= x0 + 2) return `M ${x0.toFixed(2)} ${cy} L ${(x0 + 2).toFixed(2)} ${cy}`;
  let d = '';
  for (let x = x0; x <= x1; x += 2) {
    const env = Math.min(1, (x - x0) / 8, (x1 - x) / 8);
    const y = cy + Math.sin(x * f - ph) * amp * env;
    d += (x === x0 ? 'M ' : ' L ') + `${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d + ` L ${x1.toFixed(2)} ${cy}`;
};

const _wavyArc = (cx, cy, baseR, startDeg, sweepDeg, waves, amp, ph) => {
  let d = ''; const steps = Math.max(32, Math.ceil(Math.abs(sweepDeg) / 3));
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, rad = ((startDeg + sweepDeg * t) * Math.PI) / 180;
    const env = amp > 0 ? Math.sin(t * Math.PI) : 0;
    const r = baseR + Math.sin(t * Math.PI * 2 * waves - ph) * amp * env;
    d += (i === 0 ? 'M ' : ' L ') + `${(cx + Math.cos(rad) * r).toFixed(2)} ${(cy + Math.sin(rad) * r).toFixed(2)}`;
  }
  return d;
};

const _FOUR = ['var(--md-sys-color-primary)', 'var(--md-sys-color-primary-container)', 'var(--md-sys-color-tertiary)', 'var(--md-sys-color-tertiary-container)'];

const _fourColor = (n, i) => `var(--md-${n}-progress-four-color-index-${i},${_FOUR[i]})`;

class MdProgressBase extends MateElement {
  static ariaAttrs = ['aria-label', 'aria-labelledby', 'aria-describedby'];
  static props = {
    value: { type: Number, reflect: true, default: 0 }, max: { type: Number, reflect: true, default: 1 },
    indeterminate: { type: Boolean, reflect: true }, fourColor: { type: Boolean, attribute: 'four-color', reflect: true },
    wavy: { type: Boolean, reflect: true }, thick: { type: Boolean, reflect: true }
  };
  static get observedAttributes() { return [...super.observedAttributes, ...MdProgressBase.ariaAttrs]; }
  attributeChangedCallback(n, o, v) { if (n.startsWith('aria-')) { this._ariaDirty = true; this._schedule(); return; } super.attributeChangedCallback(n, o, v); }
  get _frac() { const m = this.max || 1; return _clamp01(this.value / m); }
  _animated() { return (this.indeterminate || this.wavy) && !_reduceMotion(); }
  _sync() {
    if (!this._frame) this._frame = (ph, t) => this._draw(ph, t);
    if (this._animated() && this.isConnected) _ticker.add(this._frame); else _ticker.del(this._frame);
    this._draw(_ticker.phase, performance.now());
  }
  connectedCallback() { super.connectedCallback(); this._sync(); }
  disconnectedCallback() { if (this._frame) _ticker.del(this._frame); }
  _aria() {
    const p = this._root; if (!p) return;
    p.setAttribute('role', 'progressbar'); p.setAttribute('aria-valuemin', '0'); p.setAttribute('aria-valuemax', String(this.max));
    if (this.indeterminate) p.removeAttribute('aria-valuenow'); else p.setAttribute('aria-valuenow', String(this.value));
    if (this._ariaDirty) { p.removeAttribute('aria-label'); copyAria(this, p); this._ariaDirty = false; }
  }
}

class MdLinearProgress extends MdProgressBase {
  static props = { buffer: { type: Number, reflect: true, default: 0 } };
  static styles = css`
:host{display:flex;position:relative;width:100%;min-width:80px;overflow:visible;
--_pc:var(--md-linear-progress-active-indicator-color,var(--md-sys-color-primary));--_tc:var(--md-linear-progress-track-color,var(--md-sys-color-primary-container));--_bc:var(--md-linear-progress-buffer-color,color-mix(in srgb,var(--md-sys-color-primary) 35%,transparent))}
.progress{position:relative;width:100%;overflow:visible}
svg{display:block;width:100%;overflow:visible}
line,path{fill:none;stroke-linecap:round}
.track{stroke:var(--_tc)}.buf{stroke:var(--_bc)}.act{stroke:var(--_pc)}.dot{fill:var(--_pc)}
:host([indeterminate]) .dot{display:none}
@media(forced-colors:active){.track{stroke:CanvasText;opacity:.4}.act{stroke:Highlight}}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="progress" part="progress"><svg><line class="track"/><line class="buf"/><path class="act"/><circle class="dot"/></svg></div>';
    this._root = this.$('.progress'); this._svg = this.$('svg'); this._track = this.$('.track'); this._buf = this.$('.buf'); this._act = this.$('.act'); this._dot = this.$('.dot');
    this._w = 240; this._ariaDirty = true;
    if (typeof ResizeObserver !== 'undefined') { this._ro = new ResizeObserver(() => { const w = this.clientWidth; if (w && w !== this._w) { this._w = w; this._draw(_ticker.phase, performance.now()); } }); this._ro.observe(this); }
  }
  update() { this._aria(); this._sync(); }
  _draw(ph, t) {
    if (!this._svg) return;
    const W = this.clientWidth || this._w || 240, sw = this.thick ? 8 : 4, wavy = this.wavy && !_reduceMotion() || (this.wavy && _reduceMotion());
    const H = wavy ? Math.max(20, sw + 12) : sw, cy = H / 2, pad = sw / 2, xs = pad, xe = Math.max(xs + 1, W - pad);
    const s = this._svg; s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.setAttribute('height', H);
    for (const l of [this._track, this._buf]) { l.setAttribute('y1', cy); l.setAttribute('y2', cy); l.setAttribute('stroke-width', sw); }
    this._act.setAttribute('stroke-width', sw);
    const amp = this.thick ? 2.6 : 2.4, freq = this.thick ? .22 : .24, gap = Math.max(8, sw + 2);
    const path = (a, b) => wavy ? _wavyLine(a, b, cy, amp, freq, this._ph(ph)) : `M ${a.toFixed(2)} ${cy} L ${Math.max(b, a + .01).toFixed(2)} ${cy}`;
    this._buf.setAttribute('x1', xs); this._buf.setAttribute('x2', xs); this._buf.style.display = 'none';
    let a, b, color = null;
    if (this.indeterminate) {
      const T = 2000, p = (t % T) / T, head = _easeOut(_clamp01(p / .72)), tail = p < .28 ? 0 : _easeInOut(_clamp01((p - .28) / .72));
      a = xs + (xe - xs) * tail; b = xs + (xe - xs) * Math.max(head, tail + .02);
      this._track.setAttribute('x1', xs); this._track.setAttribute('x2', xe);
      if (this.fourColor) color = _fourColor('linear', Math.floor(t / T) % 4);
    } else {
      const f = this._frac; a = xs; b = xs + (xe - xs) * f;
      this._track.setAttribute('x1', wavy ? Math.min(xe, b + gap) : xs); this._track.setAttribute('x2', xe);
      const bf = _clamp01((this.buffer || 0) / (this.max || 1));
      if (bf > 0) { this._buf.style.display = ''; this._buf.setAttribute('x1', xs); this._buf.setAttribute('x2', xs + (xe - xs) * bf); }
      this._track.style.display = (wavy && b + gap >= xe) ? 'none' : '';
    }
    if (this.indeterminate) this._track.style.display = '';
    this._act.setAttribute('d', path(a, b)); this._act.style.stroke = color || '';
    this._dot.setAttribute('cx', xe); this._dot.setAttribute('cy', cy); this._dot.setAttribute('r', Math.min(2.2, sw / 2 - .4));
    this._dot.style.fill = color || '';
  }
  _ph(ph) { return this.wavy && _reduceMotion() ? 0 : ph; }
}

defineElement('md-linear-progress', MdLinearProgress);

class MdCircularProgress extends MdProgressBase {
  static styles = css`
:host{display:inline-flex;vertical-align:top;position:relative;width:var(--md-circular-progress-size,48px);height:var(--md-circular-progress-size,48px);
--_pc:var(--md-circular-progress-active-indicator-color,var(--md-sys-color-primary));--_tc:var(--md-circular-progress-track-color,var(--md-sys-color-primary-container))}
.progress{position:absolute;inset:0}
svg{display:block;width:100%;height:100%;overflow:visible}
circle,path{fill:none;stroke-linecap:round}
.track{stroke:var(--_tc)}.act{stroke:var(--_pc)}
@media(forced-colors:active){.track{stroke:CanvasText;opacity:.4}.act{stroke:Highlight}}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="progress" part="progress"><svg viewBox="0 0 48 48"><circle class="track" cx="24" cy="24" r="18"/><path class="act"/></svg></div>';
    this._root = this.$('.progress'); this._track = this.$('.track'); this._act = this.$('.act'); this._ariaDirty = true;
  }
  update() { this._aria(); this._sync(); }
  _draw(ph, t) {
    if (!this._act) return;
    const sw = this.thick ? 6.5 : 3.5, wavy = this.wavy, waves = 4, amp = this.thick ? 2.2 : 2.1, wph = wavy && _reduceMotion() ? 0 : ph;
    this._track.setAttribute('stroke-width', sw); this._act.setAttribute('stroke-width', sw);
    let start, sweep, color = null;
    if (this.indeterminate) {
      start = -90 + ((ph * 18) % 360); sweep = 70 + 140 * (.5 + .5 * Math.sin(ph * .55));
      if (this.fourColor) color = _fourColor('circular', Math.floor(ph / 9) % 4);
    } else { start = -90; sweep = Math.max(.5, this._frac * 360); }
    let d = _wavyArc(24, 24, 18, start, Math.min(sweep, 359.9), wavy ? waves : 0, wavy ? amp : 0, wph);
    this._act.setAttribute('d', d); this._act.style.stroke = color || '';
  }
}

defineElement('md-circular-progress', MdCircularProgress);

export { MdCircularProgress, MdLinearProgress, MdProgressBase };

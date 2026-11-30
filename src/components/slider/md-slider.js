/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-slider>

import { MdFormControl } from '../../core/form-control.js';
import { css, defineElement } from '../../core/mate-element.js';
import { _kbModality } from '../../core/utils.js';

/* ---- Slider ---- HTML: 36px high, 16px track, 4x32 detached handle pill (6x36 pressed), 4px gap (6px pressed), 4px tick dots */
class MdSlider extends MdFormControl {
  static props = {
    min: { type: Number, default: 0, reflect: true }, max: { type: Number, default: 100, reflect: true }, value: { type: Number, default: 50 },
    valueStart: { type: Number, attribute: 'value-start', default: NaN }, valueEnd: { type: Number, attribute: 'value-end', default: NaN },
    valueLabel: { type: String, attribute: 'value-label' }, valueLabelStart: { type: String, attribute: 'value-label-start' }, valueLabelEnd: { type: String, attribute: 'value-label-end' },
    ariaLabelStart: { type: String, attribute: 'aria-label-start' }, ariaValueTextStart: { type: String, attribute: 'aria-valuetext-start' }, ariaLabelEnd: { type: String, attribute: 'aria-label-end' }, ariaValueTextEnd: { type: String, attribute: 'aria-valuetext-end' },
    step: { type: Number, default: 1, reflect: true }, ticks: { type: Boolean, reflect: true }, labeled: { type: Boolean, reflect: true }, range: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true }, required: { type: Boolean, reflect: true }, name: { type: String, reflect: true },
    nameStart: { type: String, attribute: 'name-start' }, nameEnd: { type: String, attribute: 'name-end' },
    size: { type: String, reflect: true }, vertical: { type: Boolean, reflect: true }, trackHeight: { type: Number, attribute: 'track-height', default: 0 },
    iconPosition: { type: String, attribute: 'icon-position', reflect: true }, hasIcon: { type: Boolean, attribute: 'has-icon', reflect: true },
    wavy: { type: Boolean, reflect: true }, centered: { type: Boolean, reflect: true }, origin: { type: Number, default: NaN }
  };
  static styles = css`
:host{display:inline-flex;vertical-align:top;position:relative;min-width:200px;flex:1 1 auto;height:var(--_sh);outline:none;-webkit-tap-highlight-color:transparent;touch-action:none;
--_a:var(--md-slider-active-track-color,var(--md-sys-color-primary));--_i:var(--md-slider-inactive-track-color,var(--md-sys-color-primary-container));--_h:var(--md-slider-handle-color,var(--md-sys-color-primary));
--_tw:16px;--_gx:6px;--_th:var(--_thx,var(--md-slider-track-height,var(--md-slider-active-track-height,var(--_thsz,16px))));--_hh:max(calc(var(--_th) + 16px),32px);--_sh:calc(var(--_hh) + 4px);--_ro:min(calc(var(--_th)/2),max(8px,calc(var(--_th)*.3)))}
:host([size=xxs]){--_thsz:4px}:host([size=xs]){--_thsz:16px}:host([size=s]){--_thsz:24px}:host([size=m]){--_thsz:40px}:host([size=l]){--_thsz:56px}:host([size=xl]){--_thsz:96px}
:host([disabled]){pointer-events:none;--_a:color-mix(in srgb,var(--md-sys-color-on-surface) 38%,transparent);--_i:color-mix(in srgb,var(--md-sys-color-on-surface) 12%,transparent);--_h:color-mix(in srgb,var(--md-sys-color-on-surface) 38%,transparent)}
.slider{position:relative;flex:1;height:100%;--f0:0;--f1:.5}
.slider.dragging{--_gx:9px}
.track{position:absolute;inset:0}
.seg{position:absolute;top:50%;height:var(--_th);margin-top:calc(var(--_th)/-2);overflow:hidden;transition:height .25s var(--mate-spring-fast),border-radius .25s var(--mate-spring-fast)}
.x1{--X:calc(var(--_tw)/2 + var(--f1)*(100% - var(--_tw)))}
.slider{--X1:calc(var(--_tw)/2 + var(--f1)*(100% - var(--_tw)));--X0:calc(var(--_tw)/2 + var(--f0)*(100% - var(--_tw)));--Xh:var(--X1)}
.active{background:var(--_a);left:0;width:max(0px,calc(var(--X1) - var(--_gx)));border-radius:var(--_ro) 2px 2px var(--_ro)}
.slider.range .active{left:calc(var(--X0) + var(--_gx));width:max(0px,calc(var(--X1) - var(--X0) - 2*var(--_gx)));border-radius:2px}
.inactive.r{background:var(--_i);left:calc(var(--X1) + var(--_gx));right:0;border-radius:2px var(--_ro) var(--_ro) 2px}
.inactive.l{background:var(--_i);left:0;width:max(0px,calc(var(--X0) - var(--_gx)));border-radius:var(--_ro) 2px 2px var(--_ro);display:none}
.slider.range .inactive.l{display:block}
.enddot{position:absolute;right:6px;top:50%;width:4px;height:4px;margin-top:-2px;border-radius:50%;background:var(--md-sys-color-on-surface-variant);pointer-events:none;transition:opacity .15s}
.ticks{position:absolute;inset:0;pointer-events:none}
.tick{position:absolute;top:50%;width:4px;height:4px;margin:-2px 0 0 -2px;border-radius:50%;background:var(--md-sys-color-on-primary-container);transition:background-color .15s ease,opacity .15s}
.tick.passed{background:var(--md-sys-color-on-primary)}.tick.hide{opacity:0}
.handle{position:absolute;top:50%;left:var(--Xh);width:4px;height:var(--_hh);margin:calc(var(--_hh)/-2) 0 0 -2px;border-radius:2px;background:var(--_h);
transition:width .28s var(--mate-spring-fast),height .28s var(--mate-spring-fast),border-radius .28s var(--mate-spring-fast),margin .28s var(--mate-spring-fast)}
.handle.s{left:var(--X0);display:none}.slider.range .handle.s{display:block}
.slider.dragging .handle{width:6px;height:calc(var(--_hh) + 4px);margin:calc((var(--_hh) + 4px)/-2) 0 0 -3px;border-radius:3px}
.label{position:absolute;left:50%;bottom:calc(100% + 10px);min-width:28px;height:28px;padding:0 10px;border-radius:14px;background:var(--md-sys-color-inverse-surface);color:var(--md-sys-color-inverse-on-surface);display:flex;align-items:center;justify-content:center;font:500 12px/16px var(--md-ref-typeface-plain,Inter,sans-serif);
transform:translateX(-50%) scale(.4);transform-origin:50% 100%;opacity:0;pointer-events:none;transition:transform .32s var(--mate-spring-fast),opacity .15s;white-space:nowrap}
:host(:not([labeled])) .label{display:none}
.slider.dragging .label,.slider.kfocus .label{transform:translateX(-50%) scale(1);opacity:1}
.in{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;opacity:0;cursor:pointer;-webkit-appearance:none;appearance:none;background:transparent;z-index:1}
.in::-webkit-slider-runnable-track{height:var(--_sh);-webkit-appearance:none}.in::-webkit-slider-thumb{-webkit-appearance:none;width:var(--_tw);height:var(--_sh);opacity:0}
.in::-moz-range-thumb{width:var(--_tw);height:var(--_sh);opacity:0;border:0}.in::-moz-range-track{background:transparent}
.slider.range .in{pointer-events:none}.slider.range .in::-webkit-slider-thumb{pointer-events:auto}.slider.range .in::-moz-range-thumb{pointer-events:auto}
.in.s{display:none}.slider.range .in.s{display:block}
md-focus-ring{inset:calc((var(--_sh) - var(--_hh))/2 - 2px) 0;border-radius:calc(var(--_hh)/2)}
.iconbox{position:absolute;top:50%;right:max(8px,calc((var(--_th) - 24px)/2 + 4px));width:24px;height:24px;margin-top:-12px;display:none;align-items:center;justify-content:center;pointer-events:none;z-index:0;
color:var(--md-slider-icon-color,var(--md-sys-color-on-primary-container));transition:color .2s ease;--md-icon-size:24px}
.iconbox ::slotted(*){font-size:24px}
:host([has-icon]) .iconbox{display:flex}.iconbox.small{display:none!important}.iconbox.on-active{color:var(--md-slider-active-icon-color,var(--md-sys-color-on-primary))}
:host([icon-position=start]) .iconbox{right:auto;left:max(8px,calc((var(--_th) - 24px)/2 + 4px))}
:host([has-icon]) .enddot{display:none}
:host([vertical]){width:var(--_sh);height:200px;min-width:0;min-height:96px;flex:none}
:host([vertical]) .slider{position:absolute;left:50%;top:50%;width:var(--_vl,200px);height:var(--_sh);transform:translate(-50%,-50%) rotate(-90deg)}
:host([vertical]) .iconbox{transform:rotate(90deg)}
:host([vertical]) .label{transform:translateX(-50%) rotate(90deg) scale(.4)}
:host([vertical]) .slider.dragging .label,:host([vertical]) .slider.kfocus .label{transform:translateX(-50%) rotate(90deg) scale(1)}
:host([vertical]) .in{pointer-events:none}
.slider.centered .active{left:calc(var(--X0) + var(--_gx));width:max(0px,calc(var(--X1) - var(--X0) - 2*var(--_gx)));border-radius:2px}
.slider.centered .inactive.l{display:block}
.wave{display:none;position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.wave path{fill:none;stroke:var(--_a);stroke-linecap:round;stroke-linejoin:round}
:host([wavy]) .wave{display:block}:host([wavy]) .seg.active{background:transparent}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="slider" part="slider"><div class="track"><div class="seg inactive l"></div><div class="seg active"></div><div class="seg inactive r"><span class="enddot"></span></div><svg class="wave" aria-hidden="true"><path/></svg><div class="ticks"></div><div class="iconbox" part="icon"><slot name="icon"></slot></div>' +
      '<div class="handle s"><div class="label ls"></div></div><div class="handle e"><div class="label le"></div></div></div>' +
      '<input class="in s" type="range" part="input-start"><input class="in e" type="range" part="input-end"></div>';
    this._root = this.$('.slider'); this._inS = this.$('.in.s'); this._inE = this.$('.in.e'); this._in = this._inE; this._ticks = this.$('.ticks');
    this._ariaDirty = true; this._tickKey = '';
    const isl = this.$('slot[name=icon]'); const fi = () => { this.hasIcon = isl.assignedNodes().length > 0; }; isl.addEventListener('slotchange', fi); fi();
    const ro = new ResizeObserver(() => { if (this.vertical) this._root.style.setProperty('--_vl', this.clientHeight + 'px'); this._layoutTicks(); }); ro.observe(this); this._ro = ro;
    const onInput = which => e => {
      const i = which === 's' ? this._inS : this._inE, v = Number(i.value);
      if (this.range) {
        const s = this._start(), en = this._end();
        if (which === 's') { const nv = Math.min(v, en); this.valueStart = nv; i.value = nv; } else { const nv = Math.max(v, s); this.valueEnd = nv; i.value = nv; }
      } else this.value = v;
      this._sync(); this._paint();
    };
    this._inS.addEventListener('input', onInput('s')); this._inE.addEventListener('input', onInput('e'));
    for (const i of [this._inS, this._inE]) {
      i.addEventListener('change', e => { e.stopPropagation(); this.redispatch(e); });
      i.addEventListener('pointerdown', () => { this._root.classList.add('dragging'); this._paint(); });
      i.addEventListener('focus', () => { if (_kbModality) this._root.classList.add('kfocus'); });
      i.addEventListener('blur', () => this._root.classList.remove('kfocus'));
    }
    const up = () => this._root.classList.remove('dragging'); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    this._up = up;
    /* vertical: the native range input is rotated, which is unreliable for touch; drive the value from pointer position instead */
    const root = this._root;
    root.addEventListener('pointerdown', e => {
      if (!this.vertical || this.disabled || e.button > 0) return; e.preventDefault();
      try { root.setPointerCapture(e.pointerId); } catch (er) { }
      this._vd = { id: e.pointerId, which: 'e' }; root.classList.add('dragging'); this._vmove(e, true);
    });
    root.addEventListener('pointermove', e => { if (this._vd && this._vd.id === e.pointerId) this._vmove(e, false); });
    const vend = e => { const d = this._vd; if (!d || d.id !== e.pointerId) return; this._vd = null; root.classList.remove('dragging'); this._paint(); (d.which === 's' ? this._inS : this._inE).dispatchEvent(new Event('change', { bubbles: true })); };
    root.addEventListener('pointerup', vend); root.addEventListener('pointercancel', vend);
  }
  _vmove(e, first) {
    const r = this.getBoundingClientRect(), tw = 16, h = Math.max(1, r.height - tw), min = this.min, max = this.max, step = this.step || 1;
    const f = Math.min(1, Math.max(0, 1 - (e.clientY - r.top - tw / 2) / h)); const v = this._clamp(min + Math.round(f * (max - min) / step) * step);
    if (this.range && first) { const s = this._start(), en = this._end(); this._vd.which = v <= s ? 's' : v >= en ? 'e' : (Math.abs(v - s) <= Math.abs(v - en) ? 's' : 'e'); }
    const i = this.range && this._vd.which === 's' ? this._inS : this._inE;
    if (Number(i.value) !== v) { i.value = v; i.dispatchEvent(new Event('input', { bubbles: true, composed: true })); }
  }
  disconnectedCallback() { if (this._wr) { cancelAnimationFrame(this._wr); this._wr = 0; } if (this._ro) this._ro.disconnect(); window.removeEventListener('pointerup', this._up); window.removeEventListener('pointercancel', this._up); }
  connectedCallback() { super.connectedCallback(); if (this._ro) this._ro.observe(this); window.addEventListener('pointerup', this._up); }
  _clamp(v) { return Math.min(this.max, Math.max(this.min, v)); }
  _start() { return this._clamp(Number.isNaN(this.valueStart) ? this.min + (this.max - this.min) * .25 : this.valueStart); }
  _end() { return this._clamp(Number.isNaN(this.valueEnd) ? this.min + (this.max - this.min) * .75 : this.valueEnd); }
  _frac(v) { const r = this.max - this.min; return r > 0 ? (v - this.min) / r : 0; }
  _labelOf(which, v) { const t = which === 's' ? this.valueLabelStart : which === 'e' ? (this.range ? this.valueLabelEnd : this.valueLabel) : ''; return t || String(v); }
  _sync() {
    const n = this._internals; if (!n) return;
    if (this.range) { const fd = new FormData(); fd.append(this.nameStart || this.name || '', String(this._start())); fd.append(this.nameEnd || this.name || '', String(this._end())); n.setFormValue(fd); }
    else n.setFormValue(String(this.value));
  }
  _paint() {
    const r = this._root, range = this.range, cen = this.centered && !range, val = this._clamp(this.value);
    const o = cen ? this._clamp(Number.isNaN(this.origin) ? (this.min + this.max) / 2 : this.origin) : this.min;
    const a = range ? this._start() : cen ? Math.min(o, val) : this.min, b = range ? this._end() : cen ? Math.max(o, val) : val, hv = range ? b : val;
    r.style.setProperty('--f0', this._frac(a)); r.style.setProperty('--f1', this._frac(b)); r.style.setProperty('--fh', this._frac(hv));
    cen ? r.style.setProperty('--Xh', 'calc(var(--_tw)/2 + var(--fh)*(100% - var(--_tw)))') : r.style.removeProperty('--Xh');
    this.$('.label.le').textContent = this._labelOf('e', hv); this.$('.label.ls').textContent = this._labelOf('s', a);
    const dot = this.$('.enddot'); dot.style.opacity = this._frac(hv) > .965 ? 0 : 1;
    const t = this._ticks.children; for (const k of t) { const f = Number(k.dataset.f); k.classList.toggle('passed', f >= this._frac(a) - 1e-9 && f <= this._frac(b) + 1e-9); }
    const ib = this.$('.iconbox');
    if (this.hasIcon) {
      const th = this.$('.seg.active').offsetHeight || 0, w = r.clientWidth, f = this._frac(hv), gx = r.classList.contains('dragging') ? 9 : 6, pad = Math.max(8, (th - 24) / 2 + 4), x1 = 8 + f * (w - 16);
      ib.classList.toggle('small', th < 32); ib.classList.toggle('on-active', this.iconPosition === 'start' ? (x1 - gx) > (pad + 12) : (x1 - gx) > (w - pad - 12));
    }
    this._layoutTicks(true); this._paintWave();
  }
  _swp(x0, x1, cy, amp, f, ph) {
    if (x1 <= x0 + 1) return `M ${x0.toFixed(1)} ${cy} L ${(x0 + .1).toFixed(1)} ${cy}`;
    let d = ''; for (let x = x0; x <= x1; x += 2) { const env = Math.min(1, (x - x0) / 10, (x1 - x) / 10); d += (x === x0 ? 'M ' : ' L ') + `${x.toFixed(1)} ${(cy + Math.sin(x * f - ph) * amp * env).toFixed(1)}`; }
    return d + ` L ${x1.toFixed(1)} ${cy}`;
  }
  _paintWave() {
    const r = this._root; if (!r || !this.wavy) return; const w = r.clientWidth, h = r.clientHeight; if (!w) return;
    const th = this.$('.seg.active').offsetHeight || 16, tw = 16, gx = r.classList.contains('dragging') ? 9 : 6, X = f => tw / 2 + f * (w - tw);
    const f0 = parseFloat(r.style.getPropertyValue('--f0')) || 0, f1 = parseFloat(r.style.getPropertyValue('--f1')) || 0, two = this.range || this.centered;
    const xa = (two ? X(f0) + gx : 0) + th / 2; let xb = X(f1) - gx - th / 2; if (xb < xa) xb = xa;
    const amp = Math.min(Math.max(3, th * .35), 8, Math.max(1, (h - th) / 2)), still = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const p = this.$('.wave path'); p.setAttribute('stroke-width', th); p.setAttribute('d', this._swp(xa, xb, h / 2, amp, Math.PI * 2 / Math.max(48, Math.min(th * 3.5, 64)), still ? 0 : performance.now() / 1000 * 3.5));
  }
  _waveLoop() {
    if (!this.wavy) { if (this._wr) { cancelAnimationFrame(this._wr); this._wr = 0; } return; }
    this._paintWave(); if (this._wr || !this.isConnected) return;
    if (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const step = () => { if (!this.isConnected || !this.wavy) { this._wr = 0; return; } this._paintWave(); this._wr = requestAnimationFrame(step); }; this._wr = requestAnimationFrame(step);
  }
  _layoutTicks(soft) {
    const w = this._root ? this._root.clientWidth : 0; if (!w) return;
    const range = this.range, f1 = this._frac(range ? this._end() : this._clamp(this.value)), f0 = this._frac(range ? this._start() : this.min), tw = 16;
    const x = f => tw / 2 + f * (w - tw), gap = this._root.classList.contains('dragging') ? 11 : 8;
    for (const k of this._ticks.children) {
      const f = Number(k.dataset.f), px = x(f); k.style.left = px + 'px';
      k.classList.toggle('hide', Math.abs(px - x(f1)) < gap || (range && Math.abs(px - x(f0)) < gap));
    }
  }
  update() {
    const range = this.range, min = this.min, max = this.max, step = this.step || 1;
    for (const i of [this._inS, this._inE]) { i.min = min; i.max = max; i.step = step; i.disabled = this.disabled; i.setAttribute('aria-orientation', this.vertical ? 'vertical' : 'horizontal'); }
    const szpx = /^(\d+(?:\.\d+)?)(?:px)?$/.exec(String(this.size || '').trim());
    szpx ? this.style.setProperty('--_thx', szpx[1] + 'px') : this.trackHeight > 0 ? this.style.setProperty('--_thx', this.trackHeight + 'px') : this.style.removeProperty('--_thx');
    if (this.vertical) this._root.style.setProperty('--_vl', this.clientHeight + 'px'); else this._root.style.removeProperty('--_vl');
    this._root.classList.toggle('range', range); this._root.classList.toggle('centered', this.centered && !range);
    if (range) { this._inS.value = this._start(); this._inE.value = this._end(); } else this._inE.value = this._clamp(this.value);
    this._inE.setAttribute('aria-label', (range ? this.ariaLabelEnd : '') || this.getAttribute('aria-label') || '');
    this._inS.setAttribute('aria-label', this.ariaLabelStart || this.getAttribute('aria-label') || '');
    const vt = range ? this.ariaValueTextEnd : ''; vt ? this._inE.setAttribute('aria-valuetext', vt) : this._inE.removeAttribute('aria-valuetext');
    this.ariaValueTextStart ? this._inS.setAttribute('aria-valuetext', this.ariaValueTextStart) : this._inS.removeAttribute('aria-valuetext');
    const key = [this.ticks, min, max, step].join('|');
    if (key !== this._tickKey) {
      this._tickKey = key; this._ticks.innerHTML = '';
      const n = Math.floor((max - min) / step);
      if (this.ticks && n > 0 && n <= 400) { const fr = document.createDocumentFragment(); for (let i = 0; i <= n; i++) { const d = document.createElement('span'); d.className = 'tick'; d.dataset.f = String(i * step / (max - min)); fr.appendChild(d); } this._ticks.appendChild(fr); }
    }
    this._sync(); this._paint(); this._waveLoop();
  }
  focus(o) { this._inE.focus(o); }
  formResetCallback() { this.value = Number(this.getAttribute('value') ?? 50); }
  formStateRestoreCallback(s) { if (!this.range) this.value = Number(s); }
}

defineElement('md-slider', MdSlider);

export { MdSlider };

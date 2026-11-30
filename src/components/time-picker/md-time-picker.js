/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-time-picker>

import { defineElement } from '../../core/mate-element.js';
import { MdPickerBase } from '../../core/picker-base.js';
import { _IC, _pad2 } from '../../core/utils.js';

class MdTimePicker extends MdPickerBase {
  static props = { value: { type: String, default: '00:00' }, format: { type: String, reflect: true }, mode: { type: String, reflect: true, default: 'dial' } };
  panelCSS() {
    return `
.tp{display:flex;flex-direction:column;gap:12px}
.boxes{display:flex;align-items:center;gap:6px}
.box{position:relative;flex:1;min-width:0;height:108px;box-sizing:border-box;border:2px solid transparent;margin:0;padding:0;border-radius:var(--md-time-picker-box-shape,16px);background:var(--md-time-picker-box-color,var(--md-sys-color-surface-container-lowest));color:var(--md-sys-color-on-surface);
font:400 56px/1 var(--md-ref-typeface-plain,Inter,sans-serif);cursor:pointer;outline:none;overflow:hidden;text-align:center;-webkit-appearance:none;appearance:none;transition:border-radius .32s cubic-bezier(.2,0,0,1),border-color .2s,color .2s,background-color .2s;-webkit-tap-highlight-color:transparent}
.box.sel{border-color:var(--md-sys-color-primary);color:var(--md-sys-color-primary)}.box.hold{border-radius:calc(var(--md-time-picker-box-radius-px,16px)*.6)}
input.box{display:block;caret-color:var(--md-sys-color-primary);cursor:text}
.colon{flex:none;width:14px;text-align:center;font:400 44px/1 var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-sys-color-on-surface)}
.wheel{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;touch-action:none}.wheel i{font-style:normal;font-size:40px;line-height:34px;opacity:.45;height:34px}.wheel b{font-weight:400;font-size:56px;line-height:60px}
.ampm{display:flex;flex-direction:column;gap:4px;margin-inline-start:4px}.ampm button{width:48px;height:52px;border:1px solid var(--md-sys-color-outline-variant);background:none;color:var(--md-sys-color-on-surface-variant);font:500 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif);cursor:pointer;border-radius:12px;transition:background-color .2s,color .2s,border-radius .32s cubic-bezier(.2,0,0,1);outline:none}
.ampm button.on{background:var(--md-time-picker-period-selected-color,var(--md-sys-color-secondary-container));color:var(--md-sys-color-on-secondary-container);border-color:transparent}.ampm button:active{border-radius:8px}
.dial{position:relative;width:256px;height:256px;margin:0 auto;border-radius:50%;background:var(--md-time-picker-dial-color,var(--md-sys-color-surface-container-lowest));touch-action:none;outline:none;user-select:none;-webkit-user-select:none;cursor:pointer}
.dial .n{position:absolute;transform:translate(-50%,-50%);font:400 16px/24px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-sys-color-on-surface);pointer-events:none}
.line{position:absolute;left:50%;top:50%;width:2px;margin-left:-1px;background:var(--md-sys-color-primary);transform-origin:50% 0;pointer-events:none}
.cdot{position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px;border-radius:50%;background:var(--md-sys-color-primary);pointer-events:none}
.hd{position:absolute;width:48px;height:48px;margin:-24px 0 0 -24px;border-radius:50%;background:var(--md-sys-color-primary);color:var(--md-sys-color-on-primary);display:flex;align-items:center;justify-content:center;font:400 16px/24px var(--md-ref-typeface-plain,Inter,sans-serif);pointer-events:none;transition:left .28s var(--mate-spring-fast),top .28s var(--mate-spring-fast),width .2s,height .2s,margin .2s}
.hd.dot{width:14px;height:14px;margin:-7px 0 0 -7px;font-size:0}.dial.drag .hd,.dial.drag .line{transition:none}
.line{transition:transform .28s var(--mate-spring-fast),height .28s var(--mate-spring-fast)}`;
  }
  init() {
    this._h = 0; this._m = 0; this._sel = 'h'; this._lastValue = null;
    this._body.addEventListener('click', e => {
      const t = e.target.closest && e.target.closest('.box,.am,.pm'); if (!t) return;
      if (t.classList.contains('am') || t.classList.contains('pm')) { const pm = t.classList.contains('pm'); this._h = (this._h % 12) + (pm ? 12 : 0); this._changed(); return; }
      if (t.classList.contains('h')) this._sel = 'h'; else if (t.classList.contains('m')) this._sel = 'm'; this._syncDyn();
    });
  }
  get hours() { return this._h; } get minutes() { return this._m; }
  detail() { return { value: `${_pad2(this._h)}:${_pad2(this._m)}`, hours: this._h, minutes: this._m }; }
  _fmt() { if (this.format === '12' || this.format === '24') return this.format; try { return new Intl.DateTimeFormat(this._loc(), { hour: 'numeric' }).resolvedOptions().hour12 ? '12' : '24'; } catch (e) { return '24'; } }
  _parse() { const m = /^(\d{1,2}):(\d{2})/.exec(String(this.value || '')); if (m) { this._h = Math.min(23, +m[1]); this._m = Math.min(59, +m[2]); } }
  refresh() { this._parse(); this._sel = 'h'; this._render(); }
  sync() { const v = String(this.value); if (v !== this._lastValue) { this._lastValue = v; this._parse(); } if (this._rendered !== `${this.mode}|${this._fmt()}`) this._render(); else this._syncDyn(); }
  _changed() { this._p.value = `${_pad2(this._h)}:${_pad2(this._m)}`; this._lastValue = this._p.value; this.emit('input', { bubbles: true, composed: true, detail: this.detail() }); this._syncDyn(); }
  _render() {
    const f = this._fmt(), mode = this.mode || 'dial'; this._rendered = `${mode}|${f}`; const ip = mode === 'input';
    const box = c => ip ? `<input class="box ${c}" inputmode="numeric" maxlength="2" autocomplete="off" aria-label="${c === 'h' ? 'Hour' : 'Minute'}">` : mode === 'wheel' ? `<button class="box ${c}" type="button" aria-label="${c === 'h' ? 'Hour' : 'Minute'}"><span class="wheel"><i class="wp"></i><b class="wc"></b><i class="wn"></i></span></button>` : `<button class="box ${c}" type="button" aria-label="${c === 'h' ? 'Hour' : 'Minute'}"></button>`;
    let dial = '';
    if (mode === 'dial') { dial = '<div class="dial" tabindex="0" role="slider"><div class="nums"></div><div class="line"></div><div class="cdot"></div><div class="hd"></div></div>'; }
    this._body.innerHTML = `<div class="tp"><div class="boxes">${box('h')}<span class="colon">:</span>${box('m')}${f === '12' ? '<div class="ampm"><button class="am" type="button">AM</button><button class="pm" type="button">PM</button></div>' : ''}</div>${dial}</div>`;
    const lead = this.$('.lead'); lead.innerHTML = `<button class="ib tg" type="button" aria-label="${ip ? 'Switch to dial' : 'Switch to keyboard input'}">${ip ? _IC.clock : _IC.kbd}</button>`;
    const tg = lead.querySelector('.tg'); this.bindHold(tg); tg.addEventListener('click', () => { if (ip) { this.mode = this._back || 'dial'; } else { this._back = mode; this.mode = 'input'; } });
    if (ip) {
      for (const c of ['h', 'm']) { const i = this._body.querySelector('.box.' + c); i.addEventListener('focus', () => { this._sel = c; i.select(); this._syncDyn(); });
        i.addEventListener('input', () => { const n = parseInt(i.value.replace(/\D/g, ''), 10); if (Number.isNaN(n)) return; if (c === 'h') { if (f === '12') { const h12 = Math.min(12, Math.max(1, n)); this._h = (h12 % 12) + (this._h >= 12 ? 12 : 0); } else this._h = Math.min(23, n); } else this._m = Math.min(59, n); this._p.value = `${_pad2(this._h)}:${_pad2(this._m)}`; this._lastValue = this._p.value; this.emit('input', { bubbles: true, composed: true, detail: this.detail() }); });
        i.addEventListener('blur', () => this._syncDyn()); i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); this._ok(); } }); }
    } else if (mode === 'wheel') {
      for (const c of ['h', 'm']) { const b = this._body.querySelector('.box.' + c); let acc = 0, y0 = 0, id = null;
        const step = d => { if (c === 'h') { const mod = f === '12' ? 12 : 24; if (f === '12') { const base = this._h >= 12 ? 12 : 0; this._h = ((this._h % 12) + d + 12) % 12 + base; } else this._h = (this._h + d + mod) % mod; } else this._m = (this._m + d + 60) % 60; this._sel = c; this._changed(); };
        b.addEventListener('pointerdown', e => { id = e.pointerId; y0 = e.clientY; acc = 0; this._sel = c; try { b.setPointerCapture(id); } catch (er) { } this._syncDyn(); });
        b.addEventListener('pointermove', e => { if (id !== e.pointerId) return; const dy = e.clientY - y0; const n = Math.trunc((dy - acc) / 34); if (n) { step(-n); acc += n * 34; } });
        const up = () => { id = null; }; b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
        b.addEventListener('wheel', e => { e.preventDefault(); step(e.deltaY > 0 ? 1 : -1); }, { passive: false });
        b.addEventListener('keydown', e => { if (e.key === 'ArrowUp') { e.preventDefault(); step(1); } else if (e.key === 'ArrowDown') { e.preventDefault(); step(-1); } }); }
    } else {
      const dial = this._body.querySelector('.dial'); if (!dial) return;
      const pt = e => { const r = dial.getBoundingClientRect(), k = r.width / 256, dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); let a = Math.atan2(dx, -dy) * 180 / Math.PI; if (a < 0) a += 360; return { a, d: Math.hypot(dx, dy) / k }; };
      const apply = e => { const { a, d } = pt(e);
        if (this._sel === 'h') { const idx = Math.round(a / 30) % 12; if (f === '24') this._h = d < 83 ? 12 + idx : idx; else { const h12 = idx === 0 ? 12 : idx; this._h = (h12 % 12) + (this._h >= 12 ? 12 : 0); } } else this._m = Math.round(a / 6) % 60; this._changed(); };
      let drag = false;
      dial.addEventListener('pointerdown', e => { drag = true; dial.classList.add('drag'); try { dial.setPointerCapture(e.pointerId); } catch (er) { } apply(e); });
      dial.addEventListener('pointermove', e => { if (drag) apply(e); });
      const up = () => { if (!drag) return; drag = false; dial.classList.remove('drag'); if (this._sel === 'h') setTimeout(() => { this._sel = 'm'; this._syncDyn(); }, 200); };
      dial.addEventListener('pointerup', up); dial.addEventListener('pointercancel', up);
      dial.addEventListener('keydown', e => { const d = e.key === 'ArrowUp' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowDown' || e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); if (this._sel === 'h') this._h = (this._h + d + 24) % 24; else this._m = (this._m + d + 60) % 60; this._changed(); });
    }
    this._syncDyn(true);
  }
  _syncDyn(full) {
    const f = this._fmt(), mode = this.mode || 'dial', b = this._body; if (!b.firstChild) return;
    const h12 = this._h % 12 === 0 ? 12 : this._h % 12, hv = f === '12' ? h12 : this._h;
    const bh = b.querySelector('.box.h'), bm = b.querySelector('.box.m'); if (!bh || !bm) return;
    bh.classList.toggle('sel', this._sel === 'h'); bm.classList.toggle('sel', this._sel === 'm');
    if (mode === 'input') { if (this.shadowRoot.activeElement !== bh) bh.value = _pad2(hv); if (this.shadowRoot.activeElement !== bm) bm.value = _pad2(this._m); }
    else if (mode === 'wheel') {
      const hs = f === '12' ? [((h12 + 10) % 12) + 1, h12, (h12 % 12) + 1] : [(this._h + 23) % 24, this._h, (this._h + 1) % 24], ms = [(this._m + 59) % 60, this._m, (this._m + 1) % 60];
      for (const [bx, v] of [[bh, hs], [bm, ms]]) { bx.querySelector('.wp').textContent = _pad2(v[0]); bx.querySelector('.wc').textContent = _pad2(v[1]); bx.querySelector('.wn').textContent = _pad2(v[2]); }
    } else { bh.textContent = _pad2(hv); bm.textContent = _pad2(this._m); }
    const ap = b.querySelector('.ampm'); if (ap) { ap.querySelector('.am').classList.toggle('on', this._h < 12); ap.querySelector('.pm').classList.toggle('on', this._h >= 12); }
    const dial = b.querySelector('.dial'); if (!dial) return; const C = 128, R1 = 100, R2 = 66;
    if (full || !dial.querySelector('.n') || dial.dataset.sel !== this._sel) {
      const nums = dial.querySelector('.nums'); let html = '';
      if (this._sel === 'h') { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, put = (v, r) => `<span class="n" style="left:${(C + Math.sin(a) * r).toFixed(1)}px;top:${(C - Math.cos(a) * r).toFixed(1)}px">${v}</span>`; html += f === '24' ? put(i, R1) + put(i + 12, R2) : put(i === 0 ? 12 : i, R1); } }
      else { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; html += `<span class="n" style="left:${(C + Math.sin(a) * R1).toFixed(1)}px;top:${(C - Math.cos(a) * R1).toFixed(1)}px">${i * 5}</span>`; } }
      nums.innerHTML = html; dial.dataset.sel = this._sel;
    }
    let ang, r, txt = '', dot = false;
    if (this._sel === 'h') { const idx = this._h % 12; ang = idx * 30; r = f === '24' && this._h >= 12 ? R2 : R1; txt = f === '24' ? this._h : h12; }
    else { ang = this._m * 6; r = R1; if (this._m % 5 === 0) txt = this._m; else dot = true; }
    const x = C + Math.sin(ang * Math.PI / 180) * r, y = C - Math.cos(ang * Math.PI / 180) * r, hd = dial.querySelector('.hd'), ln = dial.querySelector('.line');
    hd.style.left = x + 'px'; hd.style.top = y + 'px'; hd.textContent = txt; hd.classList.toggle('dot', dot); ln.style.height = (r - (dot ? 0 : 24)) + 'px'; ln.style.transform = `rotate(${ang + 180}deg)`;
    dial.setAttribute('aria-valuenow', String(this._sel === 'h' ? this._h : this._m)); dial.setAttribute('aria-label', this._sel === 'h' ? 'Hour' : 'Minute');
  }
}

defineElement('md-time-picker', MdTimePicker);

export { MdTimePicker };

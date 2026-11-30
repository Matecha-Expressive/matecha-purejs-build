/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-date-picker>

import '../text-field/md-text-field.js';
import { defineElement } from '../../core/mate-element.js';
import { MdPickerBase } from '../../core/picker-base.js';
import { _IC, _pad2 } from '../../core/utils.js';

const _DP_STR = {
  en: { select: 'Select date', selected: 'Selected date', entered: 'Entered date', date: 'Date', toInput: 'Switch to text input', toCal: 'Switch to calendar', prev: 'Previous month', next: 'Next month', year: 'Select year' },
  ja: { select: '日付の選択', selected: '選択した日付', entered: '入力された日付', date: '日付', toInput: 'テキスト入力に切り替え', toCal: 'カレンダーに切り替え', prev: '前の月', next: '次の月', year: '年を選択' }
};

class MdDatePicker extends MdPickerBase {
  static props = { value: { type: String }, min: { type: String }, max: { type: String }, mode: { type: String, reflect: true, default: 'calendar' }, firstDay: { type: Number, attribute: 'first-day', default: -1 } };
  panelCSS() {
    return `
.panel{--md-picker-width:min(360px,calc(100vw - 32px));padding:20px 12px 8px}
.dh{padding:0 12px}.lbl{font:500 12px/16px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-sys-color-on-surface-variant);letter-spacing:.5px}
.hl-row{display:flex;align-items:center;gap:8px;margin-top:28px;min-height:48px}.hl{flex:1;min-width:0;font:400 30px/36px var(--md-ref-typeface-brand,Inter,sans-serif);color:var(--md-sys-color-on-surface);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.div{height:1px;background:var(--md-sys-color-outline-variant);margin:12px 0}
.nav{display:flex;align-items:center;gap:4px;padding:0 4px 0 12px}.sp2{flex:1}
.ym{display:inline-flex;align-items:center;gap:4px;height:40px;padding:0 8px;border:0;margin:0;background:none;border-radius:20px;color:var(--md-sys-color-on-surface-variant);font:500 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif);cursor:pointer;outline:none;transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .2s}
.ym:hover{background:color-mix(in srgb,currentColor 8%,transparent)}.ym:active{border-radius:10px}.ym svg{width:20px;height:20px}
.wk,.grid{display:grid;grid-template-columns:repeat(7,1fr);padding:0 4px}.wk span{height:40px;display:flex;align-items:center;justify-content:center;font:500 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-sys-color-on-surface)}
.dc{position:relative;height:44px;display:flex;align-items:center;justify-content:center;border:0;padding:0;margin:0;background:none;outline:none;cursor:pointer;font:400 14px/20px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-sys-color-on-surface);-webkit-tap-highlight-color:transparent}
.dc span{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:20px;box-sizing:border-box;transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .2s,color .2s}
.dc:hover span{background:color-mix(in srgb,var(--md-sys-color-on-surface) 8%,transparent)}.dc:active span{border-radius:10px}
.dc.today span{border:1px solid var(--md-sys-color-primary);color:var(--md-sys-color-primary)}.dc.on span{background:var(--md-sys-color-primary);color:var(--md-sys-color-on-primary);border-color:transparent}
.dc:disabled{cursor:default;opacity:.38}.dc:disabled span{background:none!important}.dc:focus-visible span{outline:2px solid var(--md-sys-color-primary);outline-offset:1px}
.years{display:grid;grid-template-columns:repeat(3,1fr);gap:4px 0;padding:4px 8px;max-height:288px;overflow-y:auto;scrollbar-width:thin}
.yc{height:52px;display:flex;align-items:center;justify-content:center;border:0;padding:0;margin:0;background:none;cursor:pointer;outline:none;font:400 16px/24px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-sys-color-on-surface)}
.yc span{display:flex;align-items:center;justify-content:center;min-width:92px;height:40px;border-radius:20px;transition:border-radius .32s cubic-bezier(.2,0,0,1),background-color .2s,color .2s}.yc:hover span{background:color-mix(in srgb,var(--md-sys-color-on-surface) 8%,transparent)}.yc:active span{border-radius:10px}
.yc.on span{background:var(--md-sys-color-primary);color:var(--md-sys-color-on-primary)}
.inp{padding:12px 12px 24px}.inp md-outlined-text-field{width:100%}
.grid.slide{animation:mate-dp-in .32s var(--mate-ease-decel)}@keyframes mate-dp-in{from{opacity:0;transform:translateX(var(--_sx,16px))}}`;
  }
  init() {
    this._sel = null; const t = new Date(); this._vy = t.getFullYear(); this._vm = t.getMonth() + 1; this._ym = false; this._lastValue = undefined; this._dir = 0;
    this._body.addEventListener('click', e => {
      const t = e.target.closest && e.target.closest('button'); if (!t) return;
      if (t.classList.contains('ed')) { this.mode = this.mode === 'input' ? 'calendar' : 'input'; return; }
      if (t.classList.contains('ym')) { this._ym = !this._ym; this._render(); return; }
      if (t.classList.contains('pv')) { this._shift(-1); return; } if (t.classList.contains('nx')) { this._shift(1); return; }
      if (t.classList.contains('yc')) { this._vy = +t.dataset.y; this._ym = false; this._render(); return; }
      if (t.classList.contains('dc') && !t.disabled) { this._sel = { y: this._vy, m: this._vm, d: +t.dataset.d }; this._p.value = this._iso(this._sel); this._lastValue = this._p.value; this.emit('input', { bubbles: true, composed: true, detail: this.detail() }); this._render(); this.$('.ok').disabled = false; }
    });
    this._body.addEventListener('keydown', e => {
      const t = e.target.closest && e.target.closest('.dc'); if (!t) return; const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!d) return; e.preventDefault();
      const cells = Array.from(this._body.querySelectorAll('.dc:not(:disabled)')), i = cells.indexOf(t), n = cells[i + d]; n && n.focus();
    });
  }
  _L() { const k = String(this._loc()).split('-')[0]; return _DP_STR[k] || _DP_STR.en; }
  _iso(s) { return `${s.y}-${_pad2(s.m)}-${_pad2(s.d)}`; }
  _pdate(v) { const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(v || '')); if (!m) return null; const o = { y: +m[1], m: +m[2], d: +m[3] }; const dt = new Date(o.y, o.m - 1, o.d); return dt.getFullYear() === o.y && dt.getMonth() === o.m - 1 && dt.getDate() === o.d ? o : null; }
  _cmp(a, b) { return (a.y - b.y) || (a.m - b.m) || (a.d - b.d); }
  _inRange(o) { const mn = this._pdate(this.min), mx = this._pdate(this.max); return !(mn && this._cmp(o, mn) < 0) && !(mx && this._cmp(o, mx) > 0); }
  valid() { return !!this._sel && this._inRange(this._sel); }
  detail() { return this._sel ? { value: this._iso(this._sel), date: new Date(this._sel.y, this._sel.m - 1, this._sel.d) } : { value: '', date: null }; }
  _shift(d) { let m = this._vm + d, y = this._vy; if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; } this._vm = m; this._vy = y; this._dir = d; this._render(); }
  refresh() { this._ym = false; const s = this._pdate(this.value); this._sel = s; if (s) { this._vy = s.y; this._vm = s.m; } this._render(); }
  sync() { const v = String(this.value || ''); if (v !== this._lastValue) { this._lastValue = v; const s = this._pdate(v); this._sel = s; if (s) { this._vy = s.y; this._vm = s.m; } this._render(); } else if (this._rm !== this.mode) this._render(); this.$('.ok').disabled = !this.valid(); }
  _first() { if (this.firstDay >= 0) return this.firstDay % 7; try { const l = new Intl.Locale(this._loc()), wi = l.weekInfo || (l.getWeekInfo && l.getWeekInfo()); return wi ? wi.firstDay % 7 : 0; } catch (e) { return 0; } }
  _pattern() { try { const parts = new Intl.DateTimeFormat(this._loc(), { year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(2026, 10, 25)); return parts.map(p => p.type === 'year' ? 'YYYY' : p.type === 'month' ? 'MM' : p.type === 'day' ? 'DD' : p.value).join(''); } catch (e) { return 'YYYY/MM/DD'; } }
  _fromText(txt) {
    const order = []; this._pattern().replace(/YYYY|MM|DD/g, t => { order.push(t); return t; }); const n = (String(txt).match(/\d+/g) || []); if (n.length !== 3) return null; const o = {};
    order.forEach((t, i) => { o[t === 'YYYY' ? 'y' : t === 'MM' ? 'm' : 'd'] = parseInt(n[i], 10); }); if (String(n[order.indexOf('YYYY')]).length !== 4) return null; return this._pdate(`${o.y}-${o.m}-${o.d}`);
  }
  _render() {
    const loc = this._loc(), L = this._L(), mode = this.mode || 'calendar'; this._rm = mode; const sel = this._sel;
    let hl; try { hl = sel ? new Intl.DateTimeFormat(loc, { weekday: 'short', month: 'short', day: 'numeric' }).format(new Date(sel.y, sel.m - 1, sel.d)) : (mode === 'input' ? L.entered : L.selected); } catch (e) { hl = sel ? this._iso(sel) : L.selected; }
    let body = '';
    if (mode === 'input') { body = '<div class="inp"><md-outlined-text-field class="tf" inputmode="numeric" autocomplete="off"></md-outlined-text-field></div>'; }
    else {
      const monthLbl = (() => { try { return new Intl.DateTimeFormat(loc, { year: 'numeric', month: 'long' }).format(new Date(this._vy, this._vm - 1, 1)); } catch (e) { return `${this._vy}-${_pad2(this._vm)}`; } })();
      body = `<div class="nav"><button class="ym" type="button" aria-label="${L.year}" aria-expanded="${this._ym}">${monthLbl}${this._ym ? _IC.up : _IC.down}</button><span class="sp2"></span>${this._ym ? '' : `<button class="ib pv" type="button" aria-label="${L.prev}">${_IC.prev}</button><button class="ib nx" type="button" aria-label="${L.next}">${_IC.next}</button>`}</div>`;
      if (this._ym) {
        const mn = this._pdate(this.min), mx = this._pdate(this.max), y0 = mn ? mn.y : new Date().getFullYear() - 100, y1 = mx ? mx.y : new Date().getFullYear() + 100; let ys = '';
        for (let y = y0; y <= y1; y++) ys += `<button class="yc${y === this._vy ? ' on' : ''}" type="button" data-y="${y}"><span>${y}</span></button>`; body += `<div class="years">${ys}</div>`;
      } else {
        const fd = this._first(); let wk = ''; for (let i = 0; i < 7; i++) { let s; try { s = new Intl.DateTimeFormat(loc, { weekday: 'narrow' }).format(new Date(2023, 0, 1 + ((fd + i) % 7))); } catch (e) { s = 'SMTWTFS'[(fd + i) % 7]; } wk += `<span>${s}</span>`; }
        const first = new Date(this._vy, this._vm - 1, 1).getDay(), off = (first - fd + 7) % 7, days = new Date(this._vy, this._vm, 0).getDate(), td = new Date(); let cells = '';
        for (let i = 0; i < off; i++) cells += '<span></span>';
        for (let d = 1; d <= days; d++) { const o = { y: this._vy, m: this._vm, d }, dis = !this._inRange(o), isSel = sel && sel.y === o.y && sel.m === o.m && sel.d === d, isTd = td.getFullYear() === o.y && td.getMonth() + 1 === o.m && td.getDate() === d;
          let al = this._iso(o); try { al = new Intl.DateTimeFormat(loc, { dateStyle: 'full' }).format(new Date(o.y, o.m - 1, d)); } catch (e) { }
          cells += `<button class="dc${isSel ? ' on' : ''}${isTd ? ' today' : ''}" type="button" data-d="${d}"${dis ? ' disabled' : ''} aria-label="${al}"${isSel ? ' aria-pressed="true"' : ''}><span>${d}</span></button>`; }
        body += `<div class="wk">${wk}</div><div class="grid${this._dir ? ' slide' : ''}" style="--_sx:${this._dir * 16}px">${cells}</div>`;
      }
    }
    this._body.innerHTML = `<div class="dh"><div class="lbl">${L.select}</div><div class="hl-row"><div class="hl">${hl}</div><button class="ib ed" type="button" aria-label="${mode === 'input' ? L.toCal : L.toInput}">${mode === 'input' ? _IC.cal : _IC.edit}</button></div></div><div class="div"></div>${body}`;
    this._dir = 0; const ed = this._body.querySelector('.ed'); if (ed) this.bindHold(ed); for (const b of this._body.querySelectorAll('.ib.pv,.ib.nx')) this.bindHold(b);
    if (mode === 'input') {
      const tf = this._body.querySelector('.tf'); tf.label = L.date; tf.placeholder = this._pattern(); tf.value = this._inputText != null ? this._inputText : (sel ? this._pattern().replace('YYYY', sel.y).replace('MM', _pad2(sel.m)).replace('DD', _pad2(sel.d)) : '');
      tf.addEventListener('input', () => { this._inputText = tf.value; const s = this._fromText(tf.value); this._sel = s && this._inRange(s) ? s : null; if (this._sel) { this._p.value = this._iso(this._sel); this._lastValue = this._p.value; this.emit('input', { bubbles: true, composed: true, detail: this.detail() }); } tf.error = !!tf.value && !this._sel; this.$('.ok').disabled = !this.valid(); const h = this._body.querySelector('.hl'); if (h) { try { h.textContent = this._sel ? new Intl.DateTimeFormat(loc, { weekday: 'short', month: 'short', day: 'numeric' }).format(new Date(this._sel.y, this._sel.m - 1, this._sel.d)) : L.entered; } catch (e) { } } });
      tf.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); this._ok(); } }); this._inputText = this._inputText;
    } else { this._inputText = null; }
    if (this._ym) requestAnimationFrame(() => { const y = this._body.querySelector('.yc.on'), c = this._body.querySelector('.years'); if (y && c) c.scrollTop = Math.max(0, y.offsetTop - c.clientHeight / 2 + 26); });
    this.$('.ok').disabled = !this.valid();
  }
}

defineElement('md-date-picker', MdDatePicker);

export { MdDatePicker };

/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// Core — helpers shared between components (ticker, swipe controller, popup placement, SVG constants …)

import { css } from './mate-element.js';

const SYMBOL_CSS = `.sym{font-family:var(--md-icon-font);font-weight:normal;font-style:normal;font-size:var(--md-icon-size,24px);line-height:1;letter-spacing:normal;text-transform:none;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-smoothing:antialiased;font-variation-settings:'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 24;transition:transform .35s var(--mate-spring-fast)}`;

const _controlOf = el => {
  if (el.hasAttribute('for')) { const r = el.getRootNode(); return (r.getElementById ? r.getElementById(el.getAttribute('for')) : null) || document.getElementById(el.getAttribute('for')); }
  return el.parentElement || (el.getRootNode() && el.getRootNode().host) || null;
};

let _kbModality = false;

if (typeof document !== 'undefined') {
  document.addEventListener('keydown', e => { if (!e.metaKey && !e.altKey && !e.ctrlKey) _kbModality = true; }, true);
  ['pointerdown', 'mousedown', 'touchstart'].forEach(t => document.addEventListener(t, () => { _kbModality = false; }, true));
}

const btnVars = (n, o) => css`
:host{--md-ripple-pressed-opacity:var(--md-${n}-pressed-state-layer-opacity,0);--_r:var(--md-${n}-container-shape,20px);--_rp:var(--md-${n}-pressed-container-shape,8px);--_rs:var(--md-${n}-selected-container-shape,12px);--_rsp:var(--md-${n}-selected-pressed-container-shape,8px);
--_h:var(--md-${n}-container-height,40px);--_bg:var(--md-${n}-container-color,${o.bg});--_fg:var(--md-${n}-label-text-color,${o.fg});--_ic:var(--md-${n}-icon-color,${o.ic || 'inherit'});
--_ubg:var(--md-${n}-unselected-container-color,${o.ubg || o.bg});--_ufg:var(--md-${n}-unselected-label-text-color,${o.ufg || o.fg});
--_sbg:var(--md-${n}-selected-container-color,${o.sbg || o.bg});--_sfg:var(--md-${n}-selected-label-text-color,${o.sfg || o.fg});
--_dbg:${o.dbg || 'transparent'};--_px:${o.px || '20px'};--_pxi:16px;--_bw:${o.bw || '0'};--_bd:var(--md-${n}-outline-color,${o.bd || 'transparent'});--_el:${o.el || 0};--_elh:${o.elh || o.el || 0};
--md-ripple-hover-color:var(--md-${n}-hover-state-layer-color,${o.fg});--md-ripple-pressed-color:var(--md-${n}-pressed-state-layer-color,${o.fg})}
:host([toggle]:not([selected])){--md-ripple-hover-color:${o.ufg || o.fg};--md-ripple-pressed-color:${o.ufg || o.fg}}
:host([toggle][selected]){--md-ripple-hover-color:${o.sfg || o.fg};--md-ripple-pressed-color:${o.sfg || o.fg}}`;

const DIS12 = 'color-mix(in srgb,var(--md-sys-color-on-surface) 12%,transparent)';

const _ticker = (() => {
  const set = new Set(); let raf = 0, last = 0;
  const api = {
    phase: 0, now: 0,
    add(f) { set.add(f); if (!raf) raf = requestAnimationFrame(loop); },
    del(f) { set.delete(f); }
  };
  const loop = t => {
    const dt = Math.min(64, t - (last || t)); last = t;
    api.phase += (dt / 16.667) * 0.08; api.now = t;
    set.forEach(f => f(api.phase, t));
    if (set.size) raf = requestAnimationFrame(loop); else { raf = 0; last = 0; }
  };
  return api;
})();

const _reduceMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

const CLOSE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>';

/* ---- shared swipe-to-reveal controller (md-list-item · md-card · md-swipe-item) ----
   HTML spec (.mate-swipe-row): the row slides by the actions' width with --mate-spring-spatial (.38s); action capsules scale .6 → 1 and
   fade in with --mate-spring-fast, staggered .02s / .05s / .08s; a press morphs them to a 16px radius. Tap on an open row closes it. */
const SWIPE_CSS = `
.sw{position:relative;touch-action:pan-y}
.swa{position:absolute;inset-block:0;inset-inline-end:0;display:flex;align-items:center;gap:6px;padding-inline:8px 2px;z-index:1}
.swa ::slotted(*){transform:scale(.6);opacity:0;transition:transform .38s var(--mate-spring-fast),opacity .25s ease;transition-delay:var(--_d,0s)}
.swa ::slotted([data-open]){transform:none;opacity:1}
.swx{position:relative;z-index:2;transform:translateX(var(--_x,0px))}
.swx.drag{transition:none!important}
@media(prefers-reduced-motion:reduce){.swa ::slotted(*){transition:none}}`;

class _SwipeCtl {
  constructor(host, o) {
    this.h = host; this.main = o.main; this.act = o.actions; this.cb = o.onChange; this.tap = o.tap || (() => false); this.can = o.can || (() => true);
    this.open = false; this.x = 0; this.d = null; this.swallow = false; const m = this.main;
    m.addEventListener('dragstart', e => e.preventDefault());
    m.addEventListener('pointerdown', e => { if (!this.can() || e.button > 0) return; this.d = { x0: e.clientX, y0: e.clientY, base: this.open ? -this.w() : 0, moved: false, id: e.pointerId }; });
    m.addEventListener('pointermove', e => {
      const d = this.d; if (!d || d.id !== e.pointerId) return; const dx = e.clientX - d.x0, dy = e.clientY - d.y0;
      if (!d.moved) { if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { this.d = null; return; } if (Math.abs(dx) < 6) return; d.moved = true; m.classList.add('drag'); try { m.setPointerCapture(d.id); } catch (er) { } }
      const w = this.w(); this.set(Math.max(-w - 16, Math.min(16, d.base + (this.rtl() ? -dx : dx))));
    });
    const up = e => {
      const d = this.d; if (!d || d.id !== e.pointerId) return; this.d = null; m.classList.remove('drag');
      if (d.moved) { this.swallow = true; setTimeout(() => { this.swallow = false; }, 0); const w = this.w(), x = Math.abs(this.x); this.setOpen(d.base ? x > w * .6 : x > w * .35, true); }
    };
    m.addEventListener('pointerup', up); m.addEventListener('pointercancel', up);
    m.addEventListener('click', e => {
      if (this.swallow) { e.stopPropagation(); e.preventDefault(); return; } if (!this.can()) return;
      if (this.open) { e.stopPropagation(); e.preventDefault(); this.setOpen(false, true); } else if (this.tap()) { e.stopPropagation(); e.preventDefault(); this.setOpen(true, true); }
    }, true);
  }
  rtl() { return getComputedStyle(this.h).direction === 'rtl'; }
  w() { return this.act.offsetWidth || 0; }
  set(x) { this.x = x; this.main.style.setProperty('--_x', `${this.rtl() ? -x : x}px`); }
  apply(open) { if (this.d && this.d.moved) return; this.open = open; this.set(open ? -this.w() : 0); }
  setOpen(v, user) { this.open = v; this.set(v ? -this.w() : 0); if (user && this.cb) this.cb(v); }
}

const _swipeActions = (slot, open) => slot.assignedElements({ flatten: true }).forEach((a, i) => { a.toggleAttribute('data-open', open); a.style.setProperty('--_d', open ? `${(.02 + i * .03).toFixed(2)}s` : '0s'); });

const ITEM_LAYOUT = `
.row{position:relative;display:flex;align-items:center;gap:var(--md-list-item-gap,14px);min-height:var(--md-list-item-row-min,var(--md-list-item-one-line-container-height,56px));box-sizing:border-box;width:100%}
.body{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:2px;text-align:start}
.overline{display:none;font:500 11px/16px var(--md-ref-typeface-plain,Inter,sans-serif);letter-spacing:.5px;text-transform:uppercase;color:var(--md-sys-color-on-surface-variant)}
.headline{font:500 15px/20px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-list-item-label-text-color,var(--md-sys-color-on-surface));overflow:hidden;text-overflow:ellipsis}
.support{font:400 13px/18px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-list-item-supporting-text-color,var(--md-sys-color-on-surface-variant))}
.trail-support{font:500 12px/16px var(--md-ref-typeface-plain,Inter,sans-serif);color:var(--md-list-item-trailing-supporting-text-color,var(--md-sys-color-on-surface-variant));flex:none}
.start,.end{display:flex;align-items:center;flex:none;gap:10px;color:var(--md-list-item-leading-icon-color,var(--md-sys-color-on-surface-variant))}
.end{color:var(--md-list-item-trailing-icon-color,var(--md-sys-color-on-surface-variant))}
.start ::slotted([slot=start]){display:flex;align-items:center;justify-content:center}
.start ::slotted(md-icon),.end ::slotted(md-icon){--md-icon-size:24px}
.start ::slotted(img),.start ::slotted([slot=start][class~=avatar]){width:40px;height:40px;border-radius:50%;object-fit:cover}
.start:not(.has),.end:not(.has),.overline:not(.has),.support:not(.has),.trail-support:not(.has){display:none}
.overline.has{display:block}`;

const _supportsPopover = typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype;

const _textOf = el => (el.typeaheadText != null && el.typeaheadText !== '') ? el.typeaheadText : ((el.querySelector && el.querySelector('[slot=headline]')) || el).textContent.trim();

const ARROW_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5z"/></svg>';

const _placeAround = (s, A, placement = 'bottom', gap = 8) => {
  const vw = document.documentElement.clientWidth || innerWidth, vh = innerHeight, m = 8, cl = (v, a, b) => Math.max(a, Math.min(v, b));
  s.style.left = '0px'; s.style.top = '0px'; const W = s.offsetWidth, H = s.offsetHeight, [side0, al = 'center'] = placement.split('-');
  const fit = sd => {
    let x, y;
    if (sd === 'bottom' || sd === 'top') { y = sd === 'bottom' ? A.bottom + gap : A.top - gap - H; x = al === 'start' ? A.left : al === 'end' ? A.right - W : A.left + (A.width - W) / 2; }
    else { x = sd === 'right' ? A.right + gap : A.left - gap - W; y = al === 'start' ? A.top : al === 'end' ? A.bottom - H : A.top + (A.height - H) / 2; }
    return { x, y };
  };
  const over = p => p.x < m || p.y < m || p.x + W > vw - m || p.y + H > vh - m;
  let sd = side0, p = fit(sd);
  if (over(p)) { const o = { bottom: 'top', top: 'bottom', left: 'right', right: 'left' }[sd], q = fit(o); if (!over(q)) { sd = o; p = q; } }
  const x = cl(p.x, m, Math.max(m, vw - W - m)), y = cl(p.y, m, Math.max(m, vh - H - m));
  s.style.left = `${Math.round(x)}px`; s.style.top = `${Math.round(y)}px`;
  const ox = sd === 'right' ? 0 : sd === 'left' ? W : cl(A.left + A.width / 2 - x, 0, W), oy = sd === 'bottom' ? 0 : sd === 'top' ? H : cl(A.top + Math.min(A.height, 40) / 2 - y, 0, H);
  s.style.setProperty('--_o', `${ox}px ${oy}px`); return sd;
};

const _onTopLayer = (s, on) => { if (!_supportsPopover) return; try { on ? s.showPopover() : s.hidePopover(); } catch (e) { } };

const _resolveFor = el => { if (el._anchorP) return el._anchorP; const id = el.getAttribute('for'); if (id) { const r = el.getRootNode(); return (r.getElementById && r.getElementById(id)) || document.getElementById(id); } return el.parentElement || (el.getRootNode() && el.getRootNode().host) || null; };

const _SV_BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"/></svg>';

const _SV_SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14"/></svg>';

const _INTERACTIVE = 'button,a,input,textarea,select,[role=button],md-text-button,md-filled-button,md-filled-tonal-button,md-outlined-button,md-elevated-button,md-icon-button,md-filled-icon-button,md-filled-tonal-icon-button,md-outlined-icon-button,md-fab';

const _ISVG = inner => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const _IC = {
  kbd: _ISVG('<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M7 14h10"/>'),
  clock: _ISVG('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  edit: _ISVG('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
  cal: _ISVG('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
  prev: _ISVG('<path d="M15 6l-6 6 6 6"/>'), next: _ISVG('<path d="M9 6l6 6-6 6"/>'), down: _ISVG('<path d="M7 10l5 5 5-5"/>'), up: _ISVG('<path d="M7 14l5-5 5 5"/>')
};

const _pad2 = n => String(n).padStart(2, '0');

export { ARROW_SVG, CLOSE_SVG, DIS12, ITEM_LAYOUT, SWIPE_CSS, _IC, _INTERACTIVE, _SV_BACK, _SV_SEARCH, _SwipeCtl, _controlOf, _kbModality, _onTopLayer, _pad2, _placeAround, _reduceMotion, _resolveFor, _supportsPopover, _swipeActions, _textOf, _ticker, btnVars };

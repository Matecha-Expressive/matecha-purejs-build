/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// Core — design tokens (--md-sys-* / --mate-*), injectTokens(), MateCha (HCT dynamic colour engine)

/* ---- Tokens: --md-sys-color-* resolve to the MateUI palette (--mate-*) and fall back to built-in M3 purple ---- */
const MATE_LIGHT = {
  'bg-outer': '#E8E1F2', 'surface-bg': '#F6F1FA', 'surface-card': '#FFFFFF', 'surface-container': '#EFE9F6', 'surface-container-high': '#E8E0F2', 'surface-nav': '#F3EDF7',
  'primary': '#65558F', 'on-primary': '#FFFFFF', 'primary-container': '#E8DEF8', 'on-primary-container': '#21005D', 'secondary-container': '#E5DDF4',
  'tertiary-pink': '#F6ADFF', 'on-tertiary-pink': '#36003E', 'floating-purple': '#CBB7FF', 'on-floating-purple': '#2B175A',
  'text-primary': '#1D1B20', 'text-secondary': '#49454F', 'text-muted': '#79747E', 'outline': '#79747E', 'outline-variant': '#CAC4D0',
  'switch-track-off': '#E6E0E9', 'switch-thumb-off': '#79747E', 'dialog-bg': '#ECE6F0', 'snackbar-bg': '#322F35', 'snackbar-text': '#F5EFF7', 'seg-active-bg': '#5A5366', 'seg-active-text': '#FFFFFF',
  'shadow-back': '0 2px 6px rgba(45,29,82,.12)', 'shadow-floating': '0 6px 18px rgba(45,29,82,.18),0 2px 6px rgba(45,29,82,.10)',
  'shadow-menu': '0 8px 24px rgba(33,0,93,.16),0 2px 8px rgba(33,0,93,.08)', 'shadow-dialog': '0 16px 36px rgba(29,27,32,.22)'
};

const MATE_DARK = {
  'bg-outer': '#0F0D13', 'surface-bg': '#141218', 'surface-card': '#1D1B20', 'surface-container': '#211F26', 'surface-container-high': '#2B2930', 'surface-nav': '#1D1B20',
  'primary': '#D0BCFF', 'on-primary': '#381E72', 'primary-container': '#4F378B', 'on-primary-container': '#EADDFF', 'secondary-container': '#4A4458',
  'tertiary-pink': '#F2B8FF', 'on-tertiary-pink': '#52005E', 'floating-purple': '#4F378B', 'on-floating-purple': '#EADDFF',
  'text-primary': '#E6E0E9', 'text-secondary': '#CAC4D0', 'text-muted': '#938F99', 'outline': '#938F99', 'outline-variant': '#49454F',
  'switch-track-off': '#36343B', 'switch-thumb-off': '#938F99', 'dialog-bg': '#2B2930', 'snackbar-bg': '#E6E0E9', 'snackbar-text': '#322F35', 'seg-active-bg': '#4A4458', 'seg-active-text': '#E8DEF8',
  'shadow-back': '0 2px 8px rgba(0,0,0,.45)', 'shadow-floating': '0 6px 20px rgba(0,0,0,.55),0 2px 6px rgba(0,0,0,.35)',
  'shadow-menu': '0 8px 28px rgba(0,0,0,.60),0 2px 8px rgba(0,0,0,.40)', 'shadow-dialog': '0 18px 40px rgba(0,0,0,.70)'
};

const SYS_LIGHT = {
  'secondary': '#625B71', 'on-secondary': '#FFFFFF', 'on-secondary-container': '#1D192B', 'tertiary': '#7D5260', 'on-tertiary': '#FFFFFF',
  'error': '#B3261E', 'on-error': '#FFFFFF', 'error-container': '#F9DEDC', 'on-error-container': '#410E0B',
  'surface-dim': '#DED8E1', 'surface-bright': '#FEF7FF', 'surface-container-lowest': 'var(--mate-surface-card)', 'surface-container-low': '#F7F2FA', 'surface-container-highest': 'var(--mate-switch-track-off)',
  'surface-variant': '#E7E0EC', 'inverse-primary': '#D0BCFF', 'scrim': '#000000', 'shadow': '#2D1D52', 'surface-tint': 'var(--mate-primary)'
};

const SYS_DARK = {
  'secondary': '#CCC2DC', 'on-secondary': '#332D41', 'on-secondary-container': '#E8DEF8', 'tertiary': '#EFB8C8', 'on-tertiary': '#492532',
  'error': '#F2B8B5', 'on-error': '#601410', 'error-container': '#8C1D18', 'on-error-container': '#F9DEDC',
  'surface-dim': '#141218', 'surface-bright': '#3B383E', 'surface-container-lowest': 'var(--mate-bg-outer)', 'surface-container-low': '#1D1B20', 'surface-container-highest': 'var(--mate-switch-track-off)',
  'surface-variant': '#49454F', 'inverse-primary': '#6750A4', 'scrim': '#000000', 'shadow': '#000000', 'surface-tint': 'var(--mate-primary)'
};

const SYS_MAP = {
  'primary': 'var(--mate-primary)', 'on-primary': 'var(--mate-on-primary)', 'primary-container': 'var(--mate-primary-container)', 'on-primary-container': 'var(--mate-on-primary-container)',
  'secondary-container': 'var(--mate-secondary-container)', 'tertiary-container': 'var(--mate-tertiary-pink)', 'on-tertiary-container': 'var(--mate-on-tertiary-pink)',
  'surface': 'var(--mate-surface-bg)', 'background': 'var(--mate-surface-bg)', 'on-surface': 'var(--mate-text-primary)', 'on-background': 'var(--mate-text-primary)', 'on-surface-variant': 'var(--mate-text-secondary)',
  'surface-container': 'var(--mate-surface-container)', 'surface-container-high': 'var(--mate-surface-container-high)',
  'outline': 'var(--mate-outline)', 'outline-variant': 'var(--mate-outline-variant)', 'inverse-surface': 'var(--mate-snackbar-bg)', 'inverse-on-surface': 'var(--mate-snackbar-text)',
  'floating': 'var(--mate-floating-purple)', 'on-floating': 'var(--mate-on-floating-purple)'
};

const MATE_MOTION = '--mate-spring-fast:cubic-bezier(.34,1.56,.64,1);--mate-spring-spatial:cubic-bezier(.28,1.35,.48,1);--mate-ease-decel:cubic-bezier(.05,.7,.1,1);--mate-ease-accel:cubic-bezier(.3,0,.8,.15);';

const decl = (obj, pre) => Object.entries(obj).map(([k, v]) => `--${pre}${k}:${v};`).join('');

const tokenCSS = () => {
  const L = decl(MATE_LIGHT, 'mate-'), D = decl(MATE_DARK, 'mate-');
  const SL = decl(SYS_LIGHT, 'md-sys-color-'), SD = decl(SYS_DARK, 'md-sys-color-'), SM = decl(SYS_MAP, 'md-sys-color-');
  const FONT = '--md-ref-typeface-plain:Inter,-apple-system,BlinkMacSystemFont,sans-serif;--md-ref-typeface-brand:Inter,-apple-system,BlinkMacSystemFont,sans-serif;--md-icon-font:"Material Symbols Rounded","Material Symbols Outlined";';
  // :where() → zero specificity: any page / Material Theme Builder / MateUI :root rule wins.
  return `:where(:root){${L}${SL}${SM}${MATE_MOTION}${FONT}color-scheme:light dark}` +
    `@media (prefers-color-scheme:dark){:where(:root:not([data-theme=light])){${D}${SD}}}` +
    `:where([data-theme=dark]){${D}${SD}}:where([data-theme=light]){${L}${SL}}`;
};

export function injectTokens() {
  if (typeof document === 'undefined' || document.getElementById('matecha-tokens')) return;
  const st = document.createElement('style'); st.id = 'matecha-tokens'; st.textContent = tokenCSS();
  document.head.insertBefore(st, document.head.firstChild);
  if (!window.MATECHA_NO_FONTS && !document.querySelector('link[href*="Material+Symbols"],link[href*="Material%20Symbols"]')) {
    const l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,400..600,0..1,0'; document.head.appendChild(l);
    const f = document.createElement('link'); f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'; document.head.appendChild(f);
  }
}
injectTokens();

const MateCha = (() => {
  const srgbToLinear = c => { const v = c / 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
  const linearToSrgb = v => { const c = Math.max(0, Math.min(1, v)); return Math.round((c <= .0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - .055) * 255); };
  const hexToRgb = hex => { const h = hex.replace('#', ''), n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16); return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }; };
  const rgbToHex = (r, g, b) => '#' + [r, g, b].map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('').toUpperCase();
  const rgbToHct = (r, g, b) => {
    const lr = srgbToLinear(r), lg = srgbToLinear(g), lb = srgbToLinear(b);
    const x = lr * .4124564 + lg * .3575761 + lb * .1804375, y = lr * .2126729 + lg * .7151522 + lb * .0721750, z = lr * .0193339 + lg * .1191920 + lb * .9503041;
    const f = t => t > .008856 ? Math.cbrt(t) : (7.787 * t) + (16 / 116), fx = f(x / .95047), fy = f(y), fz = f(z / 1.08883);
    const a = 500 * (fx - fy), bl = 200 * (fy - fz); let hue = Math.atan2(bl, a) * 180 / Math.PI; if (hue < 0) hue += 360;
    return { hue, chroma: Math.hypot(a, bl), tone: Math.max(0, Math.min(100, 116 * fy - 16)) };
  };
  const hctToHex = (hue, chroma, tone) => {
    const t = Math.max(0, Math.min(100, tone)); if (t <= .5) return '#000000'; if (t >= 99.5) return '#FFFFFF';
    const rad = hue * Math.PI / 180; let lo = 0, hi = chroma, best = { r: 0, g: 0, b: 0 };
    for (let i = 0; i < 14; i++) {
      const mc = (lo + hi) / 2, a = Math.cos(rad) * mc, bl = Math.sin(rad) * mc, fy = (t + 16) / 116, fx = a / 500 + fy, fz = fy - bl / 200;
      const inv = q => (q * q * q > .008856) ? q * q * q : (q - 16 / 116) / 7.787, X = .95047 * inv(fx), Y = inv(fy), Z = 1.08883 * inv(fz);
      const lr = X * 3.2404542 + Y * -1.5371385 + Z * -.4985314, lg = X * -.9692660 + Y * 1.8760108 + Z * .0415560, lb = X * .0556434 + Y * -.2040259 + Z * 1.0572252;
      if ([lr, lg, lb].every(v => v >= -.001 && v <= 1.001)) { best = { r: linearToSrgb(lr), g: linearToSrgb(lg), b: linearToSrgb(lb) }; lo = mc; } else hi = mc;
    }
    return rgbToHex(best.r, best.g, best.b);
  };
  /** Same tonal / expressive / vibrant schemes as the MateUI HTML; additionally derives the fixed --md-sys-color-* roles. */
  function schemeFromSeed(seedHex, isDark, variant = 'tonal') {
    const { r, g, b } = hexToRgb(seedHex), hct = rgbToHct(r, g, b), h = hct.hue, ex = variant === 'expressive', ne = variant === 'vibrant', X = ex || ne;
    const baseC = ne ? Math.max(128, hct.chroma * 1.9) : ex ? Math.max(96, hct.chroma * 1.55) : Math.max(36, hct.chroma);
    const secC = ne ? Math.max(76, baseC * .68) : ex ? Math.max(54, baseC * .56) : Math.min(20, baseC * .36);
    const terC = ne ? Math.max(132, baseC * 1.15) : ex ? Math.max(108, baseC * 1.05) : Math.max(32, baseC * .72);
    const secH = ne ? (h + 34) % 360 : ex ? (h + 22) % 360 : h, terH = ne ? (h + 128) % 360 : ex ? (h + 92) % 360 : (h + 56) % 360;
    const nC = ne ? 18 : ex ? 13 : 6, nvC = ne ? 28 : ex ? 20 : 10;
    const P = t => hctToHex(h, baseC, t), S = t => hctToHex(secH, secC, t), T = t => hctToHex(terH, terC, t), N = t => hctToHex(h, nC, t), NV = t => hctToHex(h, nvC, t);
    const pick = (l, d) => isDark ? d : l;
    const tokens = isDark ? {
      '--mate-bg-outer': N(3), '--mate-surface-bg': N(6), '--mate-surface-card': N(12), '--mate-surface-container': N(15), '--mate-surface-container-high': N(20), '--mate-surface-nav': N(11),
      '--mate-primary': P(ne ? 76 : ex ? 78 : 80), '--mate-on-primary': P(14), '--mate-primary-container': P(ne ? 34 : ex ? 32 : 30), '--mate-on-primary-container': P(92), '--mate-secondary-container': S(ne ? 34 : ex ? 32 : 30),
      '--mate-tertiary-pink': T(ne ? 76 : ex ? 78 : 80), '--mate-on-tertiary-pink': T(14), '--mate-floating-purple': P(ne ? 38 : ex ? 35 : 32), '--mate-on-floating-purple': P(94),
      '--mate-text-primary': N(92), '--mate-text-secondary': NV(80), '--mate-text-muted': NV(62), '--mate-outline': NV(60), '--mate-outline-variant': NV(30), '--mate-switch-track-off': NV(24), '--mate-switch-thumb-off': NV(64),
      '--mate-dialog-bg': N(18), '--mate-snackbar-bg': N(92), '--mate-snackbar-text': N(16), '--mate-seg-active-bg': S(X ? 36 : 32), '--mate-seg-active-text': S(94)
    } : {
      '--mate-bg-outer': N(X ? 88 : 90), '--mate-surface-bg': N(X ? 95 : 96), '--mate-surface-card': N(100), '--mate-surface-container': N(X ? 91 : 93), '--mate-surface-container-high': N(X ? 87 : 90), '--mate-surface-nav': N(X ? 92 : 94),
      '--mate-primary': P(ne ? 46 : ex ? 44 : 40), '--mate-on-primary': P(100), '--mate-primary-container': P(ne ? 84 : ex ? 87 : 90), '--mate-on-primary-container': P(10), '--mate-secondary-container': S(ne ? 82 : ex ? 85 : 88),
      '--mate-tertiary-pink': T(ne ? 74 : ex ? 78 : 82), '--mate-on-tertiary-pink': T(10), '--mate-floating-purple': P(ne ? 74 : ex ? 77 : 80), '--mate-on-floating-purple': P(10),
      '--mate-text-primary': N(10), '--mate-text-secondary': NV(28), '--mate-text-muted': NV(46), '--mate-outline': NV(48), '--mate-outline-variant': NV(78), '--mate-switch-track-off': NV(88), '--mate-switch-thumb-off': NV(45),
      '--mate-dialog-bg': N(91), '--mate-snackbar-bg': N(18), '--mate-snackbar-text': N(96), '--mate-seg-active-bg': S(X ? 42 : 38), '--mate-seg-active-text': S(99)
    };
    const sys = {
      '--md-sys-color-secondary': pick(S(40), S(80)), '--md-sys-color-on-secondary': pick(S(100), S(20)), '--md-sys-color-on-secondary-container': pick(S(10), S(90)),
      '--md-sys-color-tertiary': pick(T(40), T(80)), '--md-sys-color-on-tertiary': pick(T(100), T(20)), '--md-sys-color-inverse-primary': pick(P(80), P(40)),
      '--md-sys-color-surface-variant': pick(NV(90), NV(30)), '--md-sys-color-surface-dim': pick(N(87), N(6)), '--md-sys-color-surface-bright': pick(N(98), N(24)),
      '--md-sys-color-surface-container-low': pick(N(96), N(10)), '--md-sys-color-surface-container-highest': pick(NV(88), NV(24))
    };
    return { hct, effectiveChroma: Math.round(baseC), tokens, sys };
  }
  const state = { seed: '#65558F', variant: 'tonal', dark: null, custom: false };
  const mq = typeof matchMedia !== 'undefined' ? matchMedia('(prefers-color-scheme: dark)') : null;
  const isDark = () => state.dark === null ? !!(mq && mq.matches) : state.dark;
  function apply(announce) {
    const root = document.documentElement, dark = isDark(); root.setAttribute('data-theme', dark ? 'dark' : 'light'); root.setAttribute('data-variant', state.variant);
    if (state.custom) { const s = schemeFromSeed(state.seed, dark, state.variant); for (const [k, v] of Object.entries({ ...s.tokens, ...s.sys })) root.style.setProperty(k, v); }
    root.dispatchEvent(new CustomEvent('mate-theme-change', { bubbles: true, detail: { seed: state.seed, variant: state.variant, dark } }));
  }
  if (mq && mq.addEventListener) mq.addEventListener('change', () => { if (state.dark === null) apply(); });
  const api = {
    version: '3.8.0', schemeFromSeed, hctToHex, rgbToHct, hexToRgb, rgbToHex, get state() { return { ...state, dark: isDark() }; },
    applyTheme(o = {}) { if (o.seed) { state.seed = o.seed; state.custom = true; } if (o.variant) state.variant = o.variant; if ('dark' in o) state.dark = o.dark === 'auto' ? null : !!o.dark; apply(); return api.state; },
    setSeed(hex, variant) { return api.applyTheme({ seed: hex, variant }); }, setVariant(v) { return api.applyTheme({ variant: v, seed: state.seed }); },
    setDark(d) { return api.applyTheme({ dark: d }); }, toggleDark() { return api.applyTheme({ dark: !isDark() }); },
    /** Remove everything MateCha wrote on <html>, restoring the built-in palette (or the page's own tokens). */
    resetTheme() { const root = document.documentElement; state.custom = false; state.dark = null; [...root.style].filter(p => p.startsWith('--mate-') || p.startsWith('--md-sys-color-')).forEach(p => root.style.removeProperty(p)); root.removeAttribute('data-theme'); root.removeAttribute('data-variant'); },
    toast(message, o = {}) { let sb = document.querySelector('md-snackbar[data-mate-toast]'); if (!sb) { sb = document.createElement('md-snackbar'); sb.setAttribute('data-mate-toast', ''); document.body.appendChild(sb); } return sb.show(message, o); }
  };
  return api;
})();

if (typeof window !== 'undefined') { window.MateCha = MateCha; }

export { MateCha };

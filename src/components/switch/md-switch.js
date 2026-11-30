/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-switch>

import '../focus-ring/md-focus-ring.js';
import '../ripple/md-ripple.js';
import { MdFormControl } from '../../core/form-control.js';
import { copyAria, css, defineElement } from '../../core/mate-element.js';

/* ---- Switch ---- HTML: 52x32 pill, 2px outline border, 16px thumb → 24px selected, squish on press (28x24 / 30x24) */
class MdSwitch extends MdFormControl {
  static props = { selected: { type: Boolean, reflect: true }, icons: { type: Boolean, reflect: true }, noIcons: { type: Boolean, attribute: 'no-icons', reflect: true }, showOnlySelectedIcon: { type: Boolean, attribute: 'show-only-selected-icon', reflect: true }, disabled: { type: Boolean, reflect: true }, required: { type: Boolean, reflect: true }, value: { type: String, default: 'on' }, name: { type: String, reflect: true } };
  static styles = css`
:host{display:inline-flex;vertical-align:top;position:relative;outline:none;-webkit-tap-highlight-color:transparent;cursor:pointer;
--_tw:var(--md-switch-track-width,52px);--_th:var(--md-switch-track-height,32px);
--_toff:var(--md-switch-track-color,var(--md-sys-color-surface-container-highest));--_oline:var(--md-switch-track-outline-color,var(--md-sys-color-outline));
--_ton:var(--md-switch-selected-track-color,var(--md-sys-color-primary));--_hoff:var(--md-switch-handle-color,var(--md-sys-color-outline));--_hon:var(--md-switch-selected-handle-color,var(--md-sys-color-on-primary));
--_ioff:var(--md-switch-icon-color,var(--md-sys-color-surface-container-highest));--_ion:var(--md-switch-selected-icon-color,var(--md-sys-color-primary))}
:host([disabled]){cursor:default;pointer-events:none}
.track{box-sizing:border-box;position:relative;width:var(--_tw);height:var(--_th);border-radius:999px;background:var(--_toff);border:2px solid var(--_oline);display:inline-flex;align-items:center;flex-shrink:0;
transition:background-color .28s ease,border-color .28s ease}
.thumb{position:absolute;top:50%;left:6px;width:16px;height:16px;margin-top:-8px;border-radius:999px;background:var(--_hoff);color:var(--_ioff);display:flex;align-items:center;justify-content:center;
transition:left .36s var(--mate-spring-fast),width .3s var(--mate-spring-fast),height .3s var(--mate-spring-fast),margin-top .3s var(--mate-spring-fast),background-color .25s ease,color .25s ease}
:host([icons]) .thumb{left:2px;width:24px;height:24px;margin-top:-12px}
:host([icons]:active) .thumb,:host([icons].pressing) .thumb{left:0;width:28px;height:28px;margin-top:-14px}
.thumb md-ripple{inset:-8px;border-radius:50%;--md-ripple-hover-color:var(--_oline);--md-ripple-pressed-color:var(--_oline)}
md-focus-ring{border-radius:999px}
.icon{position:absolute;display:flex;align-items:center;justify-content:center;width:16px;height:16px;opacity:0;transform:scale(.5);transition:opacity .2s,transform .3s var(--mate-spring-fast);pointer-events:none}
.icon svg{display:block;width:16px;height:16px;fill:currentColor}
:host([icons]) .icon.off{opacity:1;transform:none}:host([icons][selected]) .icon.off{opacity:0;transform:scale(.5)}
:host([selected]:not([no-icons])) .icon.on,:host([icons][selected]) .icon.on{opacity:1;transform:none}:host([show-only-selected-icon]:not([selected])) .icon.off{opacity:0}
:host([show-only-selected-icon]:not([selected])) .thumb{left:6px;width:16px;height:16px;margin-top:-8px}
:host(:active) .thumb,:host(.pressing) .thumb{left:0;width:28px;height:28px;margin-top:-14px}
:host([selected]) .track{background:var(--_ton);border-color:var(--_ton)}
:host([selected]) .thumb{left:22px;width:24px;height:24px;margin-top:-12px;background:var(--_hon);color:var(--_ion)}
:host([selected]:active) .thumb,:host([selected].pressing) .thumb{left:20px;width:28px;height:28px;margin-top:-14px}
:host([disabled]) .track{background:color-mix(in srgb,var(--md-sys-color-surface-container-highest) 12%,transparent);border-color:color-mix(in srgb,var(--md-sys-color-on-surface) 12%,transparent)}
:host([disabled]) .thumb{background:color-mix(in srgb,var(--md-sys-color-on-surface) 38%,transparent)}
:host([disabled][selected]) .track{background:color-mix(in srgb,var(--md-sys-color-on-surface) 12%,transparent);border-color:transparent}
:host([disabled][selected]) .thumb{background:var(--md-sys-color-surface)}
input{appearance:none;-webkit-appearance:none;position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:inherit;z-index:1}`;
  build() {
    this.shadowRoot.innerHTML = '<div class="track" part="track"><div class="thumb" part="handle"><md-ripple for="in"></md-ripple><span class="icon on"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></span><span class="icon off"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></span></div><md-focus-ring for="in" part="focus-ring"></md-focus-ring></div><input id="in" type="checkbox" role="switch">';
    this._in = this.$('input'); this._ariaDirty = true; this._custom = '';
    this._in.addEventListener('click', () => { if (this.disabled) return; this.selected = this._in.checked; this._sync(); });
    this._in.addEventListener('change', e => { e.stopPropagation(); this.redispatch(e); });
    const press = on => () => this.classList.toggle('pressing', on);
    this._in.addEventListener('pointerdown', press(true)); ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => this._in.addEventListener(t, press(false)));
  }
  _validate() { const v = this.required && !this.selected; this._internals.setValidity(v ? { valueMissing: true } : this._custom ? { customError: true } : {}, v ? 'Please turn this switch on if you want to proceed.' : this._custom, this._in); }
  _sync() { this._internals.setFormValue(this.selected ? this.value || 'on' : null); this._validate(); }
  update() {
    const i = this._in; i.checked = this.selected; i.disabled = this.disabled; i.required = this.required;
    if (this._ariaDirty) { copyAria(this, i); this._ariaDirty = false; }
    this._sync();
  }
  formResetCallback() { this.selected = this.hasAttribute('selected'); }
  formStateRestoreCallback(s) { this.selected = s === 'true'; }
}

defineElement('md-switch', MdSwitch);

export { MdSwitch };

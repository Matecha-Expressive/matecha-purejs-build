/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// <md-select-option> <md-filled-select> <md-outlined-select>

import '../field/md-field.js';
import { MateElement, css, defineElement } from '../../core/mate-element.js';
import { ARROW_SVG, _textOf } from '../../core/utils.js';
import { MdMenuItem } from '../menu/md-menu.js';

class MdSelectOption extends MdMenuItem {
  static props = { type: { type: String, reflect: true, default: 'option' }, value: { type: String, reflect: true }, displayText: { type: String, attribute: 'display-text' } };
  get isSelectOption() { return true; }
  get selectedOptionText() { return this.displayText || _textOf(this); }
}

defineElement('md-select-option', MdSelectOption);

class MdSelectBase extends MateElement {
  static formAssociated = true; static delegatesFocus = true;
  static fieldTag = 'md-outlined-field';
  static props = {
    quick: { type: Boolean, reflect: true }, required: { type: Boolean, reflect: true }, errorText: { type: String, attribute: 'error-text' }, label: { type: String }, supportingText: { type: String, attribute: 'supporting-text' },
    error: { type: Boolean, reflect: true }, menuPositioning: { type: String, attribute: 'menu-positioning', default: 'popover' }, clampMenuWidth: { type: Boolean, attribute: 'clamp-menu-width' }, typeaheadDelay: { type: Number, attribute: 'typeahead-delay', default: 200 },
    hasLeadingIcon: { type: Boolean, attribute: 'has-leading-icon', reflect: true }, displayText: { type: String, attribute: 'display-text' }, menuAlign: { type: String, attribute: 'menu-align', default: 'start' },
    disabled: { type: Boolean, reflect: true }, name: { type: String, reflect: true }, value: { type: String }, selectedIndex: { type: Number, attribute: 'selected-index', default: -1 }, open: { type: Boolean }
  };
  static styles = css`
:host{display:inline-flex;vertical-align:top;outline:none;-webkit-tap-highlight-color:transparent;--md-menu-container-color:var(--md-select-menu-container-color,var(--md-sys-color-surface-container))}
:host([disabled]){pointer-events:none}
md-filled-field,md-outlined-field{flex:1;min-width:0;cursor:pointer}
.area{flex:1;min-width:0;display:flex;align-items:center;align-self:stretch;outline:none;cursor:pointer;color:inherit;user-select:none;-webkit-user-select:none}
.text{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.arrow{display:inline-flex;width:24px;height:24px;transition:transform .3s var(--mate-spring-fast);color:var(--md-sys-color-on-surface-variant)}
.arrow svg{width:24px;height:24px;fill:currentColor}
:host([data-open]) .arrow{transform:rotate(180deg)}
:host([disabled]) .area{cursor:default}`;
  build() {
    const F = this.constructor.fieldTag;
    this.shadowRoot.innerHTML = `<${F} class="field" part="field"><slot name="leading-icon" slot="start"></slot><div class="area" part="select-area" role="combobox" tabindex="0" aria-haspopup="listbox" aria-expanded="false"><span class="text"></span></div><span class="arrow" slot="end">${ARROW_SVG}</span></${F}><md-menu class="menu" role="listbox" match-anchor-width default-focus="none"><slot></slot></md-menu>`;
    this._field = this.$('.field'); this._area = this.$('.area'); this._text = this.$('.text'); this._menu = this.$('.menu'); this._menu.anchorElement = this._field; this._menu.stayOpenOnFocusout = false;
    this._focused = false; this._nativeError = false; this._nativeErrorText = ''; this._customMsg = ''; this._typed = ''; this._ariaDirty = true;
    const slot = this.$('slot:not([name])'); slot.addEventListener('slotchange', () => this._initSel());
    const s = this.$('slot[name=leading-icon]'); const f = () => { this.hasLeadingIcon = s.assignedNodes().length > 0; }; s.addEventListener('slotchange', f); f();
    this._area.addEventListener('click', () => this._toggle()); this._area.addEventListener('keydown', e => this._key(e));
    this._area.addEventListener('focus', () => { this._focused = true; this._schedule(); }); this._area.addEventListener('blur', () => { this._focused = false; this._schedule(); });
    this._menu.addEventListener('close-menu', e => { const it = e.detail && e.detail.initiator; if (it && it.isSelectOption && !it.disabled) { this._choose(it, true); } });
    for (const n of ['opening', 'opened', 'closing', 'closed']) this._menu.addEventListener(n, e => { if (e.target !== this._menu) return; e.stopPropagation(); if (n === 'opening') { this._p.open = true; this.toggleAttribute('data-open', true); this._area.setAttribute('aria-expanded', 'true'); } if (n === 'closing') { this._p.open = false; this.toggleAttribute('data-open', false); this._area.setAttribute('aria-expanded', 'false'); } this._schedule(); this.emit(n, { bubbles: false, composed: false }); });
    this.addEventListener('invalid', () => { this._nativeError = true; this._nativeErrorText = this.validationMessage; this._schedule(); });
  }
  get options() { return Array.from(this.children).filter(c => c.isSelectOption); }
  get selectedOptions() { const o = this.options[this.selectedIndex]; return o ? [o] : []; }
  _initSel() {
    const o = this.options; if (!o.length) { this._sync(); return; }
    let i = this.value ? o.findIndex(x => x.value === this.value) : -1; if (i < 0) i = o.findIndex(x => x.hasAttribute('selected') || x.selected); if (i < 0 && this.selectedIndex >= 0 && this.selectedIndex < o.length) i = this.selectedIndex;
    this._apply(i); this._schedule();
  }
  _apply(i) { const o = this.options; o.forEach((x, n) => { x.selected = n === i; x._schedule && x._schedule(); }); this._p.selectedIndex = i; this._p.value = i >= 0 ? (o[i].value ?? '') : ''; this._sync(); }
  _choose(opt, user) {
    const o = this.options, i = o.indexOf(opt); if (i < 0) return; const changed = i !== this.selectedIndex; this._apply(i); this._nativeError = false; this._schedule();
    if (user && changed) { this.emit('input', { bubbles: true, composed: true }); this.emit('change', { bubbles: true }); }
  }
  select(v) { const o = this.options.find(x => x.value === v); if (o) this._apply(this.options.indexOf(o)); this._schedule(); }
  selectIndex(i) { const o = this.options[i]; if (o) { this._apply(i); this._schedule(); } }
  reset() { const o = this.options; let i = o.findIndex(x => x.hasAttribute('selected')); this._apply(i); this._nativeError = false; this._schedule(); }
  _toggle() { if (this.disabled) return; this.open ? this._menu.close() : this._openMenu(); }
  _openMenu() { if (this.disabled) return; const o = this.options; this._menu.initialFocusItem = o[this.selectedIndex] || o.find(x => !x.disabled); this._menu.quick = this.quick; this._menu.positioning = this.menuPositioning; this._menu.clampWidth = this.clampMenuWidth; this._menu.anchorCorner = 'end-start'; this._menu.menuCorner = 'start-start'; this._menu.typeaheadDelay = this.typeaheadDelay; this._menu.yOffset = -1; this._menu.open = true; }
  get _opts() { return this.options.filter(x => !x.disabled); }
  _key(e) {
    if (this.disabled) return;
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); if (!this.open) this._openMenu(); return; }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && !this.open) {
      clearTimeout(this._tt); this._typed += e.key.toLowerCase(); this._tt = setTimeout(() => { this._typed = ''; }, this.typeaheadDelay);
      const hit = this._opts.find(x => _textOf(x).toLowerCase().startsWith(this._typed)); if (hit) this._choose(hit, true);
    }
  }
  _sync() {
    if (!this._internals) return;
    const sel = this.options[this.selectedIndex]; this._internals.setFormValue(this.disabled ? null : (sel ? sel.value : null));
    if (this.required && !sel) this._internals.setValidity({ valueMissing: true }, 'Please select an item in the list.', this._area);
    else if (this._customMsg) this._internals.setValidity({ customError: true }, this._customMsg, this._area); else this._internals.setValidity({});
  }
  update() {
    const o = this.options, sel = o[this.selectedIndex];
    if (this.value && (!sel || sel.value !== this.value)) { const i = o.findIndex(x => x.value === this.value); if (i >= 0 && i !== this.selectedIndex) this._apply(i); }
    else if (!this.value && sel && sel.value) { /* value cleared */ this._apply(-1); }
    const cur = this.options[this.selectedIndex], txt = this.displayText || (cur ? cur.selectedOptionText : '');
    this._text.textContent = txt; const f = this._field;
    f.disabled = this.disabled; f.error = this.error || this._nativeError; f.focused = this._focused || this.open; f.label = this.label; f.populated = !!txt; f.required = this.required;
    f.supportingText = this.supportingText; f.errorText = this.errorText || this._nativeErrorText; f.count = -1; f.max = -1;
    const al = this.getAttribute('aria-label') || this.label; al ? this._area.setAttribute('aria-label', al) : this._area.removeAttribute('aria-label');
    this._area.setAttribute('aria-disabled', String(this.disabled)); this._area.tabIndex = this.disabled ? -1 : 0; this._area.setAttribute('aria-invalid', String(f.error));
    if (this._menu.open !== this.open && this._p.open !== undefined) { if (this.open) this._openMenu(); else this._menu.close(); }
    this._sync();
  }
  get form() { return this._internals ? this._internals.form : null; } get labels() { return this._internals ? this._internals.labels : []; }
  get validity() { return this._internals.validity; } get validationMessage() { return this._internals.validationMessage; } get willValidate() { return this._internals.willValidate; }
  checkValidity() { this._sync(); return this._internals.checkValidity(); }
  reportValidity() { this._sync(); const ok = this._internals.checkValidity(); if (!ok) { this._nativeError = true; this._nativeErrorText = this.validationMessage; this._schedule(); } return ok; }
  setCustomValidity(m) { this._customMsg = m || ''; this._sync(); }
  focus(o) { this._area && this._area.focus(o); } blur() { this._area && this._area.blur(); }
  formResetCallback() { this.reset(); } formStateRestoreCallback(s) { this.select(String(s)); } formDisabledCallback(d) { this.disabled = d; }
}

class MdFilledSelect extends MdSelectBase { static fieldTag = 'md-filled-field'; }

class MdOutlinedSelect extends MdSelectBase { static fieldTag = 'md-outlined-field'; }

defineElement('md-filled-select', MdFilledSelect);

 defineElement('md-outlined-select', MdOutlinedSelect);

export { MdFilledSelect, MdOutlinedSelect, MdSelectBase, MdSelectOption };

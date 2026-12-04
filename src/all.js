/**
 * @license
 * matecha — Material 3 Expressive web components. Apache-2.0.
 * API-compatible with @material/web v2.5.0; from-scratch, dependency-free implementation.
 */
// Every component + the MateCha global. Import a single component file instead to load only that component.

export { MateElement, defineElement, css, BASE_CSS, MOTION } from './core/mate-element.js';
export { MateCha, injectTokens } from './core/tokens.js';

import './components/ripple/md-ripple.js';
import './components/focus-ring/md-focus-ring.js';
import './components/elevation/md-elevation.js';
import './components/icon/md-icon.js';
import './components/divider/md-divider.js';
import './components/button/md-button.js';
import './components/icon-button/md-icon-button.js';
import './components/fab/md-fab.js';
import './components/checkbox/md-checkbox.js';
import './components/radio/md-radio.js';
import './components/switch/md-switch.js';
import './components/slider/md-slider.js';
import './components/progress/md-progress.js';
import './components/chip/md-chip.js';
import './components/tabs/md-tabs.js';
import './components/list/md-list.js';
import './components/field/md-field.js';
import './components/text-field/md-text-field.js';
import './components/menu/md-menu.js';
import './components/select/md-select.js';
import './components/search-bar/md-search-bar.js';
import './components/dialog/md-dialog.js';
import './components/connected-button-group/md-connected-button-group.js';
import './components/button-group/md-button-group.js';
import './components/split-button/md-split-button.js';
import './components/segmented-button/md-segmented-button.js';
import './components/fab-menu/md-fab-menu.js';
import './components/navigation-bar/md-navigation-bar.js';
import './components/navigation-drawer/md-navigation-drawer.js';
import './components/top-app-bar/md-top-app-bar.js';
import './components/snackbar/md-snackbar.js';
import './components/tooltip/md-tooltip.js';
import './components/card/md-card.js';
import './components/badge/md-badge.js';
import './components/avatar/md-avatar.js';
import './components/loading-indicator/md-loading-indicator.js';
import './components/toolbar/md-toolbar.js';
import './components/swipe/md-swipe.js';
import './components/switch-bar/md-switch-bar.js';
import './components/top-popup/md-top-popup.js';
import './components/pull-to-refresh/md-pull-to-refresh.js';
import './components/search-view/md-search-view.js';
import './components/navigation-rail/md-navigation-rail.js';
import './components/toggle-button/md-toggle-button.js';
import './components/bottom-app-bar/md-bottom-app-bar.js';
import './components/bottom-sheet/md-bottom-sheet.js';
import './components/side-sheet/md-side-sheet.js';
import './components/carousel/md-carousel.js';
import './components/text-field-group/md-text-field-group.js';
import './components/fab-toolbar/md-fab-toolbar.js';
import './components/time-picker/md-time-picker.js';
import './components/date-picker/md-date-picker.js';

export { MdRipple } from './components/ripple/md-ripple.js';
export { MdFocusRing } from './components/focus-ring/md-focus-ring.js';
export { MdElevation } from './components/elevation/md-elevation.js';
export { MdIcon } from './components/icon/md-icon.js';
export { MdDivider } from './components/divider/md-divider.js';
export { MdButtonBase, MdElevatedButton, MdFilledButton, MdFilledTonalButton, MdOutlinedButton, MdTextButton } from './components/button/md-button.js';
export { MdFilledIconButton, MdFilledTonalIconButton, MdIconButton, MdIconButtonBase, MdOutlinedIconButton } from './components/icon-button/md-icon-button.js';
export { MdBrandedFab, MdFab, MdFabBase } from './components/fab/md-fab.js';
export { MdCheckbox } from './components/checkbox/md-checkbox.js';
export { MdRadio } from './components/radio/md-radio.js';
export { MdSwitch } from './components/switch/md-switch.js';
export { MdSlider } from './components/slider/md-slider.js';
export { MdCircularProgress, MdLinearProgress, MdProgressBase } from './components/progress/md-progress.js';
export { MdAssistChip, MdChip, MdChipSet, MdFilterChip, MdInputChip, MdSuggestionChip } from './components/chip/md-chip.js';
export { MdPrimaryTab, MdSecondaryTab, MdTabBase, MdTabs } from './components/tabs/md-tabs.js';
export { MdItem, MdList, MdListItem } from './components/list/md-list.js';
export { MdFieldBase, MdFilledField, MdOutlinedField } from './components/field/md-field.js';
export { MdFilledTextField, MdOutlinedTextField, MdTextFieldBase } from './components/text-field/md-text-field.js';
export { MdMenu, MdMenuItem, MdSubMenu } from './components/menu/md-menu.js';
export { MdFilledSelect, MdOutlinedSelect, MdSelectBase, MdSelectOption } from './components/select/md-select.js';
export { MdSearchBar } from './components/search-bar/md-search-bar.js';
export { MdDialog } from './components/dialog/md-dialog.js';
export { MdConnectedButton, MdConnectedButtonGroup } from './components/connected-button-group/md-connected-button-group.js';
export { MdButtonGroup, MdVerticalButtonGroup } from './components/button-group/md-button-group.js';
export { MdSplitButton } from './components/split-button/md-split-button.js';
export { MdOutlinedSegmentedButton, MdOutlinedSegmentedButtonSet, MdSegmentedButton, MdSegmentedButtonSet } from './components/segmented-button/md-segmented-button.js';
export { MdFabMenu, MdFabMenuItem } from './components/fab-menu/md-fab-menu.js';
export { MdNavigationBar, MdNavigationTab } from './components/navigation-bar/md-navigation-bar.js';
export { MdNavigationDrawer, MdNavigationDrawerDivider, MdNavigationDrawerHeader, MdNavigationDrawerItem } from './components/navigation-drawer/md-navigation-drawer.js';
export { MdTopAppBar } from './components/top-app-bar/md-top-app-bar.js';
export { MdSnackbar } from './components/snackbar/md-snackbar.js';
export { MdTooltip } from './components/tooltip/md-tooltip.js';
export { MdCard } from './components/card/md-card.js';
export { MdBadge } from './components/badge/md-badge.js';
export { MdAvatar } from './components/avatar/md-avatar.js';
export { MdLoadingIndicator } from './components/loading-indicator/md-loading-indicator.js';
export { MdToolbar } from './components/toolbar/md-toolbar.js';
export { MdSwipeAction, MdSwipeItem } from './components/swipe/md-swipe.js';
export { MdSwitchBar } from './components/switch-bar/md-switch-bar.js';
export { MdTopPopup } from './components/top-popup/md-top-popup.js';
export { MdPullToRefresh } from './components/pull-to-refresh/md-pull-to-refresh.js';
export { MdSearchView } from './components/search-view/md-search-view.js';
export { MdNavigationRail, MdNavigationRailItem } from './components/navigation-rail/md-navigation-rail.js';
export { MdToggleButton } from './components/toggle-button/md-toggle-button.js';
export { MdBottomAppBar } from './components/bottom-app-bar/md-bottom-app-bar.js';
export { MdBottomSheet } from './components/bottom-sheet/md-bottom-sheet.js';
export { MdSideSheet } from './components/side-sheet/md-side-sheet.js';
export { MdCarousel, MdCarouselItem } from './components/carousel/md-carousel.js';
export { MdTextFieldGroup } from './components/text-field-group/md-text-field-group.js';
export { MdFabToolbar, MdToolbarFab } from './components/fab-toolbar/md-fab-toolbar.js';
export { MdTimePicker } from './components/time-picker/md-time-picker.js';
export { MdDatePicker } from './components/date-picker/md-date-picker.js';

/* Registry (window.MateChaComponents) */
if (typeof window !== 'undefined') {
  window.MateChaComponents = {
    version: '3.8.0',
    materialWeb: ['md-assist-chip', 'md-branded-fab', 'md-checkbox', 'md-chip-set', 'md-circular-progress', 'md-dialog', 'md-divider', 'md-elevated-button', 'md-elevation', 'md-fab', 'md-filled-button', 'md-filled-field', 'md-filled-icon-button', 'md-filled-select', 'md-filled-text-field', 'md-filled-tonal-button', 'md-filled-tonal-icon-button', 'md-filter-chip', 'md-focus-ring', 'md-icon', 'md-icon-button', 'md-input-chip', 'md-item', 'md-linear-progress', 'md-list', 'md-list-item', 'md-menu', 'md-menu-item', 'md-outlined-button', 'md-outlined-field', 'md-outlined-icon-button', 'md-outlined-select', 'md-outlined-text-field', 'md-primary-tab', 'md-radio', 'md-ripple', 'md-secondary-tab', 'md-select-option', 'md-slider', 'md-sub-menu', 'md-suggestion-chip', 'md-switch', 'md-tabs', 'md-text-button'],
    expressive: ['md-connected-button-group', 'md-connected-button', 'md-split-button', 'md-segmented-button-set', 'md-segmented-button', 'md-outlined-segmented-button-set', 'md-outlined-segmented-button', 'md-fab-menu', 'md-fab-menu-item', 'md-navigation-bar', 'md-navigation-tab', 'md-navigation-drawer', 'md-navigation-drawer-item', 'md-navigation-drawer-header', 'md-navigation-drawer-divider', 'md-top-app-bar', 'md-snackbar', 'md-tooltip', 'md-card', 'md-badge', 'md-avatar', 'md-loading-indicator', 'md-toolbar', 'md-swipe-item', 'md-swipe-action', 'md-search-bar']
  };
}

if (typeof window !== 'undefined' && window.MateChaComponents) {
  window.MateChaComponents.version = '3.7.0';
  window.MateChaComponents.expressive.push('md-switch-bar', 'md-top-popup', 'md-pull-to-refresh', 'md-search-view', 'md-navigation-rail', 'md-navigation-rail-item');
}

if (typeof window !== 'undefined' && window.MateChaComponents) {
  window.MateChaComponents.version = '3.7.0';
  window.MateChaComponents.expressive.push('md-toggle-button', 'md-bottom-app-bar', 'md-bottom-sheet', 'md-carousel', 'md-carousel-item', 'md-text-field-group');
}

if (typeof window !== 'undefined' && window.MateChaComponents) {
  window.MateChaComponents.version = '3.8.0';
  window.MateChaComponents.expressive.push('md-fab-toolbar', 'md-toolbar-fab', 'md-time-picker', 'md-date-picker');
}

if (typeof window !== 'undefined' && window.MateChaComponents) {
  window.MateChaComponents.version = '4.0.0';
  window.MateChaComponents.expressive.push('md-button-group', 'md-vertical-button-group', 'md-side-sheet');
}

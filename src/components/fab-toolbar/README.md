# Fab Toolbar

`<md-toolbar-fab>` · `<md-fab-toolbar>`

![preview](./preview.png)

> Floating or standard pill toolbar with an optional fab slot.

## Usage

Load just this component (its dependencies are imported automatically):

```html
<script type="module" src="./src/components/fab-toolbar/md-fab-toolbar.js"></script>
```

```js
import './src/components/fab-toolbar/md-fab-toolbar.js';
```

Also registers: `focus-ring`, `ripple` (used inside the shadow DOM).

## API

### `<md-toolbar-fab>`

Class `MdToolbarFab`

| Attribute | Property | Type | Default | Reflects |
|---|---|---|---|---|
| `disabled` | `disabled` | Boolean |  | ✓ |
| `vertical` | `vertical` | Boolean |  | ✓ |
| `label` | `label` | String |  |  |

**Methods:** `focus()`

**Slots:** `(default)`

**CSS parts:** `button`

### `<md-fab-toolbar>`

Class `MdFabToolbar`

| Attribute | Property | Type | Default | Reflects |
|---|---|---|---|---|
| `expanded` | `expanded` | Boolean |  | ✓ |
| `horizontal` | `horizontal` | Boolean |  | ✓ |
| `variant` | `variant` | String | `'vibrant'` | ✓ |
| `auto-close` | `autoClose` | Boolean |  | ✓ |

**Methods:** `toggle()`, `show()`, `close()`

**Events:** `toggle`, `expanded-change`

**Slots:** `fab`, `(default)`

**CSS parts:** `toolbar`

## CSS custom properties

<details><summary>10 tokens</summary>

- `--md-fab-toolbar-container-color`
- `--md-fab-toolbar-icon-color`
- `--md-icon-button-hover-icon-color`
- `--md-icon-button-icon-color`
- `--md-icon-button-pressed-container-color`
- `--md-icon-button-pressed-icon-color`
- `--md-icon-button-pressed-rotation`
- `--md-icon-size`
- `--md-toolbar-fab-container-color`
- `--md-toolbar-fab-icon-color`

</details>

## Notes

`variant`: vibrant · standard · primary · tertiary · surface · error. `vertical` lays it out as a column. Slots: default (actions) and `fab`. New in 3.8.0: `distribute` stretches the toolbar to its container and spaces the actions evenly, and `md-toolbar-fab` is the highlighted pill FAB that sits between the icons (it turns upright when the toolbar is `vertical`). Tokens: `--md-toolbar-fab-container-color`, `--md-toolbar-fab-icon-color`. To expand a FAB into a toolbar, see FAB toolbar.

## Examples

Live demos: `index.html#/toolbars`

### Toolbar FAB (3.8.0)

```html
<md-toolbar><md-icon-button aria-label="Search"><md-icon>search</md-icon></md-icon-button><md-icon-button aria-label="Delete"><md-icon>delete</md-icon></md-icon-button><md-toolbar-fab label="Add"><md-icon>add</md-icon></md-toolbar-fab><md-icon-button aria-label="Archive"><md-icon>archive</md-icon></md-icon-button><md-icon-button aria-label="More"><md-icon>more_vert</md-icon></md-icon-button></md-toolbar><md-toolbar vertical><md-icon-button aria-label="Search"><md-icon>search</md-icon></md-icon-button><md-toolbar-fab label="Add"><md-icon>add</md-icon></md-toolbar-fab><md-icon-button aria-label="Delete"><md-icon>delete</md-icon></md-icon-button></md-toolbar>
```

### distribute (3.8.0)

```html
<md-toolbar distribute style="width:100%"><md-icon-button aria-label="Home"><md-icon>home</md-icon></md-icon-button><md-icon-button aria-label="Search"><md-icon>search</md-icon></md-icon-button><md-toolbar-fab label="Add"><md-icon>add</md-icon></md-toolbar-fab><md-icon-button aria-label="Favorites"><md-icon>favorite</md-icon></md-icon-button><md-icon-button aria-label="Settings"><md-icon>settings</md-icon></md-icon-button></md-toolbar>
```

### Vertical (opens upwards)

```html
<div style="width:100%;height:320px;display:flex;align-items:flex-end;justify-content:center"><md-fab-toolbar><md-fab slot="fab" variant="tertiary" aria-label="Add"><md-icon slot="icon">add</md-icon></md-fab><md-icon-button aria-label="Edit"><md-icon>edit</md-icon></md-icon-button><md-icon-button aria-label="Share"><md-icon>share</md-icon></md-icon-button><md-icon-button aria-label="Delete"><md-icon>delete</md-icon></md-icon-button></md-fab-toolbar></div>
```

### Horizontal

```html
<div style="width:100%;display:flex;justify-content:flex-end"><md-fab-toolbar horizontal><md-fab slot="fab" variant="tertiary" aria-label="Add"><md-icon slot="icon">add</md-icon></md-fab><md-icon-button aria-label="Edit"><md-icon>edit</md-icon></md-icon-button><md-icon-button aria-label="Share"><md-icon>share</md-icon></md-icon-button><md-icon-button aria-label="Delete"><md-icon>delete</md-icon></md-icon-button></md-fab-toolbar></div>
```

### Variants with auto-close

```html
<div style="width:100%;height:320px;display:flex;align-items:flex-end;justify-content:space-around"><md-fab-toolbar auto-close><md-fab slot="fab" variant="tertiary" aria-label="Add"><md-icon slot="icon">add</md-icon></md-fab><md-icon-button aria-label="Edit"><md-icon>edit</md-icon></md-icon-button><md-icon-button aria-label="Share"><md-icon>share</md-icon></md-icon-button><md-icon-button aria-label="Delete"><md-icon>delete</md-icon></md-icon-button></md-fab-toolbar><md-fab-toolbar auto-close variant="tonal"><md-fab slot="fab" variant="tertiary" aria-label="Add"><md-icon slot="icon">add</md-icon></md-fab><md-icon-button aria-label="Edit"><md-icon>edit</md-icon></md-icon-button><md-icon-button aria-label="Share"><md-icon>share</md-icon></md-icon-button><md-icon-button aria-label="Delete"><md-icon>delete</md-icon></md-icon-button></md-fab-toolbar><md-fab-toolbar auto-close variant="filled"><md-fab slot="fab" variant="tertiary" aria-label="Add"><md-icon slot="icon">add</md-icon></md-fab><md-icon-button aria-label="Edit"><md-icon>edit</md-icon></md-icon-button><md-icon-button aria-label="Share"><md-icon>share</md-icon></md-icon-button><md-icon-button aria-label="Delete"><md-icon>delete</md-icon></md-icon-button></md-fab-toolbar></div>
```

### Open from code

```html
<div style="width:100%;height:320px;display:flex;align-items:flex-end;justify-content:space-between"><md-outlined-button onclick="ft1.show()">Show toolbar</md-outlined-button><md-fab-toolbar id="ft1"><md-fab slot="fab" variant="tertiary" aria-label="Add"><md-icon slot="icon">add</md-icon></md-fab><md-icon-button aria-label="Edit"><md-icon>edit</md-icon></md-icon-button><md-icon-button aria-label="Share"><md-icon>share</md-icon></md-icon-button><md-icon-button aria-label="Delete"><md-icon>delete</md-icon></md-icon-button></md-fab-toolbar></div>
```

---
<sub>Generated by `scripts/build-docs.mjs` from the sources and `index.html` — do not edit by hand.</sub>

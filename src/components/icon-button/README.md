# Icon Button

`<md-icon-button>` · `<md-filled-icon-button>` · `<md-filled-tonal-icon-button>` · `<md-outlined-icon-button>`

![preview](./preview.png)

> Standard, filled, tonal and outlined icon buttons, plus toggle.

## Usage

Load just this component (its dependencies are imported automatically):

```html
<script type="module" src="./src/components/icon-button/md-icon-button.js"></script>
```

```js
import './src/components/icon-button/md-icon-button.js';
```

## API

### `<md-icon-button>` · `<md-filled-icon-button>` · `<md-filled-tonal-icon-button>` · `<md-outlined-icon-button>`

Class `MdIconButton`, `MdFilledIconButton`, `MdFilledTonalIconButton`, `MdOutlinedIconButton` — extends `MdButtonBase`, `MdIconButtonBase`

| Attribute | Property | Type | Default | Reflects |
|---|---|---|---|---|
| `disabled` | `disabled` | Boolean |  | ✓ |
| `soft-disabled` | `softDisabled` | Boolean |  | ✓ |
| `href` | `href` | String |  | ✓ |
| `download` | `download` | String |  | ✓ |
| `target` | `target` | String |  | ✓ |
| `trailing-icon` | `trailingIcon` | Boolean |  | ✓ |
| `has-icon` | `hasIcon` | Boolean |  | ✓ |
| `type` | `type` | String | `"submit"` | ✓ |
| `value` | `value` | String |  | ✓ |
| `name` | `name` | String |  | ✓ |
| `toggle` | `toggle` | Boolean |  | ✓ |
| `selected` | `selected` | Boolean |  | ✓ |
| `shape` | `shape` | String |  | ✓ |
| `size` | `size` | String |  | ✓ |
| `flip-icon-in-rtl` | `flipIconInRtl` | Boolean |  | ✓ |
| `aria-label-selected` | `ariaLabelSelected` | String |  |  |

**Other properties:** `form`, `labels`

**Methods:** `contentHTML()`, `focus()`, `blur()`, `click()`

**Events:** `input`, `change`

**Slots:** `icon`, `(default)`, `selected`

**CSS parts:** `button`, `focus-ring`, `elevation`, `ripple`

## CSS custom properties

<details><summary>45 tokens</summary>

- `--md-filled-icon-button-container-shape`
- `--md-filled-icon-button-container-width`
- `--md-filled-icon-button-icon-color`
- `--md-filled-icon-button-pressed-container-shape`
- `--md-filled-icon-button-pressed-state-layer-opacity`
- `--md-filled-icon-button-selected-container-color`
- `--md-filled-icon-button-selected-container-shape`
- `--md-filled-icon-button-selected-icon-color`
- `--md-filled-icon-button-selected-pressed-container-shape`
- `--md-filled-icon-button-unselected-icon-color`
- `--md-filled-tonal-icon-button-container-shape`
- `--md-filled-tonal-icon-button-container-width`
- `--md-filled-tonal-icon-button-icon-color`
- `--md-filled-tonal-icon-button-pressed-container-shape`
- `--md-filled-tonal-icon-button-pressed-state-layer-opacity`
- `--md-filled-tonal-icon-button-selected-container-color`
- `--md-filled-tonal-icon-button-selected-container-shape`
- `--md-filled-tonal-icon-button-selected-icon-color`
- `--md-filled-tonal-icon-button-selected-pressed-container-shape`
- `--md-filled-tonal-icon-button-unselected-icon-color`
- `--md-icon-button-container-shape`
- `--md-icon-button-container-width`
- `--md-icon-button-icon-color`
- `--md-icon-button-icon-size`
- `--md-icon-button-pressed-container-color`
- `--md-icon-button-pressed-container-shape`
- `--md-icon-button-pressed-rotation`
- `--md-icon-button-pressed-state-layer-opacity`
- `--md-icon-button-pressed-toggle-rotation`
- `--md-icon-button-selected-container-color`
- `--md-icon-button-selected-container-shape`
- `--md-icon-button-selected-icon-color`
- `--md-icon-button-selected-pressed-container-shape`
- `--md-icon-button-unselected-icon-color`
- `--md-icon-size`
- `--md-outlined-icon-button-container-shape`
- `--md-outlined-icon-button-container-width`
- `--md-outlined-icon-button-icon-color`
- `--md-outlined-icon-button-pressed-container-shape`
- `--md-outlined-icon-button-pressed-state-layer-opacity`
- `--md-outlined-icon-button-selected-container-color`
- `--md-outlined-icon-button-selected-container-shape`
- `--md-outlined-icon-button-selected-icon-color`
- `--md-outlined-icon-button-selected-pressed-container-shape`
- `--md-outlined-icon-button-unselected-icon-color`

</details>

## Examples

Live demos: `index.html#/icon-buttons`

### Variants

```html
<md-icon-button><md-icon>favorite</md-icon></md-icon-button><md-filled-icon-button><md-icon>favorite</md-icon></md-filled-icon-button><md-filled-tonal-icon-button><md-icon>favorite</md-icon></md-filled-tonal-icon-button><md-outlined-icon-button><md-icon>favorite</md-icon></md-outlined-icon-button><md-icon-button toggle><md-icon>star</md-icon><md-icon slot="selected">star</md-icon></md-icon-button>
```

### Sizes xs to xl (3.7.0)

```html
<md-filled-tonal-icon-button size="xs"><md-icon>favorite</md-icon></md-filled-tonal-icon-button><md-filled-tonal-icon-button size="s"><md-icon>favorite</md-icon></md-filled-tonal-icon-button><md-filled-tonal-icon-button size="m"><md-icon>favorite</md-icon></md-filled-tonal-icon-button><md-filled-tonal-icon-button size="l"><md-icon>favorite</md-icon></md-filled-tonal-icon-button><md-filled-tonal-icon-button size="xl"><md-icon>favorite</md-icon></md-filled-tonal-icon-button>
```

---
<sub>Generated by `scripts/build-docs.mjs` from the sources and `index.html` — do not edit by hand.</sub>

# Button

`<md-elevated-button>` · `<md-filled-button>` · `<md-filled-tonal-button>` · `<md-outlined-button>` · `<md-text-button>`

![preview](./preview.png)

> Five button types, with icons, square shape and full-width block. Shapes morph on press.

## Usage

Load just this component (its dependencies are imported automatically):

```html
<script type="module" src="./src/components/button/md-button.js"></script>
```

```js
import './src/components/button/md-button.js';
```

Also registers: `elevation`, `focus-ring`, `ripple` (used inside the shadow DOM).

## API

### `<md-elevated-button>` · `<md-filled-button>` · `<md-filled-tonal-button>` · `<md-outlined-button>` · `<md-text-button>`

Class `MdElevatedButton`, `MdFilledButton`, `MdFilledTonalButton`, `MdOutlinedButton`, `MdTextButton` — extends `MdButtonBase`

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

**Other properties:** `form`, `labels`

**Methods:** `contentHTML()`, `focus()`, `blur()`, `click()`

**Events:** `input`, `change`

**Slots:** `icon`, `(default)`

**CSS parts:** `button`, `focus-ring`, `elevation`, `ripple`

## CSS custom properties

<details><summary>85 tokens</summary>

- `--md-block-button-height`
- `--md-block-button-shape`
- `--md-button-icon-size`
- `--md-elevated-button-container-color`
- `--md-elevated-button-container-height`
- `--md-elevated-button-container-shape`
- `--md-elevated-button-hover-state-layer-color`
- `--md-elevated-button-icon-color`
- `--md-elevated-button-label-text-color`
- `--md-elevated-button-outline-color`
- `--md-elevated-button-pressed-container-shape`
- `--md-elevated-button-pressed-state-layer-color`
- `--md-elevated-button-pressed-state-layer-opacity`
- `--md-elevated-button-selected-container-color`
- `--md-elevated-button-selected-container-shape`
- `--md-elevated-button-selected-label-text-color`
- `--md-elevated-button-selected-pressed-container-shape`
- `--md-elevated-button-unselected-container-color`
- `--md-elevated-button-unselected-label-text-color`
- `--md-filled-button-container-color`
- `--md-filled-button-container-height`
- `--md-filled-button-container-shape`
- `--md-filled-button-hover-state-layer-color`
- `--md-filled-button-icon-color`
- `--md-filled-button-label-text-color`
- `--md-filled-button-outline-color`
- `--md-filled-button-pressed-container-shape`
- `--md-filled-button-pressed-state-layer-color`
- `--md-filled-button-pressed-state-layer-opacity`
- `--md-filled-button-selected-container-color`
- `--md-filled-button-selected-container-shape`
- `--md-filled-button-selected-label-text-color`
- `--md-filled-button-selected-pressed-container-shape`
- `--md-filled-button-unselected-container-color`
- `--md-filled-button-unselected-label-text-color`
- `--md-filled-tonal-button-container-color`
- `--md-filled-tonal-button-container-height`
- `--md-filled-tonal-button-container-shape`
- `--md-filled-tonal-button-hover-state-layer-color`
- `--md-filled-tonal-button-icon-color`
- `--md-filled-tonal-button-label-text-color`
- `--md-filled-tonal-button-outline-color`
- `--md-filled-tonal-button-pressed-container-shape`
- `--md-filled-tonal-button-pressed-state-layer-color`
- `--md-filled-tonal-button-pressed-state-layer-opacity`
- `--md-filled-tonal-button-selected-container-color`
- `--md-filled-tonal-button-selected-container-shape`
- `--md-filled-tonal-button-selected-label-text-color`
- `--md-filled-tonal-button-selected-pressed-container-shape`
- `--md-filled-tonal-button-unselected-container-color`
- `--md-filled-tonal-button-unselected-label-text-color`
- `--md-icon-size`
- `--md-outlined-button-container-color`
- `--md-outlined-button-container-height`
- `--md-outlined-button-container-shape`
- `--md-outlined-button-hover-state-layer-color`
- `--md-outlined-button-icon-color`
- `--md-outlined-button-label-text-color`
- `--md-outlined-button-outline-color`
- `--md-outlined-button-pressed-container-shape`
- `--md-outlined-button-pressed-state-layer-color`
- `--md-outlined-button-pressed-state-layer-opacity`
- `--md-outlined-button-selected-container-color`
- `--md-outlined-button-selected-container-shape`
- `--md-outlined-button-selected-label-text-color`
- `--md-outlined-button-selected-pressed-container-shape`
- `--md-outlined-button-unselected-container-color`
- `--md-outlined-button-unselected-label-text-color`
- `--md-text-button-container-color`
- `--md-text-button-container-height`
- `--md-text-button-container-shape`
- `--md-text-button-hover-state-layer-color`
- `--md-text-button-icon-color`
- `--md-text-button-label-text-color`
- `--md-text-button-outline-color`
- `--md-text-button-pressed-container-color`
- `--md-text-button-pressed-container-shape`
- `--md-text-button-pressed-state-layer-color`
- `--md-text-button-pressed-state-layer-opacity`
- `--md-text-button-selected-container-color`
- `--md-text-button-selected-container-shape`
- `--md-text-button-selected-label-text-color`
- `--md-text-button-selected-pressed-container-shape`
- `--md-text-button-unselected-container-color`
- `--md-text-button-unselected-label-text-color`

</details>

## Notes

`size` sets the height to 32 / 40 / 56 / 96 / 136 dp for every button, icon button and split button; padding, icon and label scale with it. `block` makes a button full width and 48 px high (`--md-block-button-height`). It is set automatically inside a `stacked` dialog.

## Examples

Live demos: `index.html#/buttons`

### Types

```html
<md-elevated-button>Elevated</md-elevated-button><md-filled-button>Filled</md-filled-button><md-filled-tonal-button>Tonal</md-filled-tonal-button><md-outlined-button>Outlined</md-outlined-button><md-text-button>Text</md-text-button>
```

### Icon and disabled

```html
<md-filled-button><md-icon slot="icon">add</md-icon>Add</md-filled-button><md-outlined-button disabled>Disabled</md-outlined-button>
```

### shape="square"

```html
<md-filled-button shape="square">Square</md-filled-button><md-filled-tonal-button shape="square">Square</md-filled-tonal-button><md-outlined-button shape="square">Square</md-outlined-button>
```

### block (3.5.0)

```html
<md-filled-button block style="width:100%">Full width</md-filled-button><md-outlined-button block style="width:100%">Full width</md-outlined-button>
```

### Sizes xs to xl (3.7.0)

```html
<md-filled-button size="xs">XS</md-filled-button><md-filled-button size="s">S</md-filled-button><md-filled-button size="m">M</md-filled-button><md-filled-button size="l">L</md-filled-button><md-filled-button size="xl">XL</md-filled-button>
```

---
<sub>Generated by `scripts/build-docs.mjs` from the sources and `index.html` — do not edit by hand.</sub>

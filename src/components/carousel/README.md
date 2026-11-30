# Carousel

`<md-carousel-item>` · `<md-carousel>`

![preview](./preview.png)

> Drag or swipe through items. Four layouts. New in 3.7.0.

## Usage

Load just this component (its dependencies are imported automatically):

```html
<script type="module" src="./src/components/carousel/md-carousel.js"></script>
```

```js
import './src/components/carousel/md-carousel.js';
```

## API

### `<md-carousel-item>`

Class `MdCarouselItem`

| Attribute | Property | Type | Default | Reflects |
|---|---|---|---|---|
| `label` | `label` | String |  |  |

**Slots:** `(default)`

**CSS parts:** `item`

### `<md-carousel>`

Class `MdCarousel`

| Attribute | Property | Type | Default | Reflects |
|---|---|---|---|---|
| `variant` | `variant` | String | `'multi-browse'` | ✓ |
| `active-index` | `activeIndex` | Number | `0` | ✓ |
| `item-width` | `itemWidth` | Number | `200` |  |
| `gap` | `gap` | Number | `8` |  |

**Other properties:** `items`

**Methods:** `next()`, `prev()`, `scrollToIndex()`

**Events:** `change`

**Slots:** `(default)`

**CSS parts:** `track`

## CSS custom properties

<details><summary>4 tokens</summary>

- `--md-carousel-height`
- `--md-carousel-item-container-color`
- `--md-carousel-item-pressed-shape`
- `--md-carousel-item-shape`

</details>

## Notes

`variant`: multi-browse · hero · uncontained · full-screen. Also `active-index`, `item-width` (uncontained, default 200) and `gap` (default 8). Methods: `next()`, `prev()`, `scrollToIndex(i)`. Event: `change` with `detail.index`. Items are `md-carousel-item` with a `label`; images fill the item.

## Examples

Live demos: `index.html#/carousel`

### Multi-browse (default)

```html
<md-carousel variant="multi-browse" style="width:100%;height:200px"><md-carousel-item label="Item 1"><div style="background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container);display:grid;place-items:center;font-size:28px">1</div></md-carousel-item><md-carousel-item label="Item 2"><div style="background:var(--md-sys-color-secondary-container);color:var(--md-sys-color-on-secondary-container);display:grid;place-items:center;font-size:28px">2</div></md-carousel-item><md-carousel-item label="Item 3"><div style="background:var(--md-sys-color-tertiary-container);color:var(--md-sys-color-on-tertiary-container);display:grid;place-items:center;font-size:28px">3</div></md-carousel-item><md-carousel-item label="Item 4"><div style="background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container);display:grid;place-items:center;font-size:28px">4</div></md-carousel-item><md-carousel-item label="Item 5"><div style="background:var(--md-sys-color-secondary-container);color:var(--md-sys-color-on-secondary-container);display:grid;place-items:center;font-size:28px">5</div></md-carousel-item></md-carousel>
```

### Hero

```html
<md-carousel variant="hero" style="width:100%;height:200px"><md-carousel-item label="Item 1"><div style="background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container);display:grid;place-items:center;font-size:28px">1</div></md-carousel-item><md-carousel-item label="Item 2"><div style="background:var(--md-sys-color-secondary-container);color:var(--md-sys-color-on-secondary-container);display:grid;place-items:center;font-size:28px">2</div></md-carousel-item><md-carousel-item label="Item 3"><div style="background:var(--md-sys-color-tertiary-container);color:var(--md-sys-color-on-tertiary-container);display:grid;place-items:center;font-size:28px">3</div></md-carousel-item><md-carousel-item label="Item 4"><div style="background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container);display:grid;place-items:center;font-size:28px">4</div></md-carousel-item><md-carousel-item label="Item 5"><div style="background:var(--md-sys-color-secondary-container);color:var(--md-sys-color-on-secondary-container);display:grid;place-items:center;font-size:28px">5</div></md-carousel-item></md-carousel>
```

### Uncontained

```html
<md-carousel variant="uncontained" style="width:100%;height:200px" item-width="180"><md-carousel-item label="Item 1"><div style="background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container);display:grid;place-items:center;font-size:28px">1</div></md-carousel-item><md-carousel-item label="Item 2"><div style="background:var(--md-sys-color-secondary-container);color:var(--md-sys-color-on-secondary-container);display:grid;place-items:center;font-size:28px">2</div></md-carousel-item><md-carousel-item label="Item 3"><div style="background:var(--md-sys-color-tertiary-container);color:var(--md-sys-color-on-tertiary-container);display:grid;place-items:center;font-size:28px">3</div></md-carousel-item><md-carousel-item label="Item 4"><div style="background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container);display:grid;place-items:center;font-size:28px">4</div></md-carousel-item><md-carousel-item label="Item 5"><div style="background:var(--md-sys-color-secondary-container);color:var(--md-sys-color-on-secondary-container);display:grid;place-items:center;font-size:28px">5</div></md-carousel-item></md-carousel>
```

### Full-screen

```html
<md-carousel variant="full-screen" style="width:100%;height:200px"><md-carousel-item label="Item 1"><div style="background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container);display:grid;place-items:center;font-size:28px">1</div></md-carousel-item><md-carousel-item label="Item 2"><div style="background:var(--md-sys-color-secondary-container);color:var(--md-sys-color-on-secondary-container);display:grid;place-items:center;font-size:28px">2</div></md-carousel-item><md-carousel-item label="Item 3"><div style="background:var(--md-sys-color-tertiary-container);color:var(--md-sys-color-on-tertiary-container);display:grid;place-items:center;font-size:28px">3</div></md-carousel-item><md-carousel-item label="Item 4"><div style="background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container);display:grid;place-items:center;font-size:28px">4</div></md-carousel-item><md-carousel-item label="Item 5"><div style="background:var(--md-sys-color-secondary-container);color:var(--md-sys-color-on-secondary-container);display:grid;place-items:center;font-size:28px">5</div></md-carousel-item></md-carousel>
```

---
<sub>Generated by `scripts/build-docs.mjs` from the sources and `index.html` — do not edit by hand.</sub>

# nx.js — Utility-First CSS Engine

**[→ Try it live](https://nxjs-custom-styles.netlify.app/)**

A lightweight, zero-build CSS engine. Add `nx-*` classes to your HTML and watch them convert to inline styles—no build step, no compilation, just pure runtime styling.

## Quick Start

```html
<script src="nx.js"></script>

<div class="nx-flex nx-gap-4 nx-p-6 nx-bg-blue-500 nx-rounded-lg">
  <h1 class="nx-text-2xl nx-font-bold nx-text-white">Hello, nx</h1>
</div>
```

That's it. nx.js automatically processes all `nx-*` classes and converts them to inline styles.

## How It Works

1. **Scan** — Finds all elements with `nx-*` or `dark:nx-*` classes
2. **Parse** — Converts class names to CSS (`nx-p-4` → `padding: 16px`)
3. **Apply** — Sets inline styles and removes the utility class

## Utilities

### Spacing

`p`, `m`, `px`, `py`, `pt`, `pr`, `pb`, `pl`, `gap`, `gap-x`, `gap-y` (0 → 96, values in 4px units)

```html
<div class="nx-p-4 nx-m-8 nx-gap-2">Padded box with margin</div>
```

### Colors

20+ color families (slate, red, blue, green, etc.) with 10 shades each (50–950).

```html
<div class="nx-bg-red-500 nx-text-white nx-border nx-border-blue-300">
  Colored
</div>
```

### Typography

Font sizes, weights, line heights, letter spacing, text alignment, transforms.

```html
<h1 class="nx-text-4xl nx-font-bold nx-leading-tight">Heading</h1>
<p class="nx-text-sm nx-uppercase">Small caps</p>
```

### Layout

Flexbox, grid, positioning, sizing, display modes.

```html
<div class="nx-flex nx-justify-center nx-items-center nx-gap-4">
  <div class="nx-w-48 nx-h-32 nx-bg-slate-200">Box</div>
</div>
```

### Borders & Shadows

Radius, borders, box shadows.

```html
<div class="nx-rounded-lg nx-shadow-lg nx-border nx-border-slate-300">Card</div>
```

### Extras

Opacity, cursor, transitions, transforms, visibility, text overflow, z-index.

```html
<button class="nx-cursor-pointer nx-opacity-75 nx-transition">Click me</button>
```

## Arbitrary Values

Use square brackets for custom values:

```html
<div class="nx-p-[32px] nx-bg-[#ff5733] nx-w-[250px]">Custom values</div>
<div class="nx-[color:hotpink]">Arbitrary CSS property</div>
```

## Dark Mode

Use `dark:nx-*` prefix for dark mode styles:

```html
<div class="nx-bg-white dark:nx-bg-slate-900 nx-text-black dark:nx-text-white">
  Adapts to dark mode automatically
</div>
```

### Control Dark Mode Programmatically

```javascript
NX.setDarkMode(true); // Force dark
NX.setDarkMode(false); // Force light
NX.setDarkMode("auto"); // Follow system

NX.getTheme(); // Returns 'dark' or 'light'
```

Dark mode respects `prefers-color-scheme` media query by default, or use `data-theme="dark"` on `<html>` for manual override.

## API

```javascript
NX.apply(element); // Apply styles to element (default: document)
NX.observe(); // Watch for DOM changes (auto-started)
NX.parse(cls); // Parse a single class to styles
```

## Why nx.js?

- ✅ No build step or compilation
- ✅ Works in static HTML files
- ✅ ~9kb minified
- ✅ Dynamic updates via MutationObserver
- ✅ Dark mode support built-in
- ✅ Zero dependencies

## Browser Support

All modern browsers (Chrome, Firefox, Safari, Edge). Requires `querySelectorAll`, `classList`, and `MutationObserver`.

---

**That's the gist.** Just add classes, drop in the script, and go. Perfect for prototypes, docs sites, and anyone who wants utility CSS without the build overhead.

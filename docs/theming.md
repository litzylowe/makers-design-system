# Theming

Makers has a light and a dark theme. Components never know which one is active. They read semantic and component tokens, and the theme tier decides what those resolve to.

## On the web

Set `data-theme` on any element, usually `html`:

```html
<html data-theme="dark">
```

Without the attribute, the page follows the visitor's system setting through `prefers-color-scheme`. Setting `data-theme="light"` or `"dark"` overrides it. The CSS only repeats tokens whose dark value differs from the light one.

## On iOS and Android

The Swift and Kotlin files hold two colour sets, `Light` and `Dark`. The app picks one from the system appearance. Values that do not change with the theme, such as spacing and radius, sit at the top level.

## Adding a theme

Add a file to `tokens/theme/` with the same role names, then add the mode name to `MODES` in `scripts/lib.mjs`. The contrast check runs on it automatically.

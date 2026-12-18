# Components

Two components ship from the `makers-web` package as custom elements. They use shadow DOM for structure and read the Makers CSS custom properties for every visual decision, so the theme switch works with no extra code.

Load the tokens, then the components:

```html
<link rel="stylesheet" href="makers.css">
<script type="module" src="makers-web.js"></script>
```

## Button

```html
<makers-button>Save</makers-button>
<makers-button variant="secondary">Cancel</makers-button>
<makers-button disabled>Unavailable</makers-button>
```

- `variant`: `primary` (default) or `secondary`.
- `disabled`: stops clicks and lowers opacity.
- It exposes the native `button` role, so it works with the keyboard and screen readers.

## Badge

```html
<makers-badge>New</makers-badge>
<makers-badge variant="secondary">Beta</makers-badge>
<makers-badge variant="neutral">Draft</makers-badge>
```

- `variant`: `primary` (default), `secondary` or `neutral`.

## Live examples

The [components preview](preview.html) shows both in light and dark. It loads the files built by `makers-web`, so it appears once that package has been built.

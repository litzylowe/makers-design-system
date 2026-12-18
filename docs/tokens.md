# Token tiers

Tokens are named design decisions. Makers sorts them into tiers so that each layer has one job. A token may only point at a tier below it, and the build fails if it does not.

## Primitives

Raw values with no opinion about use. There are three kinds.

- Global: values every brand and platform shares, such as the grey ramp, the spacing scale and the font sizes.
- Brand: the Makers palette. Two ramps, clay and moss. A different brand would replace this file.
- Platform: values that differ by operating system, such as the font family and the smallest comfortable control height (40 on web, 44 on iOS, 48 on Android). The build reads the file for the platform it is building.

## Theme

A theme maps the brand palette onto roles. The light and dark themes use the same role names, `theme.primary.default` for example, and point them at different brand steps. This is the only tier that changes between light and dark.

## Semantic

Names that describe purpose: `color.background.surface`, `color.text.muted`, `space.stack.default`. Designers and developers work with this tier. Semantic tokens point at theme, global or platform tokens.

## Component

Decisions that belong to one component, such as `component.button.primary.background`. They point at semantic tokens, never at raw values. This lets a component change without a redesign of the whole system.

## Using tokens

Consumers use the semantic and component tiers. Primitives and themes are internal, so they are left out of the CSS, Swift and Kotlin files. The full list, including every reference, is in `dist/tokens.json` and on the [token reference](reference.html) page.

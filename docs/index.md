# Makers

Makers is a small design system built to show how the pieces fit together. It has design tokens in one source of truth, a build step that writes files for web, iOS and Android, two components that use the tokens, and this reference site.

A concrete example: the Button's background is `component.button.primary.background`. That points to `color.background.primary`, which points to `theme.primary.default`, which points to `brand.clay.500`, which is the value `#B84A2E`. Change the brand colour once and every layer above it follows. Switch to the dark theme and only the theme layer changes.

## What is here

- Tokens: five tiers of design decisions. See [Token tiers](tokens.html).
- Theming: light and dark from the same semantic tokens. See [Theming](theming.html).
- Accessibility: every text pairing is checked against WCAG contrast at build time. See [Accessibility](accessibility.html).
- Components: Button and Badge, shipped from `makers-web`. See [Components](components.html).
- Governance: versions, a changelog and a deprecation rule. See [Governance](governance.html).

## Repositories

- `makers-design-system`: the tokens, the build, the checks and this site.
- `makers-web`: web components that consume the built tokens.
- `makers-mcp`: a read-only server that lets an AI assistant look up tokens and docs.

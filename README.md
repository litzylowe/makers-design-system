# Makers design system

Design tokens, a build step, a reference site and the checks that keep them honest. Built as a personal project to show how a design system fits together.

Makers is a personal project and is not taking outside contributions right now. Issues and pull requests are limited to the owner.

## How it works

Tokens live as JSON under `tokens/`, in five tiers. A token may only reference a tier below it.

| Tier | Folder | Job |
| --- | --- | --- |
| Primitives: global, brand, platform | `tokens/primitives/` | Raw values. Platform has one file per platform. |
| Theme | `tokens/theme/` | Maps the brand palette to roles. Light and dark. |
| Semantic | `tokens/semantic/` | Names that describe purpose. |
| Component | `tokens/component/` | Decisions for one component. |

`npm run build` checks the source, then writes `dist/`:

- `css/makers.css`: custom properties for light and dark
- `js/tokens.js` and `tokens.json`: the same values for scripts, docs and the MCP
- `ios/MakersTokens.swift` and `android/MakersTokens.kt`

## Commands

```bash
npm install
npm run build   # checks, then writes dist/
npm run site    # writes the reference site to site/
npm run serve   # serves site/ on port 4173
npm test
```

## Related repositories

- `makers-design-system-mcp`: read-only MCP server over this system's tokens and docs
- `makers-design-system-web`, `-react`, `-rn`, `-ios`, `-android`: component packages that consume the built tokens

## Docs

Source is in `docs/`. The site is built from it. See also `CONTRIBUTING.md` and `CHANGELOG.md`.

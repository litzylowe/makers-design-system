# Governance

Small rules keep the system trustworthy as it grows.

## Versioning

Makers uses semantic versioning. A removed or renamed token is a major change. A new token is a minor change. A value tweak that keeps the contrast checks passing is a patch. Every release has an entry in `CHANGELOG.md`.

## Deprecation

A token is retired in two steps so that nobody is surprised.

1. Mark it `"$deprecated": true` and write a description in the form "Use `color.text.muted` instead." The value stays the same.
2. Remove it in the next major version.

The build fails if a non-deprecated token still points at a deprecated one, so the system itself stops using it first. `color.text.subtle` is the worked example: it still resolves, it shows struck through on the [token reference](reference.html), and its CSS line carries a comment naming the replacement.

## The gates

`npm run build` runs these before it writes any file.

- Layering: a token may only reference an allowed tier.
- Deprecations: nothing active may use a deprecated token.
- Values: colours are six digit hex, every token has a type.
- Contrast: every pairing in `tokens/contrast.json` passes in every theme.

## Changing a token

Open a pull request with the token change and a changelog line. The CI workflow runs the same gates. Code owners review changes under `tokens/`.

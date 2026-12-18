# Contributing

Makers is a personal project and is not taking outside contributions right now. Issues and pull requests are limited to the owner. The steps below describe how changes are made by the owner.

## Changing a token

1. Edit the JSON under `tokens/`. Put the value in the lowest tier that makes sense and point upward tiers at it.
2. Run `npm run build`. It runs the layering, deprecation and contrast checks before it writes any file.
3. Run `npm test`.
4. Add a line to `CHANGELOG.md` under Unreleased.
5. Open a pull request.

## Retiring a token

Mark it `"$deprecated": true`, keep the value, and write a description such as "Use `color.text.muted` instead." Remove it in the next major version. See `docs/governance.md`.

## Adding a colour pairing to the contrast check

Add it to `tokens/contrast.json`. Text needs 4.5, meaningful borders and focus rings need 3.

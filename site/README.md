# Makers reference site

An Astro project. It reads `../docs/*.md` for the prose pages, and the generated `dist/tokens.json` and contrast results for the token reference and contrast report. Nothing is copied by hand.

```bash
npm ci --prefix site     # once
npm run build            # tokens first
npm run site:dev         # live reload
npm run site             # static build into site/dist/
```

`scripts/prepare-site.mjs` copies the generated files in before each run. Those copies are not committed. The live component preview needs `makers-design-system-web` built next to this repository.

Search uses Pagefind. The index is built after the site, so search works in `npm run site` output and in preview, not in `site:dev`.

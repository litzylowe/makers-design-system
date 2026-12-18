import { defineConfig } from 'astro/config';

const base = '/makers-design-system';

// The docs link to each other as tokens.html and so on. Rewrite those to site routes.
function rewriteDocLinks() {
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a' && typeof node.properties?.href === 'string') {
      const m = node.properties.href.match(/^([a-z-]+)\.html(#.*)?$/);
      if (m) node.properties.href = `${base}/${m[1] === 'index' ? '' : m[1] + '/'}${m[2] ?? ''}`;
    }
    (node.children ?? []).forEach(walk);
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site: 'https://litzylowe.github.io',
  base,
  trailingSlash: 'always',
  markdown: { rehypePlugins: [rewriteDocLinks] },
});

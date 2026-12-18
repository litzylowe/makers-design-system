// Builds the reference site into site/. Needs dist/ (run npm run build first).
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync, copyFileSync } from 'node:fs';
import { join, basename } from 'node:path';
import { marked } from 'marked';
import { ROOT } from './lib.mjs';
import { checkContrast } from './check-contrast.mjs';

const site = join(ROOT, 'site');
rmSync(site, { recursive: true, force: true });
mkdirSync(join(site, 'assets'), { recursive: true });
copyFileSync(join(ROOT, 'dist/css/makers.css'), join(site, 'assets/makers.css'));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const catalogue = JSON.parse(readFileSync(join(ROOT, 'dist/tokens.json'), 'utf8')).tokens;

const nav = [
  ['index.html', 'Overview'], ['tokens.html', 'Token tiers'], ['reference.html', 'Token reference'],
  ['theming.html', 'Theming'], ['accessibility.html', 'Accessibility'], ['contrast.html', 'Contrast report'],
  ['components.html', 'Components'], ['preview.html', 'Preview'], ['governance.html', 'Governance'],
];

const css = `
*{box-sizing:border-box}
body{margin:0;background:var(--makers-color-background-page);color:var(--makers-color-text-default);font-family:var(--makers-font-family-body);font-size:var(--makers-font-size-body);line-height:var(--makers-font-line-height-body);display:grid;grid-template-columns:15rem 1fr;min-height:100vh}
nav{padding:var(--makers-space-inset-default);border-right:1px solid var(--makers-color-border-default);background:var(--makers-color-background-surface)}
nav strong{display:block;font-size:var(--makers-font-size-heading-sm);margin-bottom:var(--makers-space-stack-default)}
nav a{display:block;padding:var(--makers-space-inset-tight) 0;color:var(--makers-color-text-muted);text-decoration:none}
nav a[aria-current=page]{color:var(--makers-color-text-default);font-weight:700}
nav a:hover{text-decoration:underline}
main{padding:var(--makers-space-stack-loose);max-width:60rem;min-width:0;overflow-x:auto}
h1{font-size:var(--makers-font-size-heading-lg);line-height:var(--makers-font-line-height-heading);margin-top:0}
h2{font-size:var(--makers-font-size-heading-md);margin-top:var(--makers-space-stack-loose)}
a{color:var(--makers-color-background-primary)}
code{font-family:ui-monospace,Menlo,monospace;font-size:.9em;background:var(--makers-color-background-primary-subtle);color:var(--makers-color-text-on-primary-subtle);padding:0 .25em;border-radius:var(--makers-radius-control)}
pre{background:var(--makers-color-background-surface);border:1px solid var(--makers-color-border-default);padding:var(--makers-space-inset-default);overflow:auto;border-radius:var(--makers-radius-container)}
pre code{background:none;color:inherit;padding:0}
table{border-collapse:collapse;width:100%;font-size:var(--makers-font-size-label)}
th,td{text-align:left;padding:var(--makers-space-inset-tight) var(--makers-space-inset-snug);border-bottom:1px solid var(--makers-color-border-default);vertical-align:middle}
th{color:var(--makers-color-text-muted);font-weight:500}
.sw{display:inline-block;width:1.1rem;height:1.1rem;border-radius:4px;border:1px solid var(--makers-color-border-strong);vertical-align:middle;margin-right:.4rem}
.dep{text-decoration:line-through;color:var(--makers-color-text-muted)}
.tag{font-size:var(--makers-font-size-caption);background:var(--makers-color-background-secondary-subtle);color:var(--makers-color-text-on-secondary-subtle);padding:0 .5em;border-radius:var(--makers-radius-tag);margin-left:.4rem}
.toggle{position:fixed;top:1rem;right:1rem;font:inherit;padding:.4rem .8rem;border-radius:var(--makers-radius-control);border:1px solid var(--makers-color-border-strong);background:var(--makers-color-background-surface);color:var(--makers-color-text-default);cursor:pointer}
.pass{color:var(--makers-color-text-on-secondary-subtle)}.fail{color:#B00020;font-weight:700}
.demo{display:flex;gap:var(--makers-space-inline-default);align-items:center;flex-wrap:wrap;padding:var(--makers-space-inset-default);background:var(--makers-color-background-surface);border:1px solid var(--makers-color-border-default);border-radius:var(--makers-radius-container)}
`;

const page = (file, title, body, extraHead = '') => {
  const links = nav.map(([f, l]) => `<a href="${f}"${f === file ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  writeFileSync(join(site, file), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | Makers</title>
<link rel="stylesheet" href="assets/makers.css"><style>${css}</style>${extraHead}</head>
<body><nav><strong>Makers</strong>${links}</nav>
<main>${body}</main>
<button class="toggle" id="t" type="button">Toggle theme</button>
<script>
const r=document.documentElement,s=localStorage.getItem('makers-theme');if(s)r.dataset.theme=s;
document.getElementById('t').onclick=()=>{const dark=(r.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))==='dark';r.dataset.theme=dark?'light':'dark';localStorage.setItem('makers-theme',r.dataset.theme)};
</script></body></html>`);
};

// Markdown pages
const docsDir = join(ROOT, 'docs');
for (const f of readdirSync(docsDir).filter((f) => f.endsWith('.md'))) {
  const md = readFileSync(join(docsDir, f), 'utf8');
  const title = md.match(/^# (.+)$/m)?.[1] ?? basename(f, '.md');
  page(basename(f, '.md') + '.html', title, marked.parse(md));
}

// Token reference
const swatch = (t, v) => (t.type === 'color' ? `<span class="sw" style="background:${v}"></span>` : '');
const fmt = (t, v) => (t.type === 'dimension' ? `${v}` : String(v));
const tiers = [['global', 'Global'], ['brand', 'Brand'], ['platform', 'Platform (web values)'], ['theme', 'Theme'], ['semantic', 'Semantic'], ['component', 'Component']];
let ref = '<h1>Token reference</h1><p>Every token with its reference and its light and dark values. Platform values shown are for web. Deprecated tokens are struck through.</p>';
for (const [tier, label] of tiers) {
  const rows = catalogue.filter((t) => t.tier === tier).map((t) => `<tr>
<td><code class="${t.deprecated ? 'dep' : ''}">${esc(t.path)}</code>${t.deprecated ? '<span class="tag">deprecated</span>' : ''}</td>
<td>${t.ref ? '<code>' + esc(t.ref) + '</code>' : ''}</td>
<td>${swatch(t, t.values.light)}${esc(fmt(t, t.values.light))}</td>
<td>${t.values.dark !== t.values.light ? swatch(t, t.values.dark) + esc(fmt(t, t.values.dark)) : '<span style="color:var(--makers-color-text-muted)">same</span>'}</td>
<td>${esc(t.description)}</td></tr>`).join('');
  ref += `<h2 id="${tier}">${label}</h2><table><thead><tr><th>Token</th><th>Points to</th><th>Light</th><th>Dark</th><th>Notes</th></tr></thead><tbody>${rows}</tbody></table>`;
}
page('reference.html', 'Token reference', ref);

// Contrast report
const res = checkContrast();
const crow = res.map((r) => `<tr><td>${r.mode}</td><td><code>${r.fg}</code> on <code>${r.bg}</code></td><td>${r.ratio.toFixed(2)}</td><td>${r.min}</td><td class="${r.pass ? 'pass' : 'fail'}">${r.pass ? 'Pass' : 'Fail'}</td></tr>`).join('');
page('contrast.html', 'Contrast report', `<h1>Contrast report</h1><p>${res.filter((r) => r.pass).length} of ${res.length} pairings pass. Generated from <code>tokens/contrast.json</code>.</p><table><thead><tr><th>Theme</th><th>Pairing</th><th>Ratio</th><th>Minimum</th><th>Result</th></tr></thead><tbody>${crow}</tbody></table>`);

// Components preview, using makers-web if it has been built next to this repo
const webDirs = ['makers-design-system-web', 'makers-design-system-web', 'makers-web'].map((d) => join(ROOT, '..', d, 'dist'));
const webDist = webDirs.find((d) => existsSync(join(d, 'makers-web.js')));
if (webDist) {
  copyFileSync(join(webDist, 'makers-web.js'), join(site, 'assets/makers-web.js'));
  page('preview.html', 'Preview', `<h1>Components preview</h1>
<h2>Button</h2><div class="demo"><makers-button>Save</makers-button><makers-button variant="secondary">Cancel</makers-button><makers-button disabled>Unavailable</makers-button></div>
<h2>Badge</h2><div class="demo"><makers-badge>New</makers-badge><makers-badge variant="secondary">Beta</makers-badge><makers-badge variant="neutral">Draft</makers-badge></div>
<h2>Dark theme</h2><div class="demo" data-theme="dark" style="background:var(--makers-color-background-page)"><makers-button>Save</makers-button><makers-button variant="secondary">Cancel</makers-button><makers-badge>New</makers-badge><makers-badge variant="secondary">Beta</makers-badge><makers-badge variant="neutral">Draft</makers-badge></div>
<p>Use the toggle to switch the whole page.</p>`, '<script type="module" src="assets/makers-web.js"></script>');
} else {
  page('preview.html', 'Preview', '<h1>Components preview</h1><p>Build the web package next to this repository to see live components here.</p>');
  console.warn('Web package not built; preview page is a placeholder.');
}
console.log('Site built in site/');

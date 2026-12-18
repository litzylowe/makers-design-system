// Copies generated files into the Astro project. Run after npm run build.
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib.mjs';
import { checkContrast } from './check-contrast.mjs';

const site = join(ROOT, 'site');
mkdirSync(join(site, 'src/styles'), { recursive: true });
mkdirSync(join(site, 'public'), { recursive: true });
copyFileSync(join(ROOT, 'dist/css/makers.css'), join(site, 'src/styles/makers.css'));

const web = join(ROOT, '..', 'makers-design-system-web', 'dist', 'makers-web.js');
if (existsSync(web)) copyFileSync(web, join(site, 'public/makers-web.js'));
else console.warn('Web package not built; the preview page will be a placeholder.');

mkdirSync(join(site, 'src/data'), { recursive: true });
writeFileSync(join(site, 'src/data/contrast.json'), JSON.stringify(checkContrast(), null, 2));
copyFileSync(join(ROOT, 'dist/tokens.json'), join(site, 'src/data/tokens.json'));

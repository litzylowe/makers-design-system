// Loads token files, flattens them, resolves references.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const PLATFORMS = ['web', 'ios', 'android'];
export const MODES = ['light', 'dark'];

// Which tiers a token may reference. This is the layering rule.
export const ALLOWED_REFS = {
  global: [],
  brand: ['global'],
  platform: ['global'],
  theme: ['brand', 'global'],
  semantic: ['semantic', 'theme', 'platform', 'global'],
  component: ['component', 'semantic', 'platform'],
};
const TIER_ROOTS = ['global', 'brand', 'platform', 'theme', 'component'];
export const tierOf = (path) => {
  const root = path.split('.')[0];
  return TIER_ROOTS.includes(root) ? root : 'semantic';
};

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const jsonIn = (dir) =>
  readdirSync(join(ROOT, 'tokens', dir))
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => join(ROOT, 'tokens', dir, f));

function flatten(node, path, inheritedType, file, out) {
  const type = node.$type ?? inheritedType;
  if ('$value' in node) {
    out.push({
      path: path.join('.'),
      type,
      raw: node.$value,
      description: node.$description ?? '',
      deprecated: node.$deprecated === true,
      file,
    });
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    flatten(child, [...path, key], type, file, out);
  }
}

export function loadFiles(platform, mode) {
  const files = [
    join(ROOT, 'tokens/primitives/global.json'),
    join(ROOT, 'tokens/primitives/brand.json'),
    join(ROOT, `tokens/primitives/platform.${platform}.json`),
    join(ROOT, `tokens/theme/${mode}.json`),
    ...jsonIn('semantic'),
    ...jsonIn('component'),
  ];
  const tokens = [];
  for (const file of files) flatten(readJson(file), [], undefined, file.replace(ROOT + '/', ''), tokens);
  const seen = new Map();
  for (const t of tokens) {
    if (seen.has(t.path)) throw new Error(`Duplicate token ${t.path} in ${t.file} and ${seen.get(t.path).file}`);
    seen.set(t.path, t);
  }
  return seen;
}

const REF = /^\{([^{}]+)\}$/;
export const refOf = (raw) => (typeof raw === 'string' && REF.test(raw) ? raw.match(REF)[1] : null);

// Returns Map(path -> token with .value resolved and .ref set).
export function resolve(platform, mode) {
  const map = loadFiles(platform, mode);
  const done = new Map();
  const walk = (path, stack) => {
    if (done.has(path)) return done.get(path);
    const t = map.get(path);
    if (!t) throw new Error(`Unknown reference {${path}} (from ${stack[stack.length - 1] ?? 'root'})`);
    if (stack.includes(path)) throw new Error(`Reference cycle: ${[...stack, path].join(' -> ')}`);
    const ref = refOf(t.raw);
    const resolved = { ...t, tier: tierOf(t.path), ref };
    resolved.value = ref ? walk(ref, [...stack, path]).value : t.raw;
    if (ref && !resolved.type) resolved.type = map.get(ref).type;
    done.set(path, resolved);
    return resolved;
  };
  for (const path of map.keys()) walk(path, []);
  return done;
}

export const isPublic = (t) => t.tier === 'semantic' || t.tier === 'component';

export function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
export function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrastRatio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
export { readJson };

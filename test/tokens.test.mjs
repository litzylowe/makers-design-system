import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolve, contrastRatio, PLATFORMS, MODES } from '../scripts/lib.mjs';
import { checkGovernance } from '../scripts/check-governance.mjs';
import { checkContrast } from '../scripts/check-contrast.mjs';

test('contrast ratio matches known values', () => {
  assert.equal(Math.round(contrastRatio('#000000', '#FFFFFF')), 21);
  assert.ok(contrastRatio('#777777', '#FFFFFF') < 4.5);
});

test('a component token resolves down to a brand value', () => {
  const t = resolve('web', 'light').get('component.button.primary.background');
  assert.equal(t.value, '#B84A2E');
  assert.equal(t.ref, 'color.background.primary');
});

test('only the theme tier changes between modes', () => {
  const light = resolve('web', 'light'), dark = resolve('web', 'dark');
  assert.notEqual(light.get('color.background.page').value, dark.get('color.background.page').value);
  assert.equal(light.get('space.stack.default').value, dark.get('space.stack.default').value);
});

test('platform tier differs by platform', () => {
  const v = (p) => resolve(p, 'light').get('component.button.min-height').value;
  assert.deepEqual(PLATFORMS.map(v), [40, 44, 48]);
});

test('governance and contrast gates pass', () => {
  assert.deepEqual(checkGovernance(), []);
  assert.ok(checkContrast().every((r) => r.pass));
});

test('every platform and mode resolves', () => {
  for (const p of PLATFORMS) for (const m of MODES) assert.ok(resolve(p, m).size > 100);
});

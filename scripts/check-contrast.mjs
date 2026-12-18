// Fails when a colour pairing in tokens/contrast.json drops below its minimum ratio.
import { join } from 'node:path';
import { ROOT, MODES, resolve, readJson, contrastRatio } from './lib.mjs';

export function checkContrast() {
  const { pairs } = readJson(join(ROOT, 'tokens/contrast.json'));
  const results = [];
  for (const mode of MODES) {
    const tokens = resolve('web', mode);
    for (const { fg, bg, min } of pairs) {
      const f = tokens.get(fg), b = tokens.get(bg);
      if (!f || !b) throw new Error(`contrast.json names an unknown token: ${!f ? fg : bg}`);
      const ratio = contrastRatio(f.value, b.value);
      results.push({ mode, fg, bg, min, ratio, pass: ratio >= min });
    }
  }
  return results;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const results = checkContrast();
  for (const r of results) {
    console.log(`${r.pass ? 'pass' : 'FAIL'}  ${r.mode.padEnd(5)} ${r.ratio.toFixed(2).padStart(5)} (min ${r.min})  ${r.fg} on ${r.bg}`);
  }
  const failed = results.filter((r) => !r.pass);
  if (failed.length) {
    console.error(`\n${failed.length} pairing(s) below the minimum.`);
    process.exit(1);
  }
  console.log(`\nAll ${results.length} pairings pass.`);
}

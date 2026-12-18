// Structural rules: tier layering, deprecated tokens, and valid values.
import { PLATFORMS, MODES, resolve, ALLOWED_REFS } from './lib.mjs';

export function checkGovernance() {
  const problems = [];
  for (const platform of PLATFORMS) {
    for (const mode of MODES) {
      const tokens = resolve(platform, mode);
      for (const t of tokens.values()) {
        const where = `[${platform}/${mode}] ${t.path}`;
        if (!t.type) problems.push(`${where}: missing $type`);
        if (t.ref) {
          const target = tokens.get(t.ref);
          if (!ALLOWED_REFS[t.tier].includes(target.tier)) {
            problems.push(`${where}: ${t.tier} token may not reference ${target.tier} token {${t.ref}}`);
          }
          if (target.deprecated && !t.deprecated) {
            problems.push(`${where}: references deprecated token {${t.ref}}`);
          }
        }
        if (t.deprecated && !/use .+ instead/i.test(t.description)) {
          problems.push(`${where}: deprecated tokens need a description like "Use <token> instead."`);
        }
        if (t.type === 'color' && !/^#[0-9A-Fa-f]{6}$/.test(t.value)) {
          problems.push(`${where}: colour must be a 6 digit hex, got ${t.value}`);
        }
      }
    }
  }
  return [...new Set(problems)];
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const problems = checkGovernance();
  if (problems.length) {
    problems.forEach((p) => console.error('FAIL ' + p));
    process.exit(1);
  }
  console.log('Governance checks pass: layering, deprecations, value formats.');
}

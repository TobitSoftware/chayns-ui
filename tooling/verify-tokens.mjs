import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

import { repositoryRoot, run } from './package-utils.mjs';

const baselinePath = `${repositoryRoot}/packages/tokens/dist/baseline.css`;
const scopedPath = `${repositoryRoot}/packages/tokens/dist/scoped.css`;
const patchPath = `${repositoryRoot}/packages/tokens/dist/patch.css`;
const digest = () =>
  createHash('sha256')
    .update(readFileSync(baselinePath))
    .update(readFileSync(scopedPath))
    .update(readFileSync(patchPath))
    .digest('hex');

run('corepack', ['pnpm', '--filter', '@chayns-ui/tokens', 'build']);
const firstDigest = digest();
run('corepack', ['pnpm', '--filter', '@chayns-ui/tokens', 'build']);
if (digest() !== firstDigest) throw new Error('Token generation is not byte-identical');

const baseline = readFileSync(baselinePath, 'utf8');
const scoped = readFileSync(scopedPath, 'utf8');
for (const selector of scoped.matchAll(/^\s*([^@{}\n]+)\s*\{/gm)) {
  if (!selector[1].includes('.chayns-ui')) throw new Error('Unscoped selector: ' + selector[1]);
}
for (const token of [
  '.chayns-ui.theme-dark',
  '.chayns-ui.theme-auto',
  '--sf: 1;',
  '--fs-body: var(--chayns-ui-inherited-font-size);',
  '--theme-accent-light:',
]) {
  if (!scoped.includes(token)) throw new Error('Missing scoped mapping: ' + token);
}
if (scoped.includes('.theme-density-')) throw new Error('Scoped tokens must use M geometry');
const patch = readFileSync(patchPath, 'utf8');
for (const selector of [
  ':root',
  '.theme-light',
  '.theme-auto',
  '.theme-dark',
  '.theme-density-s',
  '.theme-density-m',
  '.theme-density-l',
]) {
  if (!baseline.includes(selector)) throw new Error(`Baseline misses ${selector}`);
}
if (/--[a-z]/u.test(patch)) throw new Error('Patch must not contain declarations in Milestone 1');

console.log(`Token output is deterministic (${firstDigest.slice(0, 12)}).`);

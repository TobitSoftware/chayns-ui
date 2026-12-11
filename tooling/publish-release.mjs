import { execFileSync, spawnSync } from 'node:child_process';
import { setTimeout } from 'node:timers/promises';
import { stripVTControlCharacters } from 'node:util';

const retryDelays = [15_000, 45_000];
const transientProvenanceError = /^TLOG_CREATE_ENTRY_ERROR: .*\(5\d{2}\)/;

execFileSync('corepack', ['pnpm', 'build'], { stdio: 'inherit' });

for (let attempt = 0; ; attempt += 1) {
  // Keep the action's CHANGESETS_OUTPUT path across attempts so it sees every new tag.
  const result = spawnSync('corepack', ['pnpm', 'exec', 'changeset', 'publish'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.error) throw result.error;
  if (result.status === 0) break;

  const failures = [
    ...stripVTControlCharacters(`${result.stdout}\n${result.stderr}`).matchAll(/^\s*└ (.+)$/gm),
  ].map((match) => match[1]);
  const delay = retryDelays[attempt];
  if (
    delay === undefined ||
    failures.length === 0 ||
    !failures.every((failure) => transientProvenanceError.test(failure))
  ) {
    process.exitCode = result.status ?? 1;
    break;
  }

  console.warn(
    `The provenance transparency log returned a server error. Retrying in ${delay / 1000}s.`,
  );
  // Changesets reads the current registry state again and skips versions already published.
  await setTimeout(delay);
}

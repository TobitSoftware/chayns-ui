import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import test from 'node:test';

import { verifyUsageExamples } from '../verify-usage-examples.mjs';

test('typechecks transitive workspace imports without built package artifacts', async (t) => {
  const root = await mkdtemp(resolve(tmpdir(), 'chayns-usage-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const repository = resolve(import.meta.dirname, '../..');
  await symlink(resolve(repository, 'node_modules'), resolve(root, 'node_modules'), 'dir');
  await writeFile(
    resolve(root, 'tsconfig.base.json'),
    await readFile(resolve(repository, 'tsconfig.base.json')),
  );
  for (const name of ['core', 'layout', 'business', 'tokens']) {
    const directory = resolve(root, 'packages', name);
    await mkdir(resolve(directory, 'src'), { recursive: true });
    await writeFile(
      resolve(directory, 'package.json'),
      JSON.stringify({
        name: `@chayns-ui/${name}`,
        exports: { './example.css': './dist/example.css' },
      }),
    );
    await writeFile(resolve(directory, 'src/index.ts'), '');
  }
  await writeFile(
    resolve(root, 'packages/core/src/index.ts'),
    "import { value } from '@chayns-ui/tokens';\nexport const Example = () => value;\n",
  );
  const tokens = resolve(root, 'packages/tokens/src/index.ts');
  await writeFile(tokens, 'export const value = 1;\n');
  const guides = [
    {
      name: 'example',
      package: '@chayns-ui/core',
      source:
        "```tsx\nimport { Example } from '@chayns-ui/core';\nimport '@chayns-ui/core/example.css';\n<Example />;\n```\n",
    },
  ];
  assert.equal(await verifyUsageExamples(root, guides), 1);
  await writeFile(tokens, 'export const other = 1;\n');
  await assert.rejects(verifyUsageExamples(root, guides), /has no exported member 'value'/);
});

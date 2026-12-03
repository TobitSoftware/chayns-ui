import { copyFile, mkdir, readdir, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const docs = resolve(import.meta.dirname, '../docs/03-components');

/** Package the same consumer examples validated by docs:check and used by Storybook. */
export async function copyUsageGuides(packageDirectory) {
  const { name } = JSON.parse(await readFile(join(packageDirectory, 'package.json'), 'utf8'));
  const output = join(packageDirectory, 'dist/usage');
  await mkdir(output, { recursive: true });
  const entries = await readdir(docs, { withFileTypes: true });
  for (const entry of entries.filter((entry) => entry.isDirectory() && entry.name !== 'schemas')) {
    const slug = entry.name;
    const directory = join(docs, slug);
    const files = await readdir(directory);
    if (!files.includes(`${slug}-specification.md`)) continue;
    const source = await readFile(join(directory, `${slug}-specification.md`), 'utf8');
    const [, header] = source.split(/^---$/m);
    const metadata = JSON.parse(header);
    if (metadata.package === name && !metadata.preImplementation && metadata.stories.length)
      await copyFile(join(directory, `${slug}-usage.md`), join(output, `${slug}.md`));
  }
}

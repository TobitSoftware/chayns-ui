import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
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
    if (metadata.package !== name || metadata.preImplementation || !metadata.stories.length)
      continue;
    const guide = await readFile(join(directory, `${slug}-usage.md`), 'utf8');
    const linkedGuide = guide
      .replace(/\]\(\?path=/g, '](https://tobitsoftware.github.io/chayns-ui/?path=')
      .replace(
        /\]\((\.\.?\/[^)]+)\)/g,
        (_, path) =>
          `](${new URL(path, `https://github.com/TobitSoftware/chayns-ui/blob/main/docs/03-components/${slug}/`).href})`,
      );
    await writeFile(join(output, `${slug}.md`), linkedGuide);
  }
}

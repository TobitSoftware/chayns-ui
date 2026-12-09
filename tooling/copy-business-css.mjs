import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import { copyUsageGuides } from './copy-usage-guides.mjs';

const packageDirectory = resolve(import.meta.dirname, '..', 'packages/business');
const outputDirectory = resolve(packageDirectory, 'dist');

await mkdir(outputDirectory, { recursive: true });
const aggregateCss = await readFile(resolve(packageDirectory, 'src/styles.css'), 'utf8');
const importPattern = /@import url\('([^']+)'\);/g;
const imports = [...aggregateCss.matchAll(importPattern)].map((match) => match[1]);

let flattenedCss = aggregateCss;
const copyTasks = imports.map((importPath) => {
  const fileName = basename(importPath);
  flattenedCss = flattenedCss.replace(importPath, `./${fileName}`);

  return readFile(resolve(packageDirectory, 'src', importPath), 'utf8').then((source) => {
    const packagedCss = source.replace(
      importPattern,
      (statement, dependency) =>
        dependency.startsWith('.') ? `@import url('./${basename(dependency)}');` : statement,
    );
    return writeFile(resolve(outputDirectory, fileName), packagedCss, 'utf8');
  });
});

await Promise.all([
  writeFile(resolve(outputDirectory, 'styles.css'), flattenedCss, 'utf8'),
  ...copyTasks,
  copyUsageGuides(packageDirectory),
]);

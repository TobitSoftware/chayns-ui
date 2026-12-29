import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { preview } from 'vite';

import { prepareConsumer, run } from './package-utils.mjs';

run('corepack', ['pnpm', 'build']);
const consumerDirectory = prepareConsumer();
run('corepack', ['pnpm', 'install', '--no-frozen-lockfile'], {
  cwd: consumerDirectory,
});
run('corepack', ['pnpm', 'typecheck'], { cwd: consumerDirectory });
run('corepack', ['pnpm', 'build'], { cwd: consumerDirectory });
const rendered = run('node', ['src/ssr.mjs'], { cwd: consumerDirectory, capture: true });
if (
  !rendered.includes('<button') ||
  !rendered.includes('Packed consumer') ||
  !rendered.includes('Packed Sidekick') ||
  !rendered.includes('Packed task board') ||
  !rendered.includes('Packed rich text')
) {
  throw new Error('Packed packages did not render expected native buttons on the server');
}

const assetsDirectory = join(consumerDirectory, 'dist/assets');
const bundle = readdirSync(assetsDirectory)
  .filter((file) => file.endsWith('.js'))
  .map((file) => readFileSync(join(assetsDirectory, file), 'utf8'))
  .join('\n');
if (/Button\.test|\.stories\.tsx|style-dictionary|storybook/iu.test(bundle)) {
  throw new Error('Consumer bundle contains development-only implementation');
}

const server = await preview({
  root: consumerDirectory,
  configFile: false,
  preview: { host: '127.0.0.1', port: 0 },
});
try {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ deviceScaleFactor: 1 });
    await page.goto(server.resolvedUrls.local[0]);
    const button = page.getByRole('button', { name: 'Packed consumer', exact: true });
    const icon = page.getByRole('button', { name: 'Consumer icon action' });
    for (const [density, expected] of [
      ['m', 37.4],
      ['s', 33.66],
      ['l', 42.075],
    ]) {
      if (density !== 'm') {
        await page.locator('html').evaluate((root, next) => {
          root.classList.remove('theme-density-m', 'theme-density-s', 'theme-density-l');
          root.classList.add(`theme-density-${next}`);
        }, density);
      }
      for (const [dimension, measured] of [
        ['text button height', (await button.boundingBox())?.height],
        ['icon button height', (await icon.boundingBox())?.height],
        ['icon button width', (await icon.boundingBox())?.width],
      ]) {
        assert.ok(
          measured !== undefined && Math.abs(measured - expected) < 0.05,
          `Density ${density}: expected ${expected}px for ${dimension}, got ${measured}px`,
        );
      }
    }

    const choose = page.getByRole('button', { name: 'Choose file' });
    for (const mode of ['light', 'dark']) {
      await page.mouse.move(0, 0);
      await page.locator('html').evaluate((root, mode) => {
        root.classList.remove('theme-light', 'theme-dark');
        root.classList.add(`theme-${mode}`);
      }, mode);
      const accent = await choose.evaluate((node) => globalThis.getComputedStyle(node).color);
      await choose.hover();
      const { backgroundColor, color } = await choose.evaluate((node) => {
        const { backgroundColor, color } = globalThis.getComputedStyle(node);
        return { backgroundColor, color };
      });
      const iconColor = await choose
        .locator('.chayns-icon__weight:visible i')
        .evaluate((node) => globalThis.getComputedStyle(node).color);
      assert.equal(backgroundColor, accent, `FileUpload hover background in ${mode} mode`);
      assert.notEqual(color, backgroundColor);
      assert.equal(iconColor, color);
    }
  } finally {
    await browser.close();
  }
} finally {
  await server.close();
}

console.log('Packed consumer typecheck, production build and SSR render succeeded.');

// The public peer range covers React 18 and 19; exercise both from packed artifacts.
const consumerManifestPath = join(consumerDirectory, 'package.json');
const consumerManifest = JSON.parse(readFileSync(consumerManifestPath, 'utf8'));
Object.assign(consumerManifest.dependencies, { react: '18.3.1', 'react-dom': '18.3.1' });
Object.assign(consumerManifest.devDependencies, {
  '@types/react': '18.3.28',
  '@types/react-dom': '18.3.7',
});
writeFileSync(consumerManifestPath, `${JSON.stringify(consumerManifest, null, 2)}\n`);
run('corepack', ['pnpm', 'install', '--no-frozen-lockfile'], {
  cwd: consumerDirectory,
});
run('corepack', ['pnpm', 'typecheck'], { cwd: consumerDirectory });
run('corepack', ['pnpm', 'build'], { cwd: consumerDirectory });
const rendered18 = run('node', ['src/ssr.mjs'], { cwd: consumerDirectory, capture: true });
if (!rendered18.includes('Packed Sidekick') || !rendered18.includes('Packed task board'))
  throw new Error('React 18 packed business SSR failed');
console.log('Packed consumer also passed with React 18.3.1.');

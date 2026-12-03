import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';

import { parseUsageExample, verifyUsageExamples } from './verify-usage-examples.mjs';

const root = resolve(process.argv[2] ?? resolve(import.meta.dirname, '..'));
const directory = resolve(root, 'docs/03-components');
const schema = JSON.parse(
  await readFile(resolve(directory, 'schemas/component-specification.schema.json'), 'utf8'),
);

// Deliberately implements only the schema keywords used above; unknown keywords fail closed.
function validate(value, rule, path) {
  const supported = [
    '$schema',
    'title',
    'type',
    'additionalProperties',
    'required',
    'properties',
    'enum',
    'minLength',
    'pattern',
    'minItems',
    'items',
  ];
  for (const keyword of Object.keys(rule)) {
    if (!supported.includes(keyword)) throw new Error(`Unsupported schema keyword ${keyword}`);
  }
  if (rule.type === 'object') {
    if (value === null || typeof value !== 'object' || Array.isArray(value))
      throw new Error(`${path}: expected object`);
    for (const name of rule.required ?? []) {
      if (!(name in value)) throw new Error(`${path}: missing ${name}`);
    }
    for (const [name, field] of Object.entries(value)) {
      if (!rule.properties[name]) throw new Error(`${path}: unknown field ${name}`);
      validate(field, rule.properties[name], `${path}.${name}`);
    }
  } else if (rule.type === 'array') {
    if (!Array.isArray(value) || value.length < (rule.minItems ?? 0))
      throw new Error(`${path}: invalid array`);
    value.forEach((item, index) => validate(item, rule.items, `${path}[${index}]`));
  } else if (rule.type === 'string') {
    if (typeof value !== 'string' || value.length < (rule.minLength ?? 0))
      throw new Error(`${path}: invalid string`);
    if (rule.enum && !rule.enum.includes(value)) throw new Error(`${path}: invalid value ${value}`);
    if (rule.pattern && !new RegExp(rule.pattern).test(value))
      throw new Error(`${path}: invalid format`);
  } else throw new Error(`Unsupported schema type ${rule.type}`);
}

const documented = new Set();
const usageGuides = [];
const storybookPages = new Set();
const storybookStories = new Set();
const combinations = [];
const plannedComponents = new Set();
const decisions = await readFile(
  resolve(root, 'docs/01-decisions/ui-decision-register.md'),
  'utf8',
);
for (const entry of await readdir(directory, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name === 'schemas') continue;
  if (!(await readdir(resolve(directory, entry.name))).includes(`${entry.name}-specification.md`))
    continue;
  const path = resolve(directory, entry.name, `${entry.name}-specification.md`);
  const source = await readFile(path, 'utf8');
  const match = /^---\n([\s\S]*?)\n---\n/.exec(source);
  if (!match) throw new Error(`${entry.name}: missing JSON-compatible YAML frontmatter`);
  const metadata = JSON.parse(match[1]);
  validate(metadata, schema, entry.name);
  const isPlanned = metadata.preImplementation !== undefined;
  if (isPlanned) {
    if (metadata.status === 'implemented')
      throw new Error(`${entry.name}: implemented components cannot use planned evidence.`);
    const { plan, decision } = metadata.preImplementation;
    const confirmed = decisions.split('\n').some((line) => {
      const cells = line.split('|').map((cell) => cell.trim());
      return cells[1] === decision && cells[4] === 'CONFIRMED';
    });
    if (!confirmed) throw new Error(`${entry.name}: planned evidence needs a confirmed decision.`);
    if (!metadata.sourceReferences.includes(plan))
      throw new Error(`${entry.name}: implementation plan must be a source reference.`);
    const planSource = await readFile(resolve(directory, entry.name, plan), 'utf8');
    if (!planSource.trim())
      throw new Error(`${entry.name}: implementation plan must not be empty.`);
    plannedComponents.add(metadata.name);
  }
  if (
    ['ready', 'implemented'].includes(metadata.status) &&
    !isPlanned &&
    metadata.stories.length === 0
  )
    throw new Error(`${entry.name}: ready/implemented components require Storybook evidence.`);
  if (documented.has(metadata.name)) throw new Error(`Duplicate component ${metadata.name}`);
  documented.add(metadata.name);
  combinations.push({ name: metadata.name, values: metadata.combinations });
  const usagePath = resolve(directory, entry.name, `${entry.name}-usage.md`);
  const usage = await readFile(usagePath, 'utf8');
  const headings = [...usage.matchAll(/^## (.+)$/gm)].map((match) => match[1]);
  const requiredHeadings = [
    'Einsatz',
    'Nicht geeignet',
    'Alternativen',
    'Gut kombinierbar',
    'Verwendung',
    'Besonderheiten',
  ];
  if (JSON.stringify(headings) !== JSON.stringify(requiredHeadings))
    throw new Error(`${entry.name}: usage guide must contain the six consumer sections.`);
  for (const section of usage.split(/^## .+$/m).slice(1)) {
    if (!section.replace(/```[\s\S]*?```/g, '').trim())
      throw new Error(`${entry.name}: each consumer section needs an explanation.`);
  }
  if (!usage.includes('```tsx\n'))
    throw new Error(`${entry.name}: usage guide requires a composition example.`);
  if (isPlanned) {
    for (const example of usage.matchAll(/```tsx\n([\s\S]*?)\n```/g))
      parseUsageExample(entry.name, example[1]);
  }
  usageGuides.push({ name: entry.name, package: metadata.package, source: usage, isPlanned });
  let hasUsageImport = false;
  for (const story of metadata.stories) {
    const [title, name] = story.split(':');
    const [packageName, component] = title.split('/');
    const storySource = await readFile(
      resolve(root, 'packages', packageName.toLowerCase(), 'stories', `${component}.stories.tsx`),
      'utf8',
    );
    if (!storySource.includes(`export const ${name}:`))
      throw new Error(`${entry.name}: missing story ${story}`);
    const pageId = title.toLowerCase().replaceAll('/', '-');
    storybookPages.add(`${pageId}--docs`);
    const storyId = name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
    storybookStories.add(`${pageId}--${storyId}`);
    hasUsageImport ||= storySource.includes(`${entry.name}/${entry.name}-usage.md?raw`);
  }
  if (!hasUsageImport && !isPlanned)
    throw new Error(`${entry.name}: Storybook must load its consumer usage guide.`);
  for (const reference of metadata.sourceReferences) {
    if (!reference.startsWith('https://'))
      await readFile(resolve(directory, entry.name, reference.split('#')[0]), 'utf8');
  }
}
for (const component of combinations) {
  for (const name of component.values) {
    if (!documented.has(name))
      throw new Error(`${component.name}: unknown combination component ${name}`);
  }
}
for (const guide of usageGuides) {
  for (const link of guide.source.matchAll(/\]\(\?path=\/(docs|story)\/([^\s)]+)\)/g)) {
    const targets = link[1] === 'docs' ? storybookPages : storybookStories;
    if (!targets.has(link[2]))
      throw new Error(`${guide.name}: unknown Storybook ${link[1]} target ${link[2]}`);
  }
}
const exampleCount = await verifyUsageExamples(
  root,
  usageGuides.filter((guide) => !guide.isPlanned),
);
const packageNames = ['core', 'layout'];
if (existsSync(resolve(root, 'packages/business/src/index.ts'))) packageNames.push('business');
for (const packageName of packageNames) {
  const exports = await readFile(resolve(root, 'packages', packageName, 'src/index.ts'), 'utf8');
  const names = [
    ...exports.matchAll(
      /export \{ (?:default as )?([A-Z][a-zA-Z]+) \} from (?!['"][^'"]*\.types\.js)/g,
    ),
  ].map((match) => match[1]);
  for (const name of names) {
    if (!documented.has(name))
      throw new Error(`Missing specification for exported component ${name}`);
    if (plannedComponents.has(name))
      throw new Error(
        `${name}: public implementations require actual story and typed-example evidence.`,
      );
  }
}
console.log(
  `Validated ${documented.size} component specifications, usage guides, ${exampleCount} typed examples and Storybook references; ${plannedComponents.size} approved preimplementation plans (examples syntax-checked only).`,
);

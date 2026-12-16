import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import ts from 'typescript';

// Application values explicitly described by the guides; never an untyped fallback.
const applicationBindings = {
  save: '() => void',
  remove: '() => void',
  copy: '() => void',
  send: '() => void',
  schedule: '() => void',
  count: 'number',
  setCount: '(value: number) => void',
  enabled: 'boolean',
  setEnabled: '(value: boolean) => void',
  page: 'number',
  setPage: '(value: number) => void',
  date: 'Date | null',
  setDate: '(value: Date) => void',
  locale: 'string',
  composerLabels: 'import("@chayns-ui/core").ComposerLabels',
  consumeDraft: '(draft: import("@chayns-ui/core").RichTextDocument) => void',
  saveDraftForRetry: '(draft: import("@chayns-ui/business").SideKickDraft) => void',
  sendSavedDraft: '(draft: import("@chayns-ui/business").SideKickDraft) => void',
  wheelLabels: 'import("@chayns-ui/core").DateTimePickerWheelLabels',
};

// Shared stylesheets are published once for these component families.
const sharedStyles = {
  'accordion-group': ['@chayns-ui/core/accordion.css'],
  'avatar-group': ['@chayns-ui/core/avatar.css'],
  'icon-button': ['@chayns-ui/core/button.css'],
  'popup-list': ['@chayns-ui/core/popup.css'],
  'priority-inbox': ['@chayns-ui/core/styles.css'],
  'task-board': ['@chayns-ui/core/styles.css'],
  'team-talk-thread': ['@chayns-ui/core/styles.css'],
  'multi-channel-composer': ['@chayns-ui/core/styles.css'],
  'composer-address-fields': ['@chayns-ui/core/composer-frame.css'],
  'contact-dossier': ['@chayns-ui/core/styles.css'],
  'schedule-planner': ['@chayns-ui/core/styles.css'],
  'knowledge-notes': ['@chayns-ui/core/styles.css'],
  'relationship-trend': ['@chayns-ui/core/contact-profile.css'],
  'ai-approval': ['@chayns-ui/core/styles.css'],
  'sidekick-input': ['@chayns-ui/core/message-composer.css'],
  'markdown-editor': ['@chayns-ui/core/styles.css', '@chayns-ui/business/styles.css'],
  'entity-picker': ['@chayns-ui/core/styles.css'],
  'team-talk-input': ['@chayns-ui/core/styles.css', '@chayns-ui/business/styles.css'],
};

/** Validate imports and syntax without pretending a proposed public API already exists. */
export function parseUsageExample(name, code, target = ts.ScriptTarget.Latest, styles = new Set()) {
  const parsed = ts.createSourceFile('example.tsx', code, target, true, ts.ScriptKind.TSX);
  const imports = parsed.statements.filter(ts.isImportDeclaration);
  if (
    !imports.some((node) => /^@chayns-ui\/(core|layout|business)$/.test(node.moduleSpecifier.text))
  )
    throw new Error(`${name}: usage examples must import public components.`);
  for (const node of imports) {
    if (
      !(styles.has(node.moduleSpecifier.text) && !node.importClause) &&
      !['@chayns-ui/core', '@chayns-ui/layout', '@chayns-ui/business', 'react'].includes(
        node.moduleSpecifier.text,
      )
    )
      throw new Error(`${name}: unsupported example import ${node.moduleSpecifier.text}`);
  }
  if (/@ts-(?:ignore|nocheck|expect-error)\b/.test(code))
    throw new Error(`${name}: examples must typecheck without error suppression.`);
  if (parsed.parseDiagnostics.length) throw new Error(`${name}: invalid TSX example syntax.`);
}

/** Typecheck the actual Markdown examples against the public source exports. */
export async function verifyUsageExamples(root, guides) {
  const configuration = JSON.parse(await readFile(resolve(root, 'tsconfig.base.json'), 'utf8'));
  const converted = ts.convertCompilerOptionsFromJson(configuration.compilerOptions, root);
  if (converted.errors.length) throw new Error('Invalid usage example compiler configuration.');
  const options = {
    ...converted.options,
    noEmit: true,
    paths: {
      '@chayns-ui/core': [resolve(root, 'packages/core/src/index.ts')],
      '@chayns-ui/layout': [resolve(root, 'packages/layout/src/index.ts')],
      '@chayns-ui/business': [resolve(root, 'packages/business/src/index.ts')],
      '@chayns-ui/tokens': [resolve(root, 'packages/tokens/src/index.ts')],
    },
  };
  if (!guides.length) return 0;
  const styles = new Set();
  for (const name of ['core', 'layout', 'business']) {
    const manifest = JSON.parse(
      await readFile(resolve(root, 'packages', name, 'package.json'), 'utf8'),
    );
    for (const path of Object.keys(manifest.exports).filter((key) => key.endsWith('.css'))) {
      styles.add(manifest.name + path.slice(1));
    }
  }
  const sources = new Map();
  const styleTypes = resolve(root, 'docs/03-components/usage-style-exports.d.ts');
  sources.set(styleTypes, Array.from(styles, (name) => `declare module '${name}' {}`).join('\n'));
  for (const guide of guides) {
    const examples = [...guide.source.matchAll(/```tsx\n([\s\S]*?)\n```/g)];
    for (const [index, example] of examples.entries()) {
      const code = example[1];
      parseUsageExample(guide.name, code, options.target, styles);
      const imports = new Set(
        [...code.matchAll(/^import\s+['"]([^'"]+\.css)['"]/gm)].map((match) => match[1]),
      );
      const requiredStyles = sharedStyles[guide.name] ?? [`${guide.package}/${guide.name}.css`];
      for (const style of requiredStyles) {
        const aggregate = style.replace(/[^/]+$/, 'styles.css');
        if (!imports.has(style) && !imports.has(aggregate))
          throw new Error(`${guide.name}: usage example needs ${style} or ${aggregate}.`);
      }
      const bindings = Object.entries(applicationBindings)
        .filter(([name]) => new RegExp(`\\b${name}\\b`).test(code))
        .map(([name, type]) => `declare const ${name}: ${type};`)
        .join('\n');
      const filename = resolve(
        root,
        'docs/03-components',
        guide.name,
        `usage-example-${index}.tsx`,
      );
      sources.set(filename, `${bindings}\n${code}`);
    }
  }
  const host = ts.createCompilerHost(options);
  const readSource = host.readFile.bind(host);
  const sourceExists = host.fileExists.bind(host);
  host.readFile = (filename) => sources.get(filename) ?? readSource(filename);
  host.fileExists = (filename) => sources.has(filename) || sourceExists(filename);
  const program = ts.createProgram([...sources.keys()], options, host);
  const diagnostics = ts.getPreEmitDiagnostics(program);
  if (diagnostics.length) {
    throw new Error(
      ts.formatDiagnosticsWithColorAndContext(diagnostics, {
        getCanonicalFileName: (filename) => filename,
        getCurrentDirectory: () => root,
        getNewLine: () => '\n',
      }),
    );
  }
  return sources.size - 1;
}

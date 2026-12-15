import { cloneElement, createElement, Fragment, isValidElement } from 'react';
import type { ReactNode, ReactElement } from 'react';

const structural = new Set(
  'article aside main nav section header footer address div blockquote figure figcaption p h1 h2 h3 h4 h5 h6 ul ol li dl dt dd table caption thead tbody tfoot tr th td form fieldset legend pre label'.split(
    ' ',
  ),
);
const inline = new Set(
  'span strong b em i u s small mark sub sup code kbd samp var q cite abbr data time bdi bdo'.split(
    ' ',
  ),
);
const restricted = new Set('ul ol dl table thead tbody tfoot tr'.split(' '));
const roles = new Set(
  'button checkbox combobox gridcell link listbox menuitem menuitemcheckbox menuitemradio option radio scrollbar searchbox slider spinbutton switch tab textbox treeitem'.split(
    ' ',
  ),
);

type Props = Record<string, unknown> & { children?: ReactNode };
export type ElementNode = ReactElement<Props>;
export interface Source {
  path: string;
  text: string;
  guards: string[];
  start: number;
  render: () => ReactNode;
}
export interface Run {
  text: string;
  sources: Source[];
  closed: boolean;
}
export interface Atom {
  element: ElementNode;
  path: string;
  render: () => ReactNode;
}

export function editable(value: unknown) {
  return value === true || value === 'true' || value === '' || value === 'plaintext-only';
}
function withContent(element: ElementNode, render: () => ReactNode) {
  return () => {
    const child = render();
    return child === null && element.props.children != null
      ? null
      : cloneElement(element, {}, child);
  };
}
function atomic(props: Props) {
  return (
    props['data-typewriter-atomic'] === 'true' ||
    editable(props.contentEditable) ||
    props.dangerouslySetInnerHTML != null ||
    props.tabIndex != null ||
    String(props.role)
      .split(/\s+/)
      .some((role) => roles.has(role)) ||
    Object.keys(props).some((key) => /^on[A-Z]/.test(key) && typeof props[key] === 'function')
  );
}

// Preserve each collection boundary and every empty position for React reconciliation.
export function describe(children: ReactNode, id: string | undefined) {
  const runs: (Run | Atom)[] = [];
  const guards = new Map<string, string>();
  const sources: Source[] = [];
  let run: Run | undefined;
  function close() {
    if (run) run.closed = true;
    run = undefined;
  }
  function visit(
    value: ReactNode,
    parent: string,
    path: string,
    protectedBy: string[],
  ): () => ReactNode {
    if (value == null || typeof value === 'boolean') return () => null;
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'bigint') {
      const text = String(value);
      if (restricted.has(parent)) {
        if (/[^\t\n\f\r ]/.test(text)) throw new Error('Typewriter: invalid text inside ' + parent);
        return () => text;
      }
      if (!run) {
        run = { sources: [], text: '', closed: false };
        runs.push(run);
      }
      const source: Source = {
        path: path + '/' + typeof value,
        text,
        start: run.text.length,
        guards: protectedBy,
        render: () => null,
      };
      run.sources.push(source);
      sources.push(source);
      run.text += text;
      return () => source.render();
    }
    if (isValidElement<Props>(value)) {
      const { type, props } = value;
      if (value.key != null) path += '/key:' + JSON.stringify(value.key);
      if (type === Fragment) {
        const content = visit(props.children, parent, path + '/fragment', protectedBy);
        return withContent(value, content);
      }
      if (
        typeof type !== 'string' ||
        (!inline.has(type) && !structural.has(type)) ||
        atomic(props)
      ) {
        close();
        const atom: Atom = { element: value, path, render: () => null };
        runs.push(atom);
        return () => atom.render();
      }
      const block = structural.has(type);
      if (block) close();
      const owner = path + '/' + type;
      let next = protectedBy;
      if (type === 'label' || props.id != null) {
        guards.set(owner, JSON.stringify([type, props.id, props.htmlFor]));
        next = [...protectedBy, owner];
      }
      const content = visit(props.children, type, owner, next);
      if (block) close();
      return withContent(value, content);
    }
    if (typeof value === 'object' && Symbol.iterator in value) {
      if (Object.is(value[Symbol.iterator](), value))
        throw new Error('Typewriter: convert single-use iterators to arrays');
      const items = Array.from(value, (child, index) => {
        const key = isValidElement(child) && child.key != null ? 'keyed' : 'i' + index;
        return visit(child, parent, path + '/' + key, protectedBy);
      });
      return function renderCollection() {
        const nodes = items.map((item) => item());
        return nodes.every((node) => node === null)
          ? null
          : createElement(Fragment, null, ...nodes);
      };
    }
    throw new Error('Typewriter: portals, promises and asynchronous children are unsupported');
  }
  if (id !== undefined) guards.set('root', id);
  const render = visit(children, 'div', 'root', id === undefined ? [] : ['root']);
  return { runs, guards, sources, render };
}

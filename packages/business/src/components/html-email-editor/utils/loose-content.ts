export const containerTags = ['div', 'section', 'header', 'footer', 'main', 'article', 'center'];

const blockSelector = [
  ...containerTags,
  'p',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'ul',
  'ol',
  'li',
  'table',
  'blockquote',
  'pre',
  'hr',
].join();

function isInline(node: Node) {
  if (!(node instanceof Element)) return true;
  return !node.matches(blockSelector) && !node.querySelector(blockSelector);
}

function hasContent(node: Node) {
  if (node instanceof Element) return !node.matches('style, script, title, noscript, template');
  // Collapsible whitespace only; a non-breaking space is content.
  return node.nodeType === Node.TEXT_NODE && /[^ \t\r\n\f]/.test(node.textContent ?? '');
}

function createLine(parent: Element) {
  const line = parent.ownerDocument.createElement('p');
  line.setAttribute('style', 'margin: 0px');
  return line;
}

/** Turns inline flex and grid items into blocks, as the browser does when it lays them out. */
function blockifyItems(element: HTMLElement) {
  for (const child of Array.from(element.children)) {
    if (child.localName !== 'span' || !child.hasAttribute('style')) continue;
    const item = element.ownerDocument.createElement('div');
    item.setAttribute('style', child.getAttribute('style') ?? '');
    item.append(...Array.from(child.childNodes));
    child.replaceWith(item);
  }
}

/** The editor needs a paragraph as first list item content, so a leading container is unwrapped. */
function unwrapLeadingContainers(item: HTMLElement) {
  for (;;) {
    const first = Array.from(item.childNodes).find(hasContent);
    if (!(first instanceof Element) || !containerTags.includes(first.localName)) return;
    first.replaceWith(...Array.from(first.childNodes));
  }
}

/**
 * The editor schema needs paragraphs inside cells, containers, list items and quotes. Text placed
 * there directly gets a paragraph without margins, so the layout of the source stays the same.
 */
export function wrapLooseContent(source: Node): HTMLElement {
  const element = source.cloneNode(true) as HTMLElement;
  if (element.localName === 'li') unwrapLeadingContainers(element);
  const hasItems = /(?:flex|grid)$/.test(element.style.display);
  if (hasItems) blockifyItems(element);
  let run: Node[] = [];
  const closeRun = () => {
    const [first] = run;
    if (first && run.some(hasContent)) {
      const line = createLine(element);
      element.insertBefore(line, first);
      line.append(...run);
    }
    run = [];
  };
  for (const child of Array.from(element.childNodes)) {
    // Every element in a flex or grid container is an item of its own.
    if (hasItems && child instanceof Element) closeRun();
    if (isInline(child)) run.push(child);
    if (!isInline(child) || (hasItems && child instanceof Element)) closeRun();
  }
  closeRun();
  if (!Array.from(element.childNodes).some(hasContent)) element.append(createLine(element));
  return element;
}

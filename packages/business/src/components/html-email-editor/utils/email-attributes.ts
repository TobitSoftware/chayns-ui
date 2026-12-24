import { isSafeImageSrc } from './url-safety.js';

export type EmailAttributes = Readonly<Record<string, string>>;

const cellAttributes = [
  'width',
  'height',
  'bgcolor',
  'background',
  'align',
  'valign',
  'dir',
  'role',
];

/** HTML attributes that are kept per node or mark. Paragraph alignment is owned by the toolbar. */
const attributeNames: Readonly<Record<string, readonly string[]>> = {
  table: [
    'width',
    'height',
    'bgcolor',
    'background',
    'align',
    'cellpadding',
    'cellspacing',
    'border',
    'dir',
    'role',
  ],
  tableRow: ['height', 'bgcolor', 'background', 'align', 'valign', 'dir', 'role'],
  tableCell: cellAttributes,
  tableHeader: cellAttributes,
  emailContainer: ['align', 'dir', 'role'],
  editableRegion: ['align', 'dir', 'role'],
  // The image node already owns width and height.
  image: ['align', 'border', 'dir', 'role'],
  horizontalRule: ['width', 'align', 'role'],
};

const columnAttributeNames = ['width', 'span', 'align', 'valign'];

function readNamedAttributes(element: Element, names: readonly string[]) {
  const entries = names.flatMap((name): [string, string][] => {
    const value = element.getAttribute(name)?.trim();
    if (!value) return [];
    if (name === 'background' && !isSafeImageSrc(value)) return [];
    if (name === 'dir' && !/^(?:ltr|rtl|auto)$/i.test(value)) return [];
    return [[name, value]];
  });
  return entries.length ? (Object.fromEntries(entries) as EmailAttributes) : null;
}

export function readEmailAttributes(element: Element, type: string) {
  return readNamedAttributes(element, attributeNames[type] ?? ['dir', 'role']);
}

export function readColumnAttributes(element: Element) {
  return readNamedAttributes(element, columnAttributeNames);
}

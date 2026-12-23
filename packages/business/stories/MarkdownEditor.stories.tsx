import { useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { MarkdownEditor, markdownEditorDefaultItems } from '@chayns-ui/business';
import type { MarkdownEditorProps, MarkdownEditorRef } from '@chayns-ui/business';
import '@chayns-ui/business/styles.css';
import './markdown-editor.stories.css';
import usage from '../../../docs/03-components/markdown-editor/markdown-editor-usage.md?raw';

const defaultLinkLabels = {
  text: 'Text',
  url: 'URL',
  cancel: 'Abbrechen',
  save: 'Speichern',
  remove: 'Link entfernen',
  invalidUrl: 'Bitte eine gültige URL eingeben.',
};

function ControlledMarkdownEditor(props: Partial<MarkdownEditorProps>) {
  const [value, setValue] = useState(props.value ?? '**Markdown** bearbeiten');
  const [html, setHtml] = useState('');
  const editorRef = useRef<MarkdownEditorRef>(null);

  return (
    <div className="chayns-storybook-example-markdown-editor">
      <div className="chayns-storybook-example-markdown-editor__input">
        <MarkdownEditor
          aria-label="Markdown bearbeiten"
          {...props}
          ref={editorRef}
          value={value}
          onValueChange={setValue}
          linkLabels={props.linkLabels ?? defaultLinkLabels}
          placeholder={props.placeholder ?? 'Text eingeben'}
        />
      </div>
      <div className="chayns-storybook-example-markdown-editor__output">
        <strong>Markdown value</strong>
        <pre>{value || '(leer)'}</pre>
        <button type="button" onClick={() => setHtml(editorRef.current?.getHTML() ?? '')}>
          HTML auslesen
        </button>
        <pre aria-label="Aktuelles HTML">{html || '(noch nicht ausgelesen)'}</pre>
      </div>
    </div>
  );
}

function ReplyDraftEditor() {
  const [value, setValue] = useState(
    'Hallo Markus,\n\ndanke für Deine Nachricht. Ich melde mich in Kürze bei Dir.\n\nViele Grüße\nAlexander',
  );

  return (
    <div className="chayns-storybook-example-markdown-editor">
      <div className="chayns-storybook-example-markdown-editor__reply">
        <MarkdownEditor
          aria-label="Antwort verfassen"
          value={value}
          onValueChange={setValue}
          linkLabels={{
            text: 'Text',
            url: 'URL',
            cancel: 'Abbrechen',
            save: 'Speichern',
            remove: 'Link entfernen',
            invalidUrl: 'Bitte eine gültige URL eingeben.',
          }}
          placeholder=""
        />
      </div>
    </div>
  );
}

const meta = {
  title: 'Business/MarkdownEditor',
  component: MarkdownEditor,
  tags: ['autodocs'],
  args: {
    linkLabels: defaultLinkLabels,
    value: '',
    onValueChange: () => undefined,
    placeholder: 'Markdown eingeben',
  },
  argTypes: {
    'aria-label': {
      control: 'text',
      description: 'Required localized accessible name for the editor control.',
      table: { category: 'Accessibility', type: { summary: 'string' } },
    },
    'aria-labelledby': {
      control: 'text',
      description: 'ID of an element that provides the editor accessible name.',
      table: { category: 'Accessibility', type: { summary: 'string' } },
    },
    value: {
      control: 'text',
      description: 'Controlled Markdown string rendered and edited by Tiptap.',
      table: { category: 'Value', type: { summary: 'string' } },
    },
    onValueChange: {
      control: false,
      description: 'Receives the updated Markdown string after each document change.',
      table: { category: 'Value', type: { summary: '(value: string) => void' } },
    },
    items: {
      control: false,
      description: 'Replaces default toolbar items. Use exported defaults as a starting point.',
      table: { category: 'Toolbar' },
    },
    linkLabels: {
      control: false,
      description: 'Localized labels for the link popup fields, actions, and validation message.',
      table: { category: 'Toolbar' },
    },
    placeholder: {
      control: 'text',
      description: 'Optional hint shown while the document is empty.',
      table: { category: 'Content' },
    },
    defaultFontFamily: {
      control: 'text',
      description: 'Font of text and placeholder. Inherited when omitted.',
      table: { category: 'Typography' },
    },
    defaultFontSize: {
      control: 'number',
      description: 'Font size of text and placeholder in fontSizeUnit. Inherited when omitted.',
      table: { category: 'Typography' },
    },
    fontSizeUnit: {
      control: 'inline-radio',
      options: ['pt', 'px'],
      description: 'Unit of defaultFontSize.',
      table: { category: 'Typography', defaultValue: { summary: 'pt' } },
    },
    readOnly: {
      control: 'boolean',
      description: 'Keeps content readable while preventing editing and toolbar actions.',
      table: { category: 'State', defaultValue: { summary: 'false' } },
    },
    disabled: {
      control: 'boolean',
      description: 'Disables editing and all toolbar actions.',
      table: { category: 'State', defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: { description: { component: usage } },
    controls: { expanded: true, sort: 'requiredFirst' },
    a11y: { test: 'error' },
  },
  render: (args) => <ControlledMarkdownEditor {...args} />,
} satisfies Meta<typeof MarkdownEditor>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Controlled',
  parameters: {
    docs: {
      description: {
        story: 'The consumer owns Markdown state and receives updates through onValueChange.',
      },
    },
  },
};

export const ReplyDraft: Story = {
  name: 'Antwortentwurf',
  render: () => <ReplyDraftEditor />,
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Zeigt die benötigten Props: zugänglicher Name, kontrollierter Markdown-Wert, Änderungs-Handler und optionaler Placeholder.',
      },
    },
  },
};

export const CustomToolbar: Story = {
  name: 'Eigene Toolbar',
  args: {
    items: markdownEditorDefaultItems.filter((item) =>
      ['bold', 'italic', 'link'].includes(item.id),
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'Providing items replaces the default toolbar. This example keeps bold, italic, and link.',
      },
    },
  },
};

export const MailFont: Story = {
  name: 'Schrift für E-Mails',
  args: { defaultFontFamily: 'Roboto', defaultFontSize: 15, fontSizeUnit: 'px' },
  parameters: {
    docs: {
      description: {
        story: 'The font props style text and placeholder only; the Markdown value is unchanged.',
      },
    },
  },
};

export const PageStyles: Story = {
  name: 'Styles der umgebenden Seite',
  args: { ...MailFont.args },
  render: (args) => (
    <div className="chayns-storybook-example-markdown-editor--page-styles">
      <ControlledMarkdownEditor {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textbox = canvas.getByRole('textbox', { name: 'Markdown bearbeiten' });
    const placeholder = getComputedStyle(textbox.querySelector('p')!, '::before');
    await expect(placeholder.content).toBe('"Markdown eingeben"');
    await expect(placeholder.fontFamily).toBe('Roboto');
    await expect(placeholder.fontSize).toBe('15px');

    await userEvent.click(textbox);
    await userEvent.type(textbox, 'Standard');
    await waitFor(() =>
      expect(within(textbox).getByText('Standard')).toHaveStyle({
        fontFamily: 'Roboto',
        fontSize: '15px',
      }),
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'The font props also apply when the application styles paragraphs globally.',
      },
    },
  },
};

export const ReadOnly: Story = {
  name: 'Nur lesen',
  args: { readOnly: true, value: 'Dieser **Markdown-Text** ist schreibgeschützt.' },
  parameters: {
    docs: {
      description: {
        story: 'Read-only content remains visible; editing and toolbar actions are disabled.',
      },
    },
  },
};

export const Disabled: Story = {
  name: 'Deaktiviert',
  args: { disabled: true, value: 'Dieser Editor ist deaktiviert.' },
  parameters: {
    docs: {
      description: { story: 'Disabled prevents editing and activation of toolbar buttons.' },
    },
  },
};

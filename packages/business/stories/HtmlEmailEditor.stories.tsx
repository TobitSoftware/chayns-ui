import { useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { HtmlEmailEditor } from '@chayns-ui/business';
import type { HtmlEmailEditorProps, HtmlEmailEditorRef } from '@chayns-ui/business';
import '@chayns-ui/business/styles.css';
import './html-email-editor.stories.css';
import usage from '../../../docs/03-components/html-email-editor/html-email-editor-usage.md?raw';

const templateValue = `<p>Hallo,</p>
<div data-editable-region="intro"><p>hier steht Ihr persönlicher Text.</p></div>
<p>Ihre Bestellung wird in den nächsten Tagen versendet.</p>
<div data-editable-region="signature"><p>Viele Grüße<br>Ihr Team</p></div>`;

function ControlledHtmlEmailEditor(props: Partial<HtmlEmailEditorProps>) {
  const [value, setValue] = useState(props.value ?? '');
  const [backgroundColor, setBackgroundColor] = useState<string | undefined>();
  const [emailHtml, setEmailHtml] = useState('');
  const [regions, setRegions] = useState('');
  const editorRef = useRef<HtmlEmailEditorRef>(null);

  return (
    <div className="chayns-storybook-example-html-email-editor">
      <HtmlEmailEditor
        aria-label="E-Mail verfassen"
        placeholder="Schreib deine Antwort …"
        onAiClick={() => undefined}
        onInsertImage={() =>
          Promise.resolve({
            src: 'https://picsum.photos/320/160',
            alt: 'Beispielbild',
          })
        }
        onAttachmentClick={() => undefined}
        backgroundColor={backgroundColor}
        onBackgroundColorChange={setBackgroundColor}
        {...props}
        ref={editorRef}
        className="chayns-storybook-example-html-email-editor__editor"
        value={value}
        onValueChange={setValue}
      />
      <div className="chayns-storybook-example-html-email-editor__output">
        <button type="button" onClick={() => setEmailHtml(editorRef.current?.getEmailHTML() ?? '')}>
          E-Mail-HTML auslesen
        </button>
        <pre aria-label="E-Mail-HTML">{emailHtml || '(noch nicht ausgelesen)'}</pre>
        {props.restrictToEditableRegions ? (
          <>
            <button
              type="button"
              onClick={() =>
                setRegions(JSON.stringify(editorRef.current?.getRegionContents() ?? {}, null, 2))
              }
            >
              Bereiche auslesen
            </button>
            <pre aria-label="Bereichsinhalte">{regions || '(noch nicht ausgelesen)'}</pre>
          </>
        ) : null}
      </div>
    </div>
  );
}

const meta = {
  title: 'Business/HtmlEmailEditor',
  component: HtmlEmailEditor,
  tags: ['autodocs'],
  args: {
    value: '',
    onValueChange: () => undefined,
  },
  parameters: {
    docs: { description: { component: usage } },
  },
  render: (args) => <ControlledHtmlEmailEditor {...args} />,
} satisfies Meta<typeof HtmlEmailEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Formatted: Story = {
  args: {
    value:
      '<h2>Neuigkeiten</h2><p><span style="font-family: Georgia; font-size: 14pt">Sehr geehrte Damen und Herren,</span></p><p style="text-align: center"><strong>fett</strong>, <em>kursiv</em>, <mark data-color="#fff3a3" style="background-color: #fff3a3">markiert</mark> und <span style="color: #c0392b">farbig</span>.</p><ul><li><p>Punkt eins</p></li><li><p>Punkt zwei</p></li></ul><blockquote><p>Ein Zitat</p></blockquote>',
  },
};

export const PixelFontSize: Story = {
  args: {
    defaultFontFamily: 'Roboto',
    defaultFontSize: 15,
    fontSizeUnit: 'px',
    value:
      '<p>Standardschrift</p><p><span style="font-size: 12pt">12pt wird als 16px angezeigt</span></p>',
  },
};

export const PageStyles: Story = {
  args: {
    defaultFontFamily: 'Roboto',
    defaultFontSize: 15,
    fontSizeUnit: 'px',
  },
  render: (args) => (
    <div className="chayns-storybook-example-html-email-editor--page-styles">
      <ControlledHtmlEmailEditor {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const mailFont = { fontFamily: 'Roboto', fontSize: '15px' };
    await expect(canvas.getByText('Schreib deine Antwort …')).toHaveStyle(mailFont);

    const textbox = canvas.getByRole('textbox', { name: 'E-Mail verfassen' });
    await userEvent.click(textbox);
    await userEvent.type(textbox, 'Standard');
    await waitFor(() => expect(canvas.getByText('Standard')).toHaveStyle(mailFont));

    const size = canvas.getByRole('button', { name: 'Schriftgröße' });
    await expect(size).toHaveTextContent('15px');
    await userEvent.tripleClick(canvas.getByText('Standard'));
    await userEvent.click(size);
    await userEvent.click(within(document.body).getByRole('option', { name: '24px' }));
    await waitFor(() =>
      expect(canvas.getByText('Standard')).toHaveStyle({ fontFamily: 'Roboto', fontSize: '24px' }),
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Schriftart' }));
    await userEvent.click(within(document.body).getByRole('option', { name: 'Georgia' }));
    await waitFor(() =>
      expect(canvas.getByText('Standard')).toHaveStyle({ fontFamily: 'Georgia', fontSize: '24px' }),
    );
  },
};

export const EditableRegions: Story = {
  args: { value: templateValue, restrictToEditableRegions: true },
};

export const ReadOnly: Story = {
  args: { value: '<p>Nur lesbar</p>', readOnly: true },
};

export const Disabled: Story = {
  args: { value: '<p>Deaktiviert</p>', disabled: true },
};

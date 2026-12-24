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

const logo =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

const layoutValue = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #eef2f7">
<tr><td align="center" style="padding: 16px">
<table role="presentation" cellpadding="0" cellspacing="0" style="width: 100%; max-width: 650px; background: #ffffff; font-family: Georgia, serif">
<tr><td align="center" style="padding: 24px 24px 0"><a href="https://example.com"><img src="${logo}" alt="Logo" width="120" height="40" style="display: block; border-radius: 8px"></a></td></tr>
<tr><td style="padding: 24px; font-size: 20px">Tabellenlayout mit 650px</td></tr>
</table>
</td></tr>
</table>
<div style="max-width: 600px; margin: 0 auto; padding: 24px; box-sizing: border-box; border-radius: 16px; box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25); background: linear-gradient(135deg, #1d4ed8, #7c3aed); color: #ffffff">
<h2 style="margin: 0 0 8px">Container mit Verlauf</h2>
<p style="margin: 0 0 16px">Abgerundet, mit Schatten und zentriert.</p>
<a href="https://example.com" style="display: inline-block; padding: 12px 24px; border-radius: 8px; background-color: #ffffff; color: #1d4ed8; font-weight: 700; text-decoration: none">Jetzt ansehen</a>
</div>
<div style="display: flex; gap: 16px; max-width: 600px; margin: 24px auto 0">
<div style="flex: 1; padding: 16px; box-sizing: border-box; background-color: #dcfce7">Linke Spalte</div>
<div style="flex: 1; padding: 16px; box-sizing: border-box; background-color: #fef9c3">Rechte Spalte</div>
</div>
<table><tr><th>Artikel</th><th>Menge</th></tr><tr><td>Einfache Tabelle</td><td>2</td></tr></table>`;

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

export const TemplateLayout: Story = {
  args: { value: layoutValue },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textbox = await canvas.findByRole('textbox', { name: 'E-Mail verfassen' });
    const box = (element: Element | null | undefined) => {
      if (!element) throw new Error('Layout element missing');
      return element.getBoundingClientRect();
    };
    const expectCentered = async (inner: DOMRect, outer: DOMRect) => {
      await expect(
        Math.abs(inner.left - outer.left - (outer.right - inner.right)),
      ).toBeLessThanOrEqual(2);
    };

    const layout = canvas.getByText('Tabellenlayout mit 650px').closest('table');
    await expect(box(layout).width).toBeLessThanOrEqual(650);
    await expectCentered(box(layout), box(layout?.parentElement));
    await expect(canvas.getByText('Tabellenlayout mit 650px')).toHaveStyle({
      fontFamily: 'Georgia, serif',
      fontSize: '20px',
    });
    await expect(layout?.querySelector('td')).toHaveStyle({ borderTopWidth: '0px' });

    const image = canvas.getByRole('img', { name: 'Logo' });
    await expect(image.closest('a')).toHaveAttribute('href', 'https://example.com');
    const imageCell = box(image.closest('td'));
    await expect(imageCell.bottom - box(image).bottom).toBeLessThanOrEqual(1);

    const container = canvas.getByRole('heading', { name: 'Container mit Verlauf' }).parentElement;
    await expect(box(container).width).toBeLessThanOrEqual(600);
    await expectCentered(box(container), box(textbox));

    await expect(canvas.getByRole('link', { name: 'Jetzt ansehen' })).toHaveStyle({
      display: 'inline-block',
      paddingLeft: '24px',
      backgroundColor: 'rgb(255, 255, 255)',
    });

    const left = box(canvas.getByText('Linke Spalte').parentElement);
    const right = box(canvas.getByText('Rechte Spalte').parentElement);
    await expect(Math.abs(left.top - right.top)).toBeLessThanOrEqual(1);
    await expect(right.left - left.right).toBeCloseTo(16, 0);

    await expect(canvas.getByRole('cell', { name: 'Einfache Tabelle' })).toHaveStyle({
      borderTopWidth: '1px',
    });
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

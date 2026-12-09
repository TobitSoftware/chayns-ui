import { createRef } from 'react';
import { renderToString } from 'react-dom/server';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import Attachment from '../src/components/attachment/Attachment.js';

describe('Attachment', () => {
  it('keeps the complete filename as text and supplementary native title', () => {
    const name = 'Kampagnenplan_Kundenkommunikation_mit_sehr_langem_Dateinamen.pdf';
    const { rerender } = render(
      <Attachment locale="de-DE" mimeType="application/pdf" name={name} size={1024} />,
    );

    expect(screen.getByText(name)).toHaveAttribute('title', name);
    rerender(
      <Attachment locale="de-DE" mimeType="application/pdf" name="Neu.pdf" size={1024} />,
    );
    expect(screen.getByText('Neu.pdf')).toHaveAttribute('title', 'Neu.pdf');
  });

  it('uses the MIME fallback icon and shows localized type and decimal size', () => {
    const { container } = render(
      <Attachment locale="de-DE" mimeType="text/plain; charset=utf-8" name="Bericht.txt" size={2458} />,
    );

    expect(container.querySelector('.fa-file-lines')).toBeInTheDocument();
    expect(screen.getByText('TXT · 2,5 kB')).toBeInTheDocument();
  });

  it.each([
    ['application/pdf', '.fa-file-pdf', 'PDF'],
    ['image/png', '.fa-file-image', 'PNG'],
    ['audio/mpeg', '.fa-file-audio', 'MPEG'],
    ['video/mp4', '.fa-file-video', 'MP4'],
    ['text/csv', '.fa-file-excel', 'CSV'],
    [
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      '.fa-file-powerpoint',
      'PPTX',
    ],
    ['application/zip', '.fa-file-zipper', 'ZIP'],
    ['application/x-tar', '.fa-file-zipper', 'TAR'],
    ['application/gzip', '.fa-file-zipper', 'GZ'],
    ['application/msword', '.fa-file-lines', 'DOC'],
    ['application/vnd.oasis.opendocument.text', '.fa-file-lines', 'ODT'],
    ['application/json', '.fa-file-lines', 'JSON'],
    ['application/xml', '.fa-file-lines', 'XML'],
    ['application/yaml', '.fa-file-lines', 'YAML'],
    ['text/markdown', '.fa-file-lines', 'MD'],
    ['image/jpeg', '.fa-file-image', 'JPG'],
    ['application/octet-stream', '.fa-file', 'application/octet-stream'],
  ])('maps %s to its file icon and short type', (mimeType, selector, shortName) => {
    const { container } = render(
      <Attachment locale="en-US" mimeType={mimeType} name="file" size={1000} />,
    );

    expect(container.querySelector(selector)).toBeInTheDocument();
    expect(screen.getByText(`${shortName} · 1 kB`)).toBeInTheDocument();
  });

  it('scales a rounded decimal value into the next unit', () => {
    render(
      <Attachment locale="en-US" mimeType="text/plain" name="Report.txt" size={999950} />,
    );

    expect(screen.getByText('TXT · 1 MB')).toBeInTheDocument();
  });

  it('uses the preview instead of the MIME icon and hides it from assistive technology', () => {
    const { container } = render(
      <Attachment
        locale="en-US"
        mimeType="application/pdf"
        name="Report.pdf"
        preview={<img alt="decorative preview" src="/preview.png" />}
        size={1024}
      />,
    );

    expect(container.querySelector('.fa-file-pdf')).not.toBeInTheDocument();
    expect(screen.getByRole('img', { hidden: true })).toHaveAttribute('src', '/preview.png');
    expect(container.querySelector('.chayns-attachment__preview')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
    expect(screen.getByText('PDF · 1 kB')).toBeInTheDocument();
  });

  it('renders a native download link and remove button with localized names', () => {
    const onRemove = vi.fn();
    render(
      <Attachment
        downloadLabel="Download report"
        downloadUrl="/report.pdf"
        locale="en-US"
        mimeType="application/pdf"
        name="Report.pdf"
        onRemove={onRemove}
        removeLabel="Remove report"
        size={0}
      />,
    );

    expect(screen.getByRole('link', { name: 'Download report' })).toHaveAttribute(
      'href',
      '/report.pdf',
    );
    expect(screen.getByRole('link', { name: 'Download report' })).toHaveClass(
      'chayns-button--no-hover-lift',
    );
    expect(screen.getByRole('link', { name: 'Download report' })).toHaveClass(
      'chayns-icon-button--ghost',
    );
    const removeButton = screen.getByRole('button', { name: 'Remove report' });
    expect(removeButton).toHaveClass('chayns-button--no-hover-lift');
    expect(removeButton).toHaveClass('chayns-icon-button--ghost');
    fireEvent.click(removeButton);
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it('renders each optional action independently', () => {
    const base = {
      locale: 'en-US',
      mimeType: 'text/plain',
      name: 'Report.txt',
      size: 0,
    };
    const { rerender } = render(<Attachment {...base} />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();

    rerender(<Attachment {...base} downloadLabel="Download report" downloadUrl="/report.txt" />);
    expect(screen.getByRole('link', { name: 'Download report' })).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();

    rerender(
      <Attachment {...base} onRemove={() => undefined} removeLabel="Remove report" />,
    );
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Remove report' })).toBeInTheDocument();
  });

  it('keeps disabled actions visible but unavailable', () => {
    render(
      <Attachment
        disabled
        downloadLabel="Download report"
        downloadUrl="/report.pdf"
        locale="en-US"
        mimeType="application/pdf"
        name="Report.pdf"
        onRemove={() => undefined}
        removeLabel="Remove report"
        size={0}
      />,
    );

    expect(screen.getByRole('link', { name: 'Download report' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    expect(screen.getByRole('link', { name: 'Download report' })).not.toHaveAttribute('href');
    expect(screen.getByRole('link', { name: 'Download report' })).toHaveAttribute('tabindex', '-1');
    expect(screen.getByRole('button', { name: 'Remove report' })).toBeDisabled();
  });

  it('forwards native div props and ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Attachment data-purpose="file" locale="en-US" mimeType="text/plain" name="Report" ref={ref} size={0} />,
    );

    expect(ref.current).toHaveAttribute('data-purpose', 'file');
  });

  it('renders on the server without browser globals', () => {
    expect(() =>
      renderToString(
        <Attachment locale="en-US" mimeType="text/plain" name="Report.txt" size={0} />,
      ),
    ).not.toThrow();
  });

  it('rejects invalid file sizes, MIME types and action labels', () => {
    expect(() =>
      render(<Attachment locale="en-US" mimeType="text/plain" name="Report" size={-1} />),
    ).toThrow('Attachment size must be a finite non-negative byte count.');
    expect(() =>
      render(<Attachment locale="en-US" mimeType="invalid" name="Report" size={0} />),
    ).toThrow('Attachment requires a valid MIME type.');
    expect(() =>
      render(<Attachment locale="en-US" mimeType="text/" name="Report" size={0} />),
    ).toThrow('Attachment requires a valid MIME type.');
    expect(() =>
      render(
        <Attachment downloadUrl="/report.pdf" locale="en-US" mimeType="application/pdf" name="Report" size={0} />,
      ),
    ).toThrow('Attachment requires a localized downloadLabel when downloadUrl is set.');
    expect(() =>
      render(
        <Attachment
          locale="en-US"
          mimeType="application/pdf"
          name="Report"
          onRemove={() => undefined}
          size={0}
        />,
      ),
    ).toThrow('Attachment requires a localized removeLabel when onRemove is set.');
    expect(() =>
      render(<Attachment locale="not_a_locale" mimeType="text/plain" name="Report" size={0} />),
    ).toThrow();
  });
});

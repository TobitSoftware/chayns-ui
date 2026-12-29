import { createRef } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import ProfileImagePicker from '../src/components/profile-image-picker/ProfileImagePicker.js';

const labels = {
  actions: 'Bildaktionen',
  add: 'Bild hinzufügen',
  change: 'Ändern',
  remove: 'Löschen',
  busy: 'Bild wird aktualisiert',
  error: 'Änderung fehlgeschlagen',
};

function setup() {
  const props = {
    name: 'Max Mustermann',
    labels,
    onUpload: vi.fn<(file: File) => Promise<void>>().mockResolvedValue(undefined),
    onDelete: vi.fn<() => Promise<void>>().mockResolvedValue(undefined),
  };
  return { props, user: userEvent.setup() };
}

function fileInput(container: HTMLElement) {
  const input = container.querySelector<HTMLInputElement>('input[type=file]');
  if (!input) throw new Error('Missing native image input');
  return input;
}

describe('ProfileImagePicker', () => {
  it('updates and clears the image background without styling the action', () => {
    const { props } = setup();
    const picker = (imageBackground?: string) => (
      <ProfileImagePicker
        {...props}
        src="agent.png"
        imageBackground={imageBackground}
        style={{ background: 'white' }}
      />
    );
    const { rerender } = render(picker());
    const avatar = screen.getByRole('img');
    const button = screen.getByRole('button');
    const background = () => avatar.style.getPropertyValue('--chayns-profile-image-background');
    expect(background()).toBe('');

    rerender(picker('transparent'));
    expect(background()).toBe('transparent');
    const gradient = 'linear-gradient(135deg, white, blue)';
    rerender(picker(gradient));
    expect(background()).toBe(gradient);
    expect(button).not.toHaveAttribute('imageBackground');
    expect(button.style.background).toBe('white');

    rerender(picker());
    expect(background()).toBe('');
    expect(avatar).not.toHaveAttribute('data-image-background');
  });

  it('keeps the menu for a broken URL and allows retrying a failed deletion', async () => {
    const { props, user } = setup();
    props.onDelete.mockRejectedValueOnce(new Error('Failed to remove'));
    render(<ProfileImagePicker {...props} src="missing.jpg" />);
    const avatar = screen.getByRole('img');
    fireEvent.error(avatar.querySelector('img')!);
    expect(avatar).toHaveTextContent('MM');
    await user.click(screen.getByRole('button', { name: labels.actions }));
    await user.click(screen.getByRole('menuitem', { name: labels.remove }));
    expect(await screen.findByRole('alert')).toHaveTextContent(labels.error);
    const retry = screen.getByRole('button', { name: labels.actions });
    expect(retry).toHaveFocus();
    await user.click(retry);
    await user.click(screen.getByRole('menuitem', { name: labels.remove }));
    expect(props.onDelete).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByRole('button', { name: labels.actions })).toBeEnabled();
  });

  it('opens the single-image chooser directly and immediately submits the same file again', async () => {
    const { props, user } = setup();
    const ref = createRef<HTMLButtonElement>();
    const { container } = render(<ProfileImagePicker {...props} id="add" ref={ref} />);
    const add = screen.getByRole('button', { name: labels.add });
    const input = fileInput(container);
    const open = vi.spyOn(input, 'click');

    expect(ref.current).toBe(add);
    expect(add).toHaveAttribute('id', 'add');
    expect(add).toHaveAttribute('type', 'button');
    expect(screen.getByRole('img', { name: props.name })).toHaveTextContent('MM');
    expect(input).toHaveAttribute('accept', 'image/*');
    expect(input).not.toHaveAttribute('multiple');

    await user.tab();
    expect(add).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(open).toHaveBeenCalledOnce();
    expect(screen.queryByRole('menu')).toBeNull();
    fireEvent.change(input, { target: { files: [] } });
    expect(props.onUpload).not.toHaveBeenCalled();

    const image = new File(['image'], 'photo.jpg', { type: 'image/jpeg' });
    await user.upload(input, image);
    expect(props.onUpload).toHaveBeenCalledWith(image);
    expect(input.value).toBe('');
    await user.upload(input, image);
    expect(props.onUpload).toHaveBeenCalledTimes(2);
    expect(props.onDelete).not.toHaveBeenCalled();
  });

  it('uses the real menu, calls the native picker on change and leaves deletion to the consumer', async () => {
    const { props, user } = setup();
    const ref = createRef<HTMLButtonElement>();
    const { container, rerender } = render(
      <ProfileImagePicker {...props} ref={ref} src="person.jpg" />,
    );
    const open = vi.spyOn(fileInput(container), 'click');
    const trigger = screen.getByRole('button', { name: labels.actions });
    expect(ref.current).toBe(trigger);
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(screen.getByRole('img').querySelector('img')).toHaveAttribute('src', 'person.jpg');

    await user.click(trigger);
    expect(screen.getByRole('menuitem', { name: labels.change })).toHaveFocus();
    expect(screen.getByRole('separator')).toBeInTheDocument();
    await user.keyboard('{Enter}');
    expect(open).toHaveBeenCalledOnce();
    expect(props.onUpload).not.toHaveBeenCalled();
    expect(screen.queryByRole('menu')).toBeNull();
    expect(trigger).toHaveFocus();

    await user.click(trigger);
    await user.keyboard('{End}{Enter}');
    expect(props.onDelete).toHaveBeenCalledOnce();
    expect(open).toHaveBeenCalledOnce();
    expect(screen.getByRole('button', { name: labels.actions })).toHaveFocus();
    rerender(<ProfileImagePicker {...props} ref={ref} />);
    expect(ref.current).toBe(screen.getByRole('button', { name: labels.add }));
  });

  it('blocks duplicate uploads, keeps the old image, reports failures and retries without stealing focus', async () => {
    const { props, user } = setup();
    let reject!: () => void;
    props.onUpload.mockReturnValueOnce(
      new Promise<void>((_, fail) => {
        reject = fail;
      }),
    );
    const { container } = render(
      <>
        <ProfileImagePicker {...props} src="current.jpg" />
        <button>Weiter</button>
      </>,
    );
    const input = fileInput(container);
    const image = new File(['image'], 'a.png', { type: 'image/png' });

    await user.upload(input, image);
    expect(screen.getByRole('status')).toHaveTextContent(labels.busy);
    expect(screen.getByRole('button', { name: labels.busy })).toHaveAttribute('aria-busy', 'true');
    expect(input).toBeDisabled();
    fireEvent.change(input, { target: { files: [image] } });
    expect(props.onUpload).toHaveBeenCalledOnce();
    await user.click(screen.getByText('Weiter'));
    reject();
    expect(await screen.findByRole('alert')).toHaveTextContent(labels.error);
    expect(screen.getByText('Weiter')).toHaveFocus();
    expect(screen.getByRole('img').querySelector('img')).toHaveAttribute('src', 'current.jpg');

    fireEvent.change(input, { target: { files: [image] } });
    await waitFor(() => expect(input).toBeEnabled());
    expect(props.onUpload).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('honours disabled and a cancelled native click on either trigger', async () => {
    const { props, user } = setup();
    const { container, rerender } = render(<ProfileImagePicker {...props} disabled />);
    const input = fileInput(container);
    const open = vi.spyOn(input, 'click');
    expect(input).toBeDisabled();
    expect(screen.getByRole('button')).toBeDisabled();
    fireEvent.change(input, { target: { files: [new File([], 'image')] } });
    expect(props.onUpload).not.toHaveBeenCalled();

    for (const src of ['', 'image.jpg']) {
      rerender(
        <ProfileImagePicker {...props} src={src} onClick={(event) => event.preventDefault()} />,
      );
      await user.click(screen.getByRole('button'));
      expect(screen.queryByRole('menu')).toBeNull();
      expect(open).not.toHaveBeenCalled();
    }
  });
});

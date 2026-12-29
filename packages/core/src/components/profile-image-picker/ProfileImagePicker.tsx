import { type CSSProperties, forwardRef, useEffect, useMemo, useRef, useState } from 'react';

import { composeNativeRefs } from '../../utils/native-ref.js';
import Avatar from '../avatar/Avatar.js';
import ContextMenu from '../context-menu/ContextMenu.js';
import IconButton from '../icon-button/IconButton.js';
import type { ProfileImagePickerProps } from './ProfileImagePicker.types.js';

type ImageStyle = CSSProperties & {
  '--chayns-profile-image-background': CSSProperties['background'];
};

const ProfileImagePicker = forwardRef<HTMLButtonElement, ProfileImagePickerProps>(
  function ProfileImagePicker(
    { name, src, imageBackground, labels, onUpload, onDelete, disabled, onClick, ...buttonProps },
    ref,
  ) {
    const input = useRef<HTMLInputElement>(null);
    const button = useRef<HTMLButtonElement>(null);
    const triggerRef = useMemo(() => composeNativeRefs(button, ref), [ref]);
    const [state, setState] = useState<'idle' | 'busy' | 'error'>('idle');
    const busy = state === 'busy';
    const pending = useRef(false);
    const wasBusy = useRef(false);

    const imageStyle: ImageStyle = { '--chayns-profile-image-background': imageBackground };

    useEffect(() => {
      const finished = wasBusy.current && !busy;
      wasBusy.current = busy;
      // Changing between the menu and the add action replaces the focused node.
      if (finished && document.activeElement === document.body)
        button.current?.focus({ preventScroll: true });
    }, [busy]);

    async function run(action: () => Promise<void>) {
      if (disabled || pending.current) return;
      pending.current = true;
      setState('busy');
      try {
        await action();
        setState('idle');
      } catch {
        setState('error');
      } finally {
        pending.current = false;
      }
    }

    function chooseFile() {
      input.current?.click();
    }

    return (
      <div className="chayns-profile-image-picker">
        <div className="chayns-profile-image-picker__picture" data-busy={busy || undefined}>
          <Avatar
            name={name}
            {...(src ? { src } : {})}
            data-image-background={imageBackground ? true : undefined}
            style={imageStyle}
          />
          <div className="chayns-profile-image-picker__action">
            {src && !busy ? (
              <ContextMenu
                {...buttonProps}
                ref={triggerRef}
                disabled={disabled}
                onClick={onClick}
                aria-label={labels.actions}
                items={[
                  { id: 'change', text: labels.change, icon: 'fa-pen', onClick: chooseFile },
                  {
                    id: 'remove',
                    text: labels.remove,
                    icon: 'fa-trash',
                    destructive: true,
                    onClick: () => void run(onDelete),
                  },
                ]}
              />
            ) : (
              <IconButton
                {...buttonProps}
                ref={triggerRef}
                disabled={disabled}
                loading={busy}
                variant="ghost"
                icon="fa-plus"
                aria-label={busy ? labels.busy : labels.add}
                onClick={(event) => {
                  onClick?.(event);
                  if (!event.defaultPrevented) chooseFile();
                }}
              />
            )}
          </div>
          <input
            ref={input}
            hidden
            type="file"
            accept="image/*"
            disabled={busy || disabled}
            onChange={(event) => {
              const file = event.currentTarget.files?.[0];
              event.currentTarget.value = '';
              if (file) void run(() => onUpload(file));
            }}
          />
        </div>
        <span className="chayns-profile-image-picker__status" role="status">
          {busy && labels.busy}
        </span>
        {state === 'error' && <div role="alert">{labels.error}</div>}
      </div>
    );
  },
);

ProfileImagePicker.displayName = 'ProfileImagePicker';

export default ProfileImagePicker;

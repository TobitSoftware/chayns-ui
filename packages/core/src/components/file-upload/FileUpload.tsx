import { forwardRef, useId, useImperativeHandle, useRef, useState } from 'react';
import type { DragEvent } from 'react';

import Button from '../button/Button.js';
import Icon from '../icon/Icon.js';
import type { ButtonIcon as ButtonIconName } from '../button/Button.types.js';
import type { FileUploadProps, FileUploadState } from './FileUpload.types.js';

const uploadIcons: Record<FileUploadState, ButtonIconName> = {
  queued: 'fa-file',
  uploading: 'fa-file-arrow-up',
  uploaded: 'fa-circle-check',
  error: 'fa-circle-exclamation',
  interrupted: 'fa-cloud-slash',
};

const FileUpload = forwardRef<HTMLInputElement, FileUploadProps>(function FileUpload(
  {
    heading,
    chooseLabel,
    separator,
    requirements,
    disabled,
    multiple,
    files,
    onFiles,
    statusMessage,
    ...inputProps
  },
  ref,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  const dragDepth = useRef(0);
  const [isDragging, setDragging] = useState(false);
  const requirementsId = useId();
  useImperativeHandle(ref, () => inputRef.current!, []);

  function propose(proposed: FileList | null) {
    if (disabled || !proposed?.length) return;
    onFiles(multiple ? Array.from(proposed) : Array.from(proposed).slice(0, 1));
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    if (!event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    dragDepth.current = 0;
    setDragging(false);
    propose(event.dataTransfer.files);
  }

  return (
    <div className="chayns-file-upload">
      <div
        className="chayns-file-upload__zone"
        data-dragging={isDragging && !disabled ? '' : undefined}
        onDragEnter={(event) => {
          if (!event.dataTransfer.types.includes('Files')) return;
          dragDepth.current += 1;
          setDragging(true);
        }}
        onDragLeave={() => {
          dragDepth.current = Math.max(0, dragDepth.current - 1);
          if (!dragDepth.current) setDragging(false);
        }}
        onDragOver={(event) => {
          if (!event.dataTransfer.types.includes('Files')) return;
          event.preventDefault();
          event.dataTransfer.dropEffect = disabled ? 'none' : 'copy';
        }}
        onDrop={handleDrop}
      >
        <span className="chayns-file-upload__illustration">
          <Icon icon="fa-cloud-arrow-up" interactive={false} />
        </span>
        <div className="chayns-file-upload__heading">{heading}</div>
        {separator ? <div className="chayns-file-upload__separator">{separator}</div> : null}
        <input
          {...inputProps}
          type="file"
          hidden
          disabled={disabled}
          multiple={multiple}
          ref={inputRef}
          onChange={(event) => {
            const input = event.currentTarget;
            propose(input.files);
            input.value = '';
          }}
        />
        <Button
          aria-describedby={requirementsId}
          disabled={disabled}
          variant="outline"
          icon="fa-folder-open"
          className="chayns-file-upload__choose"
          onClick={() => inputRef.current?.click()}
        >
          {chooseLabel}
        </Button>
        <div className="chayns-file-upload__requirements" id={requirementsId}>
          {requirements}
        </div>
      </div>
      {files?.length ? (
        <ul className="chayns-file-upload__files">
          {files.map(({ id, name, description, state, icon, action }) => (
            <li className="chayns-file-upload__file" data-state={state} key={id}>
              <Icon icon={icon ?? uploadIcons[state]} interactive={false} />
              <div className="chayns-file-upload__file-text">
                <div>{name}</div>
                <div className="chayns-file-upload__description">{description}</div>
              </div>
              {action}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="chayns-file-upload__live" role="status">
        {statusMessage}
      </div>
    </div>
  );
});
FileUpload.displayName = 'FileUpload';

export default FileUpload;

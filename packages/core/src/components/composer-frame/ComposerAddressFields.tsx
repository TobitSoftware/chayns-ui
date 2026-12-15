import { forwardRef, useEffect, useState } from 'react';
import type { ComponentPropsWithRef, ReactElement, Ref } from 'react';

import SearchBox from '../search-box/SearchBox.js';
import type { SearchBoxProps } from '../search-box/SearchBox.types.js';

export interface ComposerAddressRow<T> {
  label: string;
  inputPlaceholder: string;
  search: Omit<
    SearchBoxProps<T>,
    'placeholder' | 'inputPlaceholder' | 'aria-label' | 'aria-labelledby' | 'ref'
  >;
}

export interface ComposerAddressFieldsProps<T> extends Omit<
  ComponentPropsWithRef<'div'>,
  'children'
> {
  to: ComposerAddressRow<T>;
  cc: ComposerAddressRow<T> & { visible: boolean; toggle: () => void };
  bcc: ComposerAddressRow<T> & { visible: boolean; toggle: () => void };
  subject?: {
    label: string;
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
  };
}

function ComposerAddressFieldsInner<T>(
  { to, cc, bcc, subject, className, ...props }: ComposerAddressFieldsProps<T>,
  ref: Ref<HTMLDivElement>,
) {
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  useEffect(() => {
    const pointer = () => setKeyboardFocus(false);
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === 'Tab') setKeyboardFocus(true);
    };
    document.addEventListener('pointerdown', pointer, true);
    document.addEventListener('keydown', keyboard, true);
    return () => {
      document.removeEventListener('pointerdown', pointer, true);
      document.removeEventListener('keydown', keyboard, true);
    };
  }, []);
  const row = (address: ComposerAddressRow<T>) => (
    <SearchBox
      {...address.search}
      aria-label={address.label}
      placeholder={address.label}
      inputPlaceholder={address.inputPlaceholder}
    />
  );
  return (
    <div
      {...props}
      className={['chayns-composer-address-fields', className].filter(Boolean).join(' ')}
      data-keyboard-focus={keyboardFocus || undefined}
      ref={ref}
    >
      <div className="chayns-composer-address-fields__row">
        {row(to)}
        <button
          type="button"
          className="chayns-composer-address-fields__toggle"
          aria-pressed={cc.visible}
          onClick={cc.toggle}
        >
          {cc.label}
        </button>
        <button
          type="button"
          className="chayns-composer-address-fields__toggle"
          aria-pressed={bcc.visible}
          onClick={bcc.toggle}
        >
          {bcc.label}
        </button>
      </div>
      {cc.visible ? <div className="chayns-composer-address-fields__row">{row(cc)}</div> : null}
      {bcc.visible ? <div className="chayns-composer-address-fields__row">{row(bcc)}</div> : null}
      {subject ? (
        <label className="chayns-composer-address-fields__row">
          <span className="chayns-composer-address-fields__label">{subject.label}</span>
          <input
            className="chayns-composer-address-fields__input"
            value={subject.value}
            placeholder={subject.placeholder}
            onChange={(event) => subject.onChange(event.currentTarget.value)}
          />
        </label>
      ) : null}
    </div>
  );
}
ComposerAddressFieldsInner.displayName = 'ComposerAddressFieldsInner';

const ComposerAddressFields = forwardRef(ComposerAddressFieldsInner) as {
  <T>(props: ComposerAddressFieldsProps<T> & { ref?: Ref<HTMLDivElement> }): ReactElement;
  displayName: string;
};
ComposerAddressFields.displayName = 'ComposerAddressFields';
export default ComposerAddressFields;

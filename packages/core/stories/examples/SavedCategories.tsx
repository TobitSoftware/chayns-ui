import { useId, useRef, useState } from 'react';
import ComboBox from '../../src/components/combo-box/ComboBox.js';
import type { ComboBoxMultipleProps } from '../../src/components/combo-box/ComboBox.types.js';

type Selection = NonNullable<ComboBoxMultipleProps['value']>;

async function save(selection: Selection) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return [...selection];
}

export function SavedCategories() {
  const id = useId();
  const [value, setValue] = useState<Selection>([]);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const confirmed = useRef<Selection>([]);
  const queue = useRef(Promise.resolve());
  const revision = useRef(0);

  function change(next: Selection) {
    const current = ++revision.current;
    setValue(next);
    setBusy(true);
    setFailed(false);
    queue.current = queue.current.then(async () => {
      try {
        confirmed.current = await save(next);
      } catch {
        if (current === revision.current) setFailed(true);
      }
      if (current === revision.current) {
        setValue(confirmed.current);
        setBusy(false);
      }
    });
  }

  return (
    <>
      <label htmlFor={id} id={id + '-label'}>
        Kategorien
      </label>
      <ComboBox
        id={id}
        multiple
        aria-labelledby={id + '-label'}
        aria-describedby={value.length ? undefined : id + '-value'}
        aria-busy={busy}
        value={value}
        onValueChange={change}
      >
        {['Design', 'Technik', 'Support', 'Produkt'].map((name) => (
          <ComboBox.Option key={name} value={name}>
            {name}
          </ComboBox.Option>
        ))}
      </ComboBox>
      <span id={id + '-value'}>
        {value.length ? value.map((option) => option.props.value).join(', ') : 'Keine Auswahl'}
      </span>
      {failed && (
        <p role="alert">
          Speichern fehlgeschlagen. Die letzte bestätigte Auswahl wurde wiederhergestellt.
        </p>
      )}
    </>
  );
}

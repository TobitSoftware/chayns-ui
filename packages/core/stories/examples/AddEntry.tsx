import { useState } from 'react';
import Accordion from '../../src/components/accordion/Accordion.js';
import AccordionGroup from '../../src/components/accordion-group/AccordionGroup.js';
import Button from '../../src/components/button/Button.js';
import TextField from '../../src/components/text-field/TextField.js';

export function AddEntry({ compound }: { compound: boolean }) {
  const [entries, setEntries] = useState(['Berlin']);
  const panel = (
    <Accordion.Content>
      <form
        className="chayns-storybook-add-form"
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const field = new FormData(form).get('name');
          const name = typeof field === 'string' && field.trim();
          if (!name) return;
          setEntries((previous) => [...previous, name]);
          form.reset();
        }}
      >
        <TextField name="name" placeholder="Standort" required />
        <Button type="submit" variant="primary">
          Hinzufügen
        </Button>
      </form>
    </Accordion.Content>
  );
  return (
    <AccordionGroup>
      {entries.map((name, index) => (
        <Accordion key={index} title={name}>
          <Accordion.Content>{name}</Accordion.Content>
        </Accordion>
      ))}
      {compound ? (
        <Accordion>
          <Accordion.Head add>
            <Accordion.Head.Content title="Hinzufügen" />
          </Accordion.Head>
          {panel}
        </Accordion>
      ) : (
        <Accordion add title="Hinzufügen">
          {panel}
        </Accordion>
      )}
    </AccordionGroup>
  );
}

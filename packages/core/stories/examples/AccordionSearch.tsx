import { useState } from 'react';

import Accordion from '../../src/components/accordion/Accordion.js';

const names = ['Peter Schmidt', 'Eva Fischer', 'Elena Bauer'];

export default function AccordionSearch() {
  const [query, setQuery] = useState('');
  const matchingNames = names.filter((name) =>
    name.toLocaleLowerCase('de-DE').includes(query.toLocaleLowerCase('de-DE')),
  );

  return (
    <Accordion>
      <Accordion.Head
        search={{
          'aria-label': 'Teammitglieder durchsuchen',
          placeholder: 'Durchsuchen …',
          value: query,
          onChange: (event) => setQuery(event.currentTarget.value),
        }}
      >
        <Accordion.Head.Content title="Teammitglieder" />
      </Accordion.Head>
      <Accordion.Content>
        {matchingNames.length ? (
          <ul className="chayns-storybook-accordion-results">
            {matchingNames.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        ) : (
          <div>Keine passenden Teammitglieder gefunden.</div>
        )}
      </Accordion.Content>
    </Accordion>
  );
}

AccordionSearch.displayName = 'AccordionSearch';

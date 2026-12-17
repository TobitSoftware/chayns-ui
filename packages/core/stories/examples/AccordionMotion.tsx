import { useState } from 'react';

import Accordion from '../../src/components/accordion/Accordion.js';
import AccordionGroup from '../../src/components/accordion-group/AccordionGroup.js';
import ComboBox from '../../src/components/combo-box/ComboBox.js';
import TextField from '../../src/components/text-field/TextField.js';

export function AccordionMotionExample() {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setLoaded((value) => !value)}>
        {loaded ? 'Kurze Ladeansicht' : 'Lange Liste einsetzen'}
      </button>
      <div style={{ maxBlockSize: '32rem', overflow: 'auto' }} data-testid="disclosure-scroll">
        <AccordionGroup>
          <Accordion title="Ergebnisse">
            <Accordion.Content>
              {loaded ? (
                <ul>
                  {Array.from({ length: 96 }, (_, index) => (
                    <li key={index} style={{ minBlockSize: 'var(--k36)' }}>
                      Ergebnis {index + 1}
                    </li>
                  ))}
                </ul>
              ) : (
                <p role="status">Ergebnisse werden geladen</p>
              )}
            </Accordion.Content>
          </Accordion>
          <Accordion title="Weitere Einstellungen">
            <Accordion.Content>Optionen für diese Gruppe</Accordion.Content>
          </Accordion>
        </AccordionGroup>
        <AccordionGroup>
          <Accordion title="Unabhängige Gruppe" id="independent">
            <Accordion.Content>Getrennte Auswahl</Accordion.Content>
          </Accordion>
        </AccordionGroup>
      </div>
    </>
  );
}
AccordionMotionExample.displayName = 'AccordionMotionExample';

export function AccordionInsetExample() {
  return (
    <div style={{ maxInlineSize: 'min(100%, 22rem)' }}>
      <Accordion leading={<span aria-hidden="true">A</span>} defaultOpen title="Konto">
        <Accordion.Content>
          <ComboBox aria-label="Kategorie" placeholder="Kategorie" defaultValue="design">
            <ComboBox.Option value="design">Design</ComboBox.Option>
          </ComboBox>
          <TextField placeholder="Anzeigename" defaultValue="Ada" />
          <ul>
            <li>Eintrag zwischen Feldern und Untergruppe</li>
          </ul>
          <AccordionGroup defaultOpenId="inset">
            <Accordion
              id="inset"
              leading={<span aria-hidden="true">B</span>}
              title="Eingerückte Gruppe"
            >
              <Accordion.Content>
                <p>Inhalt der zweiten Ebene</p>
                <AccordionGroup defaultOpenId="level-three">
                  <Accordion id="level-three" title="Dritte Ebene">
                    <Accordion.Content>Unabhängiger Abschnitt</Accordion.Content>
                  </Accordion>
                </AccordionGroup>
              </Accordion.Content>
            </Accordion>
            <Accordion title="Alternative">
              <Accordion.Content>Weitere Auswahl</Accordion.Content>
            </Accordion>
          </AccordionGroup>
          <p>Inhalt nach der Untergruppe</p>
        </Accordion.Content>
        <AccordionGroup>
          <Accordion title="Bündige Gruppe">
            <Accordion.Content>Bündiger Standard</Accordion.Content>
          </Accordion>
        </AccordionGroup>
      </Accordion>
    </div>
  );
}
AccordionInsetExample.displayName = 'AccordionInsetExample';

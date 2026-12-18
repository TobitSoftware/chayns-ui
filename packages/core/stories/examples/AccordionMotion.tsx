import { useState } from 'react';

import Accordion from '../../src/components/accordion/Accordion.js';
import AccordionGroup from '../../src/components/accordion-group/AccordionGroup.js';
import Button from '../../src/components/button/Button.js';
import ComboBox from '../../src/components/combo-box/ComboBox.js';
import Icon from '../../src/components/icon/Icon.js';
import TextField from '../../src/components/text-field/TextField.js';

export function AccordionMotionExample() {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <Button variant="primary" type="button" onClick={() => setLoaded((value) => !value)}>
        {loaded ? 'Kurze Ladeansicht' : 'Lange Liste einsetzen'}
      </Button>
      <div style={{ maxBlockSize: '32rem', overflow: 'auto' }} data-testid="disclosure-scroll">
        <h2 className="chayns-storybook-accordion-title">Suche</h2>
        <AccordionGroup>
          <Accordion title="Ergebnisse">
            <Accordion.Content>
              {loaded ? (
                <ul className="chayns-storybook-accordion-results">
                  {Array.from({ length: 96 }, (_, index) => (
                    <li key={index}>Ergebnis {index + 1}</li>
                  ))}
                </ul>
              ) : (
                <div role="status">Ergebnisse werden geladen</div>
              )}
            </Accordion.Content>
          </Accordion>
          <Accordion title="Weitere Einstellungen">
            <Accordion.Content>Optionen für diese Gruppe</Accordion.Content>
          </Accordion>
        </AccordionGroup>
        <h2 className="chayns-storybook-accordion-title">Konto</h2>
        <AccordionGroup>
          <Accordion title="Profil" id="independent">
            <Accordion.Content>Hier kannst du deinen Anzeigenamen ändern.</Accordion.Content>
          </Accordion>
          <Accordion title="Sicherheit">
            <Accordion.Content>Deine angemeldeten Geräte</Accordion.Content>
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
      <Accordion leading={<Icon icon="fa-user" />} defaultOpen title="Konto">
        <Accordion.Content>
          <ComboBox aria-label="Kategorie" placeholder="Kategorie" defaultValue="design">
            <ComboBox.Option value="design">Design</ComboBox.Option>
          </ComboBox>
          <TextField placeholder="Anzeigename" defaultValue="Ada" />
          <ul className="chayns-storybook-accordion-results">
            <li>Mitglied im Team Design</li>
          </ul>
          <div className="chayns-storybook-accordion-sublist">
            <AccordionGroup defaultOpenId="inset">
              <Accordion id="inset" leading={<Icon icon="fa-bell" />} title="Mitteilungen">
                <Accordion.Content>
                  <div>Versand auswählen</div>
                  <div className="chayns-storybook-accordion-sublist">
                    <AccordionGroup defaultOpenId="level-three">
                      <Accordion id="level-three" title="E-Mail">
                        <Accordion.Content>Täglich</Accordion.Content>
                      </Accordion>
                    </AccordionGroup>
                  </div>
                </Accordion.Content>
              </Accordion>
              <Accordion title="Sprache">
                <Accordion.Content>Deutsch</Accordion.Content>
              </Accordion>
            </AccordionGroup>
          </div>
          <div className="chayns-storybook-accordion-sublist">
            Die Auswahl gilt für alle Geräte.
          </div>
        </Accordion.Content>
        {/* Keep coverage of frames outside Accordion.Content. */}
        <div className="chayns-storybook-accordion-direct">
          <AccordionGroup>
            <Accordion title="Datenschutz">
              <Accordion.Content>Sichtbarkeit des Profils</Accordion.Content>
            </Accordion>
          </AccordionGroup>
          <div>
            <Accordion title="Hilfe">
              <Accordion.Content>Antworten auf häufige Fragen</Accordion.Content>
            </Accordion>
          </div>
        </div>
      </Accordion>
    </div>
  );
}
AccordionInsetExample.displayName = 'AccordionInsetExample';

import { useState } from 'react';

import Accordion from '../../src/components/accordion/Accordion.js';
import AccordionGroup from '../../src/components/accordion-group/AccordionGroup.js';
import Button from '../../src/components/button/Button.js';

export function AccordionMotionFrames() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Button variant="primary" id="motion-load" type="button" onClick={() => setLoaded(true)}>
        Load results
      </Button>
      <div id="motion-scroll" style={{ maxBlockSize: '360px', overflow: 'auto' }}>
        <h2 className="chayns-storybook-accordion-title">Search</h2>
        <AccordionGroup>
          <Accordion id="motion-first" title="Results">
            <Accordion.Content>
              {loaded ? (
                <ul className="chayns-storybook-accordion-results">
                  {Array.from({ length: 64 }, (_, index) => (
                    <li key={index}>Result {index + 1}</li>
                  ))}
                </ul>
              ) : (
                <div role="status">Loading results</div>
              )}
              <div className="chayns-storybook-accordion-sublist">
                <Accordion id="motion-nested" title="Details">
                  <Accordion.Content>
                    <ul className="chayns-storybook-accordion-results">
                      {Array.from({ length: 12 }, (_, index) => (
                        <li key={index}>Detail {index + 1}</li>
                      ))}
                    </ul>
                  </Accordion.Content>
                </Accordion>
              </div>
            </Accordion.Content>
          </Accordion>
          <Accordion id="motion-second" title="Settings">
            <Accordion.Content>Group settings</Accordion.Content>
          </Accordion>
        </AccordionGroup>
        <h2 className="chayns-storybook-accordion-title">Account</h2>
        <AccordionGroup defaultOpenId="motion-independent">
          <Accordion id="motion-independent" title="Independent group">
            <Accordion.Content>Separate selection</Accordion.Content>
          </Accordion>
        </AccordionGroup>
      </div>
    </>
  );
}

AccordionMotionFrames.displayName = 'AccordionMotionFrames';

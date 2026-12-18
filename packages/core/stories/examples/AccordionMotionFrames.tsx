import { useState } from 'react';

import Accordion from '../../src/components/accordion/Accordion.js';
import AccordionGroup from '../../src/components/accordion-group/AccordionGroup.js';

export function AccordionMotionFrames() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <button id="motion-load" type="button" onClick={() => setLoaded(true)}>
        Load results
      </button>
      <div id="motion-scroll" style={{ maxBlockSize: '360px', overflow: 'auto' }}>
        <AccordionGroup>
          <Accordion id="motion-first" title="Results">
            <Accordion.Content>
              {loaded ? (
                <ul>
                  {Array.from({ length: 64 }, (_, index) => (
                    <li key={index} style={{ minBlockSize: 'var(--k36)' }}>
                      Result {index + 1}
                    </li>
                  ))}
                </ul>
              ) : (
                <p role="status">Loading results</p>
              )}
              <Accordion id="motion-nested" title="Details">
                <Accordion.Content>
                  <ul>
                    {Array.from({ length: 12 }, (_, index) => (
                      <li key={index}>Detail {index + 1}</li>
                    ))}
                  </ul>
                </Accordion.Content>
              </Accordion>
            </Accordion.Content>
          </Accordion>
          <Accordion id="motion-second" title="Settings">
            <Accordion.Content>Group settings</Accordion.Content>
          </Accordion>
        </AccordionGroup>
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

import SideKickExample from './SideKickExample.js';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, FileUpload, IconButton } from '@chayns-ui/core';
import '@chayns-ui/tokens/baseline.css';
import '@chayns-ui/tokens/patch.css';
import '@chayns-ui/core/styles.css';

const root = document.querySelector('#root');
if (!root) throw new Error('Missing consumer root');

createRoot(root).render(
  <StrictMode>
    <SideKickExample />
    <Button icon="fa-plus" variant="primary">
      Packed consumer
    </Button>
    <IconButton aria-label="Consumer icon action" icon="fa-star" variant="ghost" />
    <FileUpload
      heading="Drop a file here"
      chooseLabel="Choose file"
      requirements="PDF"
      accept=".pdf"
      onFiles={() => undefined}
    />
  </StrictMode>,
);

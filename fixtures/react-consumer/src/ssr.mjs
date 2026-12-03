import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { SideKickInput, TaskBoard } from '@chayns-ui/business';
import { Button, IconButton, RichTextEditor } from '@chayns-ui/core';

console.log(
  renderToString(
    createElement(
      'main',
      null,
      createElement(RichTextEditor, {
        'aria-label': 'Packed rich text',
        value: { version: 1, content: [] },
        onValueChange() {},
      }),
      createElement(SideKickInput, {
        'aria-label': 'Packed Sidekick',
        layout: 'twoLine',
        labels: { send: 'Send' },
        value: { version: 1, content: [] },
        onValueChange() {},
        onSend() {},
      }),
      createElement(TaskBoard, {
        adapter: { tasks: [] },
        labels: {
          title: 'Packed task board',
          empty: 'No tasks',
          proposals: 'Proposals',
          followUps: 'Deadlines',
          accept: 'Accept',
          reject: 'Reject',
        },
      }),
      createElement(Button, { variant: 'primary' }, 'Packed consumer'),
      createElement(IconButton, {
        'aria-label': 'Consumer icon action',
        icon: 'fa-star',
        variant: 'ghost',
      }),
    ),
  ),
);

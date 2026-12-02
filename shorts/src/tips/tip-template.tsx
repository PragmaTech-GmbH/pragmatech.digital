import React from 'react';
import { createTip } from './createTip';
import { Checklist } from './graphics/Checklist';
import { Conflict } from './graphics/Conflict';
import { Lanes } from './graphics/Lanes';

// Copy this file to tip-NN.tsx and copy decks/tip-template.md to decks/tip-NN.md
export const tipTemplate = createTip({
  id: 'tip-template',
  day: 24,
  contentScenes: [
    // "pauses" are for the presenter mode: the animation stops at these seconds and
    // each arrow key press shows the next step. The MP4 ignores them.
    {
      seconds: 7,
      pauses: [1.5],
      graphic: <Conflict clients={['client A', 'client B', 'client C']} resource="shared thing" verdict="What goes wrong" />,
    },
    {
      seconds: 11,
      pauses: [1.8, 3.5],
      graphic: (
        <Lanes
          lanes={[
            { title: 'lane one', subtitle: 'label', chips: ['chip', 'chip 2', 'chip 3'] },
            { title: 'lane two', subtitle: 'label', chips: ['chip', 'chip 2', 'chip 3'] },
            { title: 'lane three', subtitle: 'label', chips: ['chip', 'chip 2', 'chip 3'] },
          ]}
        />
      ),
    },
    {
      seconds: 16,
      // One item for each press
      pauses: [1.35, 2.35, 3.35],
      graphic: <Checklist items={['Benefit one', 'Benefit two', 'Benefit three', 'Benefit four']} />,
    },
  ],
});

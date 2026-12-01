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
    {
      seconds: 7,
      graphic: <Conflict clients={['client A', 'client B', 'client C']} resource="shared thing" verdict="What goes wrong" />,
    },
    {
      seconds: 11,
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
    { seconds: 16, graphic: <Checklist items={['Benefit one', 'Benefit two', 'Benefit three', 'Benefit four']} /> },
  ],
});

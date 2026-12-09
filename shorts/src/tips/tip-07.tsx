import React from 'react';
import { createTip } from './createTip';
import { AgentTest, BuildLog, FirstTest, TaxTakeaway, TrapIntro } from './graphics/ContextTax';

// Trap card from the talks repo (shared/assets/trap-card-2.png), copied to public/episode-7/
// Numbers: example values for a mid-size Spring Boot app, see contextTaxExample
// Voice-over: about 68 s (door 11, intro 7, your test 8, agent test 10, log 9, takeaway 8, raffle 15)
export const tip07 = createTip({
  id: 'tip-07',
  day: 7,
  outroSeconds: 15,
  contentScenes: [
    { seconds: 7, graphic: <TrapIntro /> },
    { seconds: 8, graphic: <FirstTest /> },
    {
      // Step 1: the code with the note. Step 2: cache miss and context #2.
      seconds: 10,
      pauses: [2.1],
      graphic: <AgentTest />,
    },
    { seconds: 9, graphic: <BuildLog /> },
    { seconds: 8, graphic: <TaxTakeaway /> },
  ],
});

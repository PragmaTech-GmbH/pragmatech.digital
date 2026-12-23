import React from 'react';
import { createTip } from './createTip';
import { AgentClicks, BrowserIntro, ClickPrompt, ManualTester, PlaywrightTakeaway, WhatItReads } from './graphics/PlaywrightClick';

// Conceptual slides: no measured run yet (needs the bug on a PetClinic branch, see the open questions).
// Tool names: README of @playwright/mcp (0.0.88). The slides show no snapshot, console or request output.
// Voice-over: about 85 s (door 11, intro 5, manual tester 12, agent clicks 10, what it reads 15, prompt 12, takeaway 10, raffle 16)
// No webinar slide in this episode.
export const tip19 = createTip({
  id: 'tip-19',
  day: 19,
  outroSeconds: 16,
  contentScenes: [
    { seconds: 5, graphic: <BrowserIntro /> },
    { seconds: 12, graphic: <ManualTester /> },
    { seconds: 10, graphic: <AgentClicks /> },
    { seconds: 15, graphic: <WhatItReads /> },
    { seconds: 12, graphic: <ClickPrompt /> },
    { seconds: 10, graphic: <PlaywrightTakeaway /> },
  ],
});

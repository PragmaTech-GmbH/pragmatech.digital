import React from 'react';
import { createTip } from './createTip';
import { AgentRename, ChangelogComment, DiffPlusContracts, RedCheck, SilentChange, SpecDiff } from './graphics/OpenApiDiff';

// Demo with the real specs and oasdiff results: demos/tip-16/ (see README.md)
// Voice-over: about 82 s (door 11, rename 4, silent change 11, spec diff 13, changelog 8, red check 6, takeaway 13, raffle 16)
export const tip16 = createTip({
  id: 'tip-16',
  day: 16,
  outroSeconds: 16,
  contentScenes: [
    { seconds: 4, graphic: <AgentRename /> },
    { seconds: 11, graphic: <SilentChange /> },
    { seconds: 13, graphic: <SpecDiff /> },
    { seconds: 8, graphic: <ChangelogComment /> },
    { seconds: 6, graphic: <RedCheck /> },
    { seconds: 13, graphic: <DiffPlusContracts /> },
  ],
});

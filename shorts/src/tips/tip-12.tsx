import React from 'react';
import { createTip } from './createTip';
import { AgentLoop, EasyWin, EverythingFails, FailsafeConfig, NotInProperties, SplitResult, SurefireConfig, TwoPlugins } from './graphics/ParallelTests';

// Test results: see ParallelTests.tsx, the full XML is in demos/tip-12/pom-snippet.xml
// Voice-over: about 82 s (door 11, loop 6, easy win 6, fails 8, plugins 10, surefire 8, failsafe 6, properties 6, takeaway 6, raffle 15)
export const tip12 = createTip({
  id: 'tip-12',
  day: 12,
  outroSeconds: 15,
  contentScenes: [
    { seconds: 6, graphic: <AgentLoop /> },
    { seconds: 6, graphic: <EasyWin /> },
    { seconds: 8, graphic: <EverythingFails /> },
    { seconds: 10, graphic: <TwoPlugins />, pauses: [4] },
    { seconds: 8, graphic: <SurefireConfig /> },
    { seconds: 6, graphic: <FailsafeConfig /> },
    { seconds: 6, graphic: <NotInProperties /> },
    { seconds: 6, graphic: <SplitResult /> },
  ],
});

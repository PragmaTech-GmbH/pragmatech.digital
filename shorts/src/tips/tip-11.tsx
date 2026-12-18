import React from 'react';
import { createTip } from './createTip';
import { Laptop, Mounts, Network, OpenStandard, Secrets, ThreeDecisions } from './graphics/DevContainer';

// Test results and allowlist: see DevContainer.tsx and demos/tip-11/
// Voice-over: about 83 s (door 11, laptop 9, container 10, mounts 7, secrets 7, network 10, open standard 15, raffle 14)
export const tip11 = createTip({
  id: 'tip-11',
  day: 11,
  outroSeconds: 14,
  contentScenes: [
    { seconds: 9, graphic: <Laptop />, pauses: [1.5] },
    { seconds: 10, graphic: <ThreeDecisions />, pauses: [1.5, 5] },
    { seconds: 7, graphic: <Mounts /> },
    { seconds: 7, graphic: <Secrets /> },
    { seconds: 10, graphic: <Network /> },
    { seconds: 15, graphic: <OpenStandard />, pauses: [4] },
  ],
});

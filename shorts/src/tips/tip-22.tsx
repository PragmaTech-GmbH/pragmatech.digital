import React from 'react';
import { createTip } from './createTip';
import { FailureVisible, NoiseTakeaway, NoiseWall, QuietMode, RtkGain, RtkRewrite } from './graphics/BuildNoise';

// Measured on a scratch copy of talks/the-need-for-speed, see graphics/BuildNoise.tsx
// Voice-over: about 90 s (door 11, noise 10, quiet 14, failure 9, rtk 13, gain 11, takeaway 6, raffle 16)
export const tip22 = createTip({
  id: 'tip-22',
  day: 22,
  outroSeconds: 16,
  contentScenes: [
    { seconds: 10, graphic: <NoiseWall /> },
    { seconds: 14, graphic: <QuietMode /> },
    { seconds: 9, graphic: <FailureVisible /> },
    { seconds: 13, graphic: <RtkRewrite /> },
    { seconds: 11, graphic: <RtkGain /> },
    { seconds: 6, graphic: <NoiseTakeaway /> },
  ],
});

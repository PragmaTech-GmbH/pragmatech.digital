import React from 'react';
import { createTip } from './createTip';
import { Conventions, Environments, FastFeedback, Multiplier, ReviewGates, TrustedTests } from './graphics/Investments';

// Voice-over: about 70 s (door 11, multiplier 11, five investments 34, raffle 14)
export const tip13 = createTip({
  id: 'tip-13',
  day: 13,
  outroSeconds: 14,
  contentScenes: [
    { seconds: 11, graphic: <Multiplier />, pauses: [1, 4.8] },
    { seconds: 6, graphic: <FastFeedback /> },
    { seconds: 8, graphic: <TrustedTests /> },
    { seconds: 7, graphic: <Conventions /> },
    { seconds: 7, graphic: <Environments /> },
    { seconds: 6, graphic: <ReviewGates /> },
  ],
});

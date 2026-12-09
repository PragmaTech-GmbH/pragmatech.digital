import React from 'react';
import { createTip } from './createTip';
import { AddContextSeven, ContextSevenFix, KnowledgePiles, OldHabitsIntro, OutdatedTest } from './graphics/ContextSeven';

// No numbers on purpose: the problem is qualitative. Facts and sources: see ContextSeven.tsx
// Voice-over: about 66 s (door 11, intro 6, problem 9, symptom 8, fix 9, add it 9, raffle 15)
export const tip08 = createTip({
  id: 'tip-08',
  day: 8,
  outroSeconds: 15,
  contentScenes: [
    { seconds: 6, graphic: <OldHabitsIntro /> },
    { seconds: 9, graphic: <KnowledgePiles /> },
    { seconds: 8, graphic: <OutdatedTest /> },
    { seconds: 9, graphic: <ContextSevenFix /> },
    { seconds: 9, graphic: <AddContextSeven /> },
  ],
});

import React from 'react';
import { createTip } from './createTip';
import { BreakIt, GreenLieIntro, LooksDone, MutationIdea, PitResult, StillGreen, WeakAssertion } from './graphics/GreenLie';

// Demo with the real numbers: demos/tip-17/ (./mvnw test org.pitest:pitest-maven:mutationCoverage)
// Trap card from the talks repo (shared/assets/trap-card-5.png), copied to public/episode-17/
// Voice-over: about 100 s (door 11, intro 5, looks done 6, break it 6, still green 4, weak assertion 14, mutation idea 16, PIT 20, raffle 16)
// No webinar slide in this episode.
export const tip17 = createTip({
  id: 'tip-17',
  day: 17,
  outroSeconds: 16,
  contentScenes: [
    { seconds: 5, graphic: <GreenLieIntro /> },
    { seconds: 6, graphic: <LooksDone /> },
    { seconds: 6, graphic: <BreakIt /> },
    { seconds: 4, graphic: <StillGreen /> },
    { seconds: 14, graphic: <WeakAssertion /> },
    { seconds: 16, graphic: <MutationIdea /> },
    { seconds: 20, graphic: <PitResult /> },
  ],
});

import React from 'react';
import { createTip } from './createTip';
import { Costume, GreenOnH2, ParityIntro, ParityTakeaway, SilentSwap, TestcontainersFix } from './graphics/ParityTrap';

// Demo with the real results: demos/tip-21/ (Spring Boot 4.1.1, Java 25, postgres:17.2)
// Trap card from the talks repo (shared/assets/trap-card-3.png), copied to public/episode-21/
// Voice-over: about 86 s (door 11, intro 5, green on H2 9, silent swap 11, costume 11, fix 13, takeaway 10, raffle 16)
export const tip21 = createTip({
  id: 'tip-21',
  day: 21,
  outroSeconds: 16,
  contentScenes: [
    { seconds: 5, graphic: <ParityIntro /> },
    { seconds: 9, graphic: <GreenOnH2 /> },
    { seconds: 11, graphic: <SilentSwap /> },
    { seconds: 11, graphic: <Costume /> },
    { seconds: 13, graphic: <TestcontainersFix /> },
    { seconds: 10, graphic: <ParityTakeaway /> },
  ],
});

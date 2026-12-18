import React from 'react';
import { createTip } from './createTip';
import { PhantomIntro, PhantomTakeaway, SameThread, TestTransaction, ThreadProof, TwoThreads } from './graphics/PhantomCommit';
import { WebinarSeats } from './graphics/WebinarEpisode';

// Demo with the real thread names: demos/tip-15/ (./mvnw test, lines in log.txt)
// Trap card from the talks repo (shared/assets/trap-card-4.png), copied to public/episode-15/
// Voice-over: about 87 s (door 11, intro 5, test transaction 9, same thread 16, two threads 9, proof 7, takeaway 9, webinar 5, raffle 16)
// The webinar still is the "save your seat" still of episode 10.
export const tip15 = createTip({
  id: 'tip-15',
  day: 15,
  outroSeconds: 16,
  contentScenes: [
    { seconds: 5, graphic: <PhantomIntro /> },
    { seconds: 9, graphic: <TestTransaction /> },
    { seconds: 16, graphic: <SameThread /> },
    { seconds: 9, graphic: <TwoThreads /> },
    { seconds: 7, graphic: <ThreadProof /> },
    { seconds: 9, graphic: <PhantomTakeaway /> },
    { seconds: 5, graphic: <WebinarSeats /> },
  ],
});

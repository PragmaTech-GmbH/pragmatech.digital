import React from 'react';
import { createTip } from './createTip';
import { BumpyRoad, VerificationQueue, WebinarAgenda, WebinarDateCard, WebinarSeats } from './graphics/WebinarEpisode';

// Webinar announcement. Facts: see WebinarEpisode.tsx. No measured numbers.
// Voice-over: about 82 s (door 11, road 9, queue 10, date 8, agenda 15, seats 8, raffle 15)
export const tip10 = createTip({
  id: 'tip-10',
  day: 10,
  outroSeconds: 15,
  contentScenes: [
    { seconds: 9, graphic: <BumpyRoad /> },
    { seconds: 10, graphic: <VerificationQueue /> },
    { seconds: 8, graphic: <WebinarDateCard /> },
    { seconds: 15, graphic: <WebinarAgenda /> },
    { seconds: 8, graphic: <WebinarSeats /> },
  ],
});

import React from 'react';
import { createTip } from './createTip';
import { TddBeck, TddBockeler, TddMyTake, TddQuestion, TddWillison } from './graphics/TddViews';
import { WebinarSeats } from './graphics/WebinarEpisode';

// Voice-over: about 94 s (door 11, question 5, Beck 9, Willison 10, Böckeler 14, take 21, webinar 6, raffle 17)
// The webinar still is the "save your seat" still of episode 10.
export const tip14 = createTip({
  id: 'tip-14',
  day: 14,
  outroSeconds: 17,
  contentScenes: [
    { seconds: 5, graphic: <TddQuestion /> },
    { seconds: 9, graphic: <TddBeck /> },
    { seconds: 10, graphic: <TddWillison /> },
    { seconds: 14, graphic: <TddBockeler /> },
    { seconds: 21, graphic: <TddMyTake /> },
    { seconds: 7, graphic: <WebinarSeats /> },
  ],
});

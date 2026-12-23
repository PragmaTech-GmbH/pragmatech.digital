import React from 'react';
import { createTip } from './createTip';
import { ClosingLine, FieldFive, FieldFour, FieldOne, FieldThree, FieldTwo, FiveArmed, NorthStar } from './graphics/Recap';

// Recap of the five traps: ep. 4 (#1), 7 + 9 (#2), 21 (#3), 15 (#4), 17 (#5). No code, no terminal.
// Voice-over: about 87 s (door 11, intro 6, five scenes 7/8/8/9/9, north star 8, closing 5, raffle 16)
export const tip23 = createTip({
  id: 'tip-23',
  day: 23,
  outroSeconds: 16,
  contentScenes: [
    { seconds: 6, graphic: <FiveArmed /> },
    { seconds: 7, graphic: <FieldOne /> },
    { seconds: 8, graphic: <FieldTwo /> },
    { seconds: 8, graphic: <FieldThree /> },
    { seconds: 9, graphic: <FieldFour /> },
    { seconds: 9, graphic: <FieldFive /> },
    { seconds: 8, graphic: <NorthStar /> },
    { seconds: 5, graphic: <ClosingLine /> },
  ],
});

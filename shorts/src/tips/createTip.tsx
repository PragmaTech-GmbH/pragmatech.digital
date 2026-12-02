import React from 'react';
import type { SceneDefinition, ShortDefinition } from '../Short';
import { AdventDoor } from './graphics/AdventDoor';
import { RaffleOutro } from './graphics/RaffleOutro';

export type TipContent = {
  id: string;
  // Day of December, also the tip number
  day: number;
  // One entry per content slide. "seconds" applies only to the rendered MP4.
  contentScenes: SceneDefinition[];
  // Length of the raffle slide in seconds, longer if the voice-over needs more time
  outroSeconds?: number;
};

// Fixed story of each tip: advent door -> content slides -> thank you and raffle.
// 11s door + 34s content + 7s raffle = 52s
export const createTip = ({ id, day, contentScenes, outroSeconds = 7 }: TipContent): ShortDefinition => ({
  id,
  scenes: [
    // Presenter mode: the closed door waits (second 2 is the last closed moment), the arrow key opens it
    { seconds: 11, graphic: <AdventDoor day={day} />, presenterStartSecond: 2, pauses: [2] },
    ...contentScenes,
    // Presenter mode: the course image, then the prize, then the call to comment
    // graphicTop is higher than usual: the text below the image is larger
    { seconds: outroSeconds, graphic: <RaffleOutro />, graphicTop: 530, pauses: [1.0, 1.65] },
  ],
});

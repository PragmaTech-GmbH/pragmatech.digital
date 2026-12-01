import React from 'react';
import type { SceneDefinition, ShortDefinition } from '../Short';
import { AdventDoor } from './graphics/AdventDoor';

export type TipContent = {
  id: string;
  // Day of December, also the tip number
  day: number;
  // One entry per content slide. "seconds" applies only to the rendered MP4.
  contentScenes: SceneDefinition[];
};

// Fixed story of each tip: advent door -> content slides. 11s door + 34s content = 45s
export const createTip = ({ id, day, contentScenes }: TipContent): ShortDefinition => ({
  id,
  scenes: [{ seconds: 11, graphic: <AdventDoor day={day} /> }, ...contentScenes],
});

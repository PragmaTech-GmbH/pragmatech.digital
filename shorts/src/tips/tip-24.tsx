import React from 'react';
import type { ShortDefinition } from '../Short';
import { AdventDoor } from './graphics/AdventDoor';
import { ClaimSteps, HowList, LiveRaffle, MoreChances } from './graphics/Raffle';

// Final episode: slides explain the raffle setup, then the draw happens live. No winner data on any slide.
export const tip24: ShortDefinition = {
  id: 'tip-24',
  scenes: [
    { seconds: 11, graphic: <AdventDoor day={24} />, presenterStartSecond: 2, pauses: [2] },
    { seconds: 8, graphic: <HowList /> },
    { seconds: 9, graphic: <MoreChances /> },
    { seconds: 9, graphic: <ClaimSteps /> },
    { seconds: 8, graphic: <LiveRaffle /> },
  ],
};

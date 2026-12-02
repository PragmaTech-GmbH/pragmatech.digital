import React from 'react';
import type { ShortDefinition } from '../Short';
import { AgentSetup } from './AgentSetup';
import { CallToAction } from './CallToAction';
import { LoopRace } from './LoopRace';

export const webinarTeaser: ShortDefinition = {
  id: 'webinar-teaser',
  scenes: [
    { seconds: 13, graphic: <LoopRace /> },
    { seconds: 19, graphic: <AgentSetup /> },
    { seconds: 13, graphic: <CallToAction />, graphicTop: 1030 },
  ],
};

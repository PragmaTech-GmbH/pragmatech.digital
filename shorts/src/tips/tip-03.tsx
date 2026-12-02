import React from 'react';
import { createTip } from './createTip';
import { GoalCard } from './graphics/GoalCard';
import { SiteClip } from './graphics/SiteClip';
import { colors } from '../theme';

// The three animations come from the landing page (static/videos/) and are copied to public/videos/
// Voice-over: about 59 s. The "You need both" paragraph of the script is cut.
export const tip03 = createTip({
  id: 'tip-03',
  day: 3,
  outroSeconds: 14,
  contentScenes: [
    {
      // 9 s clip plays once, the last frame stays
      seconds: 12,
      graphic: <SiteClip file="attention-bottleneck.mp4" clipSeconds={9} accent={colors.red} />,
    },
    {
      // Step 1: part 1. Step 2: part 2.
      seconds: 5,
      pauses: [1.0],
      graphic: <GoalCard />,
    },
    {
      // 5 s loop
      seconds: 8,
      graphic: <SiteClip file="safety-net.mp4" clipSeconds={5} loop accent={colors.green} />,
    },
    {
      // 4 s loop
      seconds: 9,
      graphic: <SiteClip file="feedback-engine.mp4" clipSeconds={4} loop accent={colors.cyan} />,
    },
  ],
});

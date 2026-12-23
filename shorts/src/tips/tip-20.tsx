import React from 'react';
import { createTip } from './createTip';
import { FollowUp2026, MorePullRequests, ParadoxIntro, ParadoxTakeaway, ReadinessBundle, ReviewTime } from './graphics/Paradox';

// Sunday stat, no code. Numbers checked on the Faros pages on 2026-12-20 (sources in graphics/Paradox.tsx).
// Voice-over: about 93 s (door 11, intro 6, more PRs 14, review 13, 2026 15, takeaway 12, bundle 6, raffle 16)
export const tip20 = createTip({
  id: 'tip-20',
  day: 20,
  outroSeconds: 16,
  contentScenes: [
    { seconds: 6, graphic: <ParadoxIntro /> },
    { seconds: 14, graphic: <MorePullRequests /> },
    { seconds: 13, graphic: <ReviewTime /> },
    { seconds: 15, graphic: <FollowUp2026 /> },
    { seconds: 12, graphic: <ParadoxTakeaway /> },
    { seconds: 6, graphic: <ReadinessBundle /> },
  ],
});

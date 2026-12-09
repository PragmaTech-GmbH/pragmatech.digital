import React from 'react';
import { createTip } from './createTip';
import { AddProfiler, AfterFix, BaseClass, ClientResults, ReportCards, ReportTimeline, TaxRecap } from './graphics/ContextProfiler';
import { colors } from '../theme';

// Numbers and screenshots: real runs of spring-test-profiler 0.5.1 on 2026-12-09, see ContextProfiler.tsx
// Voice-over: about 80 s (door 11, recap 8, add 9, report 8, timeline 7, base class 8, after 9, clients 8, raffle 15)
export const tip09 = createTip({
  id: 'tip-09',
  day: 9,
  outroSeconds: 15,
  contentScenes: [
    { seconds: 8, graphic: <TaxRecap /> },
    { seconds: 11, graphic: <AddProfiler /> },
    {
      seconds: 8,
      graphic: <ReportCards variant="before" caption="Contexts · hit ratio · cache misses" captionColor={colors.white} accent={colors.red} />,
    },
    { seconds: 7, graphic: <ReportTimeline /> },
    { seconds: 8, graphic: <BaseClass /> },
    { seconds: 9, graphic: <AfterFix /> },
    { seconds: 8, graphic: <ClientResults /> },
  ],
});

import React from 'react';
import { createTip } from './createTip';
import { CHART_SECOND, DotGrid, ShiftGraphic, SmallLine, StackedBar, StatNumber } from './graphics/SurveyGraphics';
import { colors } from '../theme';

// All numbers: PragmaTech-Spring-Boot-Testing-AI-Survey-2026.pdf (live Menti polls at 26 events, 614 voters)
// Voice-over: about 62 s (door 11, intro 7, stat 1 9, stat 2 7, stat 3 7, takeaway 8, raffle 15)
export const tip06 = createTip({
  id: 'tip-06',
  day: 6,
  outroSeconds: 15,
  contentScenes: [
    {
      seconds: 7,
      graphic: <StatNumber value={614} claim="developers · 26 talks, workshops and webinars" numberSize={230} />,
    },
    {
      // Step 1: the number. Step 2: who wrote the tests.
      seconds: 9,
      pauses: [CHART_SECOND - 0.3],
      graphic: (
        <>
          <StatNumber value={70} suffix="%" claim="say AI wrote their tests last week" />
          <StackedBar
            segments={[
              { pct: 51, label: 'review and adjust', color: colors.cyan },
              { pct: 20, label: 'barely check', color: colors.red },
              { pct: 26, label: 'still write by hand', color: colors.muted },
            ]}
          />
        </>
      ),
    },
    {
      seconds: 7,
      pauses: [CHART_SECOND - 0.3],
      graphic: (
        <>
          <StatNumber value={58} suffix="%" claim="wait more than 10 minutes for their CI run" color={colors.red} numberSize={180} />
          <DotGrid filled={58} color={colors.red} dot={22} />
          <SmallLine text="63% lose 1h or more per week to builds and flaky tests" />
        </>
      ),
    },
    {
      seconds: 7,
      pauses: [CHART_SECOND - 0.3],
      graphic: (
        <>
          <StatNumber value={22} suffix="%" claim="do not really trust their test suite" color={colors.red} numberSize={180} />
          <DotGrid filled={22} color={colors.red} dot={22} />
        </>
      ),
    },
    {
      seconds: 8,
      graphic: <ShiftGraphic />,
    },
  ],
});

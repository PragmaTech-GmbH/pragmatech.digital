import React from 'react';
import { createTip } from './createTip';
import { ImageCard } from './graphics/ImageCard';
import { CLOUD_REST_START, SliceCloud } from './graphics/SliceCloud';
import { colors } from '../theme';

// Images from the talks repo (shared/assets/), copied to public/episode-4/
// Voice-over: about 66 s (shot list: door 12, setup 11, hammer 5, slice 13, cloud 10, raffle 15)
export const tip04 = createTip({
  id: 'tip-04',
  day: 4,
  outroSeconds: 15,
  contentScenes: [
    {
      seconds: 11,
      graphic: <ImageCard src="episode-4/spring-boot-test-setup.png" accent={colors.red} />,
    },
    {
      seconds: 5,
      graphic: <ImageCard src="episode-4/trap-card-1.png" width={640} accent={colors.amber} />,
    },
    {
      seconds: 13,
      graphic: <ImageCard src="episode-4/spring-sliced-context.png" width={820} accent={colors.cyan} />,
    },
    {
      // Step 1: the 6 common slices. Step 2: all the others.
      seconds: 10,
      pauses: [CLOUD_REST_START - 0.4],
      graphic: <SliceCloud />,
    },
  ],
});

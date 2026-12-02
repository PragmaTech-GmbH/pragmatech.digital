import React from 'react';
import { CacheDemo } from './graphics/CacheDemo';
import { GoldenKeyChest, KEY_FALL_SECOND } from './graphics/GoldenKeyChest';
import { createTip } from './createTip';

// Values of the cache animation come from the talk "The Need for Speed" (ContextCacheSpeed)
// Voice-over: about 65 s (door 11, treasure 7.5, cache beats 7 + 7.5 + 7 + 10, raffle 15)
export const tip05 = createTip({
  id: 'tip-05',
  day: 5,
  outroSeconds: 15,
  contentScenes: [
    {
      seconds: 7.5,
      // Step 1: the chest and the golden key. Step 2: the key opens the chest.
      pauses: [KEY_FALL_SECOND - 0.3],
      graphic: <GoldenKeyChest />,
    },
    { seconds: 7, graphic: <CacheDemo beat={1} /> },
    { seconds: 7.5, graphic: <CacheDemo beat={2} /> },
    { seconds: 7, graphic: <CacheDemo beat={3} /> },
    { seconds: 10, graphic: <CacheDemo beat={4} /> },
  ],
});

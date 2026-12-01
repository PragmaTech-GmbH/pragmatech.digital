import type { ThumbnailProps } from './AdventThumbnail';

// A new thumbnail needs only the title and the graphic. The door number comes from the key.
const tips: Record<`tip-${string}`, Omit<ThumbnailProps, 'day'>> = {
  'tip-template': {
    headline: ['Headline line one', 'line two', 'highlight line'],
    terminal: [
      { label: 'first label', result: '● first result' },
      { label: 'second label', result: '● second result' },
      { label: 'third label', result: '● third result' },
    ],
  },
  'tip-01': {
    headline: ['Composable Docker', 'Environment Per', 'Claude Session'],
    terminal: [
      { label: 'worktree: feature', result: '● env 1  app:8001' },
      { label: 'worktree: bug fix', result: '● env 2  app:8002' },
      { label: 'worktree: experiment', result: '● env 3  app:8003' },
    ],
  },
};

// "tip-02" gets door 2, the template shows door 24
export const thumbnails: Record<string, ThumbnailProps> = Object.fromEntries(
  Object.entries(tips).map(([tipId, tip]) => [tipId, { ...tip, day: Number(tipId.replace('tip-', '')) || 24 }]),
);

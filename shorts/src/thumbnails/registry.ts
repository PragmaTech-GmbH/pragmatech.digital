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
  // The image is the hero poster of the course page: "7 SKILLS LOADED" and the resulting tests
  'tip-02': {
    headline: ['My Spring Boot', 'Testing', 'Skill Library'],
    image: 'agentic-overview.png',
  },
  // Same thumbnail with the social preview of the course page
  'tip-02-course': {
    headline: ['My Spring Boot', 'Testing', 'Skill Library'],
    image: 'course-preview.png',
  },
  // Posters of the landing page animations
  'tip-03': {
    headline: ['The Goal of', 'Our Testing', 'Setup'],
    image: 'safety-net-poster.png',
    // Same green as the net in the image
    imageLabel: 'Safety Net',
    imageLabelColor: '#3ee184',
  },
  // Open chest with the golden key. Render the picture with:
  // npx remotion still src/index.ts asset-golden-key-chest public/episode-5/chest-thumbnail.png
  'tip-05': {
    headline: ['Spring Test\'s', '#1', 'Hidden Gem'],
    image: 'episode-5/chest-thumbnail.png',
  },
  // Top three results of the survey
  'tip-06': {
    headline: ['614 Developers', 'on Spring Boot', 'Testing & AI'],
    terminal: [
      { label: 'AI wrote their tests last week', result: '● 70%' },
      { label: 'CI run over 10 minutes', result: '● 58%' },
      { label: 'no trust in the suite', result: '● 22%' },
    ],
  },
  'tip-04': {
    headline: ['Spring Boot Test', 'Mistake #1:', 'The Golden Hammer'],
    image: 'episode-4/hammer-thumbnail.png',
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

// The first number of the key is the door: "tip-02" and "tip-02-course" get door 2, the template shows door 24
export const thumbnails: Record<string, ThumbnailProps> = Object.fromEntries(
  Object.entries(tips).map(([tipId, tip]) => [
    tipId,
    { ...tip, day: tipId === 'tip-template' ? 24 : Number(tipId.match(/\d+/)![0]) },
  ]),
);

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
  // Example values for a mid-size app, same as the episode (contextTaxExample)
  'tip-07': {
    headline: ['Spring Boot Test', 'Mistake #2:', 'The Context Tax'],
    terminal: [
      { label: 'Started OrderServiceIT', result: '● context #1  8.4 s' },
      { label: 'Started OrderRefundIT', result: '● context #2  7.9 s' },
      { label: '2 test classes', result: '● 16.3 s on startup' },
    ],
  },
  // Values of the profiler reports of the demo project, measured on 2026-12-09 (see ContextProfiler.tsx)
  'tip-09': {
    headline: ['Find the Context', 'Tax With Spring', 'Test Profiler'],
    // Logo of the GitHub repo PragmaTech-GmbH/spring-test-profiler (docs/resources/spring-test-profiler-logo-three-raw.png)
    logoCard: {
      src: 'episode-9/profiler-logo.png',
      stats: [
        { from: '5', to: '1', label: 'contexts' },
        { from: '44.4%', to: '88.9%', label: 'cache hit ratio' },
      ],
    },
  },
  // Outdated annotation, the setup command and the fixed annotation
  'tip-08': {
    headline: ['Your Agent Still', 'Writes Spring', 'Boot 3 Tests'],
    terminal: [
      { label: '@MockBean PaymentClient', result: '✗ cannot find symbol', resultColor: '#fb2c36' },
      { label: 'npx ctx7 setup --claude', result: '● current docs' },
      { label: '@MockitoBean PaymentClient', result: '● compiles' },
    ],
  },
  // Social preview of the webinar landing page (static/images/webinar/agentic-testing-live-webinar-social.png)
  'tip-10': {
    headline: ['Verification Is', 'the New', 'Bottleneck'],
    image: 'episode-10/webinar-social.png',
  },
  // Variant with the terminal graphic, illustrative relation only, no measured values
  'tip-10-terminal': {
    headline: ['Verification Is', 'the New', 'Bottleneck'],
    terminal: [
      { label: 'Agent writes the code', result: '● in minutes' },
      { label: 'You verify the code', result: '✗ the bottleneck', resultColor: '#fb2c36' },
      { label: 'Free live webinar, 17 Dec', result: '● 50 seats, no recording' },
    ],
  },
  // Results of the test with demos/tip-11/, see DevContainer.tsx
  'tip-11': {
    headline: ['Your Agent in a', 'Dev Container:', 'You Decide'],
    terminal: [
      { label: 'ls ~/.ssh', result: '● No such file or directory' },
      { label: 'env | grep TOKEN', result: '● one repo token' },
      { label: 'curl https://example.com', result: '✗ blocked', resultColor: '#fb2c36' },
    ],
  },
  // Results of the test run, see ParallelTests.tsx
  'tip-12': {
    headline: ['Unit Tests in', 'Parallel, ITs', 'One by One'],
    terminal: [
      { label: 'surefire: unit tests', result: '● parallel' },
      { label: 'failsafe: integration tests', result: '● one by one' },
      { label: 'everything in parallel', result: '✗ BookServiceIT fails', resultColor: '#fb2c36' },
    ],
  },
  // Variant: agents in a dev container inside a cage
  'tip-11-cage': {
    headline: ['Your Agent in a', 'Dev Container'],
    image: 'episode-11/cage.svg',
  },
  // Variant: parallel and sequential bars, like the last content slide
  'tip-12-bars': {
    headline: ['Unit Tests in', 'Parallel, ITs', 'One by One'],
    image: 'episode-12/bars.svg',
  },
  // The five investments of the free guide
  'tip-13': {
    headline: ['Top 5 Before', 'You Scale', 'Agentic Coding'],
    image: 'episode-13/five.svg',
  },
  // Three experts, three answers
  'tip-14': {
    headline: ['Should Your', 'Agent Do', 'TDD?'],
    // The red, green, refactor cycle
    image: 'episode-14/cycle.svg',
  },
  // Real results of demos/tip-15/
  'tip-15': {
    headline: ['Spring Boot Test', 'Mistake #4:', 'Phantom Commit'],
    terminal: [
      { label: 'save in the test', result: '● rolled back' },
      { label: 'GET from the server', result: '✗ 404 NOT_FOUND', resultColor: '#fb2c36' },
      { label: 'rows after rollback', result: '● 1 phantom row', resultColor: '#edb200' },
    ],
  },
  // Variant: the ghost on the database and the @Test
  'tip-15-ghost': {
    headline: ['Spring Boot Test', 'Mistake #4:', 'Phantom Commit'],
    image: 'episode-15/ghost.svg',
  },
  // Real diff of the OpenAPI spec of demos/tip-16/ (BookResponse.isbn renamed to isbnNumber)
  'tip-16': {
    headline: ['See What Your', 'Agent Changed', 'in Your API'],
    image: 'episode-16/spec-diff.svg',
  },
  // Real results of demos/tip-17/ (JaCoCo and PIT)
  'tip-17': {
    headline: ['Spring Boot Test', 'Mistake #5:', 'The Green Lie'],
    terminal: [
      { label: 'line coverage', result: '✓ 100%', resultColor: '#00c758' },
      { label: 'tests after the break', result: '✓ still green', resultColor: '#00c758' },
      { label: 'PIT mutation score', result: '✗ 50%', resultColor: '#fb2c36' },
    ],
  },
  // Broken pipeline with the GitHub mark (illustrative, no measured run)
  'tip-18': {
    headline: ['Let Your Agent', 'Fix the Red', 'Pipeline'],
    image: 'episode-18/red-pipeline.svg',
  },
  // Three variants for episode 19 (illustrative, no measured run)
  'tip-19': {
    headline: ['Let Your Agent', 'Click Through', 'Your App'],
    image: 'episode-19/cursor-click.svg',
  },
  'tip-19-bug': {
    headline: ['Let Your Agent', 'Click Through', 'Your App'],
    image: 'episode-19/bug-found.svg',
  },
  'tip-19-tools': {
    headline: ['Let Your Agent', 'Click Through', 'Your App'],
    terminal: [
      { label: 'browser_navigate', result: '✓ localhost:8080', resultColor: '#00c758' },
      { label: 'browser_click', result: '✓ Save', resultColor: '#00c758' },
      { label: 'browser_network_requests', result: '✗ failed request', resultColor: '#fb2c36' },
    ],
  },
  // Faros AI numbers (checked 2026-12-20): +98% pull requests merged, +91% review time (2025 report)
  'tip-20': {
    headline: ['The AI', 'Productivity', 'Paradox'],
    image: 'episode-20/paradox.svg',
  },
  // Real results of demos/tip-21 (Spring Boot 4.1.1, H2 vs postgres:17.2, 2026-12-21)
  'tip-21': {
    headline: ['Spring Boot Test', 'Mistake #3:', 'The Parity Trap'],
    terminal: [
      { label: 'test on H2', result: '✓ green', resultColor: '#00c758' },
      { label: 'same test on PostgreSQL', result: '✗ red', resultColor: '#fb2c36' },
    ],
  },
  // Measured build output lines (2026-12-21, talks/the-need-for-speed)
  'tip-22': {
    headline: ['Stop Feeding Your', 'Agent', 'Build Noise'],
    terminal: [
      { label: 'default build log', result: '✗ 353 lines', resultColor: '#fb2c36' },
      { label: 'quiet + test logs to files', result: '✓ 1 line', resultColor: '#00c758' },
    ],
  },
  // Recap of the five traps (ep. 4, 7 + 9, 21, 15, 17)
  'tip-24': {
    headline: ['And the Winner', 'Is...', 'Live Raffle'],
    terminal: [
      { label: 'entries drawn at random', result: '● live' },
      { label: 'prize: Bundle Edition', result: '✓ 1 winner' },
    ],
  },
  'tip-23': {
    headline: ['All 5 Spring Boot', 'Testing Mistakes', 'On One Screen'],
    image: 'episode-23/recap.svg',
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

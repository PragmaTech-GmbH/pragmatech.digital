import React from 'react';
import { createTip } from './createTip';
import { RuleCard } from './graphics/RuleCard';
import { Terminal } from './graphics/Terminal';

// Source of the skill names and the rule: agentic-testing-for-spring-boot-course/spring-boot-testing-skills
export const tip02 = createTip({
  id: 'tip-02',
  day: 2,
  contentScenes: [
    {
      seconds: 8,
      // Step 1: the prompt. Step 2: what the agent decides on its own.
      pauses: [2.3],
      graphic: (
        <Terminal
          title="Claude Code"
          prompt=">"
          fontSize={34}
          lines={[
            { kind: 'command', text: 'write meaningful tests for OrderService', atSecond: 1 },
            { kind: 'error', text: '✗ its own mocking style', atSecond: 3 },
            { kind: 'error', text: '✗ its own naming', atSecond: 3.7 },
            { kind: 'error', text: "✗ its own idea of 'enough'", atSecond: 4.4 },
            { kind: 'comment', text: '# a different one every session', atSecond: 5.6 },
          ]}
        />
      ),
    },
    {
      seconds: 11,
      // Step 1: the first 3 skills. Step 2: 2 more. Step 3: the rest.
      pauses: [2.5, 3.5],
      graphic: (
        <Terminal
          title="your repo"
          fontSize={36}
          lines={[
            { kind: 'comment', text: '.claude/skills/spring-boot-testing/', atSecond: 0.6 },
            { kind: 'plain', text: '├── unit-testing', atSecond: 1.2 },
            { kind: 'plain', text: '├── slice-testing', atSecond: 1.7 },
            { kind: 'plain', text: '├── slice-web-testing', atSecond: 2.2 },
            { kind: 'plain', text: '├── integration-testing', atSecond: 2.7 },
            { kind: 'plain', text: '├── e2e-ui-testing', atSecond: 3.2 },
            { kind: 'plain', text: '├── testcontainers-setup', atSecond: 3.7 },
            { kind: 'plain', text: '└── test-setup-review', atSecond: 4.2 },
          ]}
        />
      ),
    },
    {
      seconds: 7,
      // Step 1: the skill and its references folder. Step 2: the 3 reference files.
      pauses: [1.8],
      graphic: (
        <Terminal
          title="unit-testing"
          fontSize={38}
          lines={[
            { kind: 'comment', text: 'unit-testing/', atSecond: 0.5 },
            { kind: 'plain', text: '├── SKILL.md', atSecond: 0.9 },
            { kind: 'plain', text: '└── references/', atSecond: 1.3 },
            { kind: 'plain', text: '    ├── examples.md', atSecond: 2.4 },
            { kind: 'plain', text: '    ├── project-setup.md', atSecond: 2.8 },
            { kind: 'plain', text: '    └── testing-standards.md', atSecond: 3.2 },
          ]}
        />
      ),
    },
    {
      seconds: 8,
      // Step 1: the rule. Step 2: the code. Step 3: the note.
      pauses: [1.2, 3.0],
      graphic: (
        <RuleCard
          id="U9-H"
          rule="Asynchronous behavior is awaited with Awaitility and a timeout."
          code={['await().atMost(Duration.ofSeconds(2))', '       .untilAsserted(() -> assertThat(...));']}
          note="No Thread.sleep. No polling loops."
        />
      ),
    },
  ],
});

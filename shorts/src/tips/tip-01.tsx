import React from 'react';
import { createTip } from './createTip';
import { Conflict } from './graphics/Conflict';
import { Lanes } from './graphics/Lanes';
import { Terminal } from './graphics/Terminal';

// Source: content/blog/composable-docker-environment-per-claude-code-session.md
export const tip01 = createTip({
  id: 'tip-01',
  day: 1,
  contentScenes: [
    {
      seconds: 7,
      // Step 1: the three sessions. Step 2: they clash.
      pauses: [1.5],
      graphic: (
        <Conflict
          clients={['feature', 'bug fix', 'experiment']}
          resource="localhost:8080"
          verdict="One port. One database."
        />
      ),
    },
    {
      seconds: 11,
      // One lane for each press
      pauses: [1.8, 3.5],
      graphic: (
        <Lanes
          lanes={[
            { title: 'feature', subtitle: 'slot 1', chips: ['app:8001', 'db:15001', 'mail:20001'] },
            { title: 'bug fix', subtitle: 'slot 2', chips: ['app:8002', 'db:15002', 'mail:20002'] },
            { title: 'experiment', subtitle: 'slot 3', chips: ['app:8003', 'db:15003', 'mail:20003'] },
          ]}
        />
      ),
    },
    {
      seconds: 16,
      // Step 1: the command. Step 2: what the hook does. Step 3: the status line.
      pauses: [2.5, 5.6],
      graphic: (
        <Terminal
          title="Claude Code"
          lines={[
            { kind: 'command', text: 'claude --worktree invoices', atSecond: 1 },
            { kind: 'comment', text: '# SessionStart hook runs', atSecond: 3 },
            { kind: 'comment', text: '# docker compose up -d', atSecond: 4 },
            { kind: 'comment', text: '# in the background', atSecond: 5 },
            { kind: 'comment', text: '# status line:', atSecond: 6 },
            { kind: 'pending', text: '◌ env starting', atSecond: 7 },
            { kind: 'success', text: '● env 2  app:8002', atSecond: 9 },
            { kind: 'success', text: '  mail:20002  db:15002', atSecond: 9 },
          ]}
        />
      ),
    },
  ],
});

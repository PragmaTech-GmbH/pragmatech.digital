import React from 'react';
import { createTip } from './createTip';
import { ActionsToolset, AgentReads, CopyPasteLayer, McpTakeaway, OnePrompt, RedPipelineIntro } from './graphics/RedPipeline';

// Conceptual slides: no measured pipeline run yet (needs a sandbox repo and the GitHub MCP server, see the open questions).
// Tool names and parameters: README of github-mcp-server v2.4.1. Header X-MCP-Toolsets: docs/remote-server.md.
// Voice-over: about 80 s (door 11, intro 4, copy-paste 13, agent reads 10, gotcha 12, one prompt 11, takeaway 9, raffle 16)
// No webinar slide in this episode.
export const tip18 = createTip({
  id: 'tip-18',
  day: 18,
  outroSeconds: 16,
  contentScenes: [
    { seconds: 4, graphic: <RedPipelineIntro /> },
    { seconds: 13, graphic: <CopyPasteLayer /> },
    { seconds: 10, graphic: <AgentReads /> },
    { seconds: 12, graphic: <ActionsToolset /> },
    { seconds: 11, graphic: <OnePrompt /> },
    { seconds: 9, graphic: <McpTakeaway /> },
  ],
});

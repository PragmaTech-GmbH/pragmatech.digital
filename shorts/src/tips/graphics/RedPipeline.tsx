import React from 'react';
import { spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 18 "Let Your Agent Fix the Red Pipeline".
// Conceptual slides: no measured output yet. Tool names and parameters come from the README of github-mcp-server v2.4.1,
// the header X-MCP-Toolsets from docs/remote-server.md. No log line counts are shown.
const useEntrance = (atSecond: number) => {
  const frame = useCurrentFrame();
  return spring({ frame: frame - atSecond * FPS, fps: FPS, config: { damping: 16 } });
};

const Appear: React.FC<{ atSecond: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ atSecond, style, children }) => {
  const entrance = useEntrance(atSecond);
  return <div style={{ ...style, opacity: entrance, transform: `translateY(${(1 - entrance) * 30}px)` }}>{children}</div>;
};

const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: 'relative', width: 1080, height: 740 }}>{children}</div>
);

const HandLine: React.FC<{ text: string; atSecond: number; top: number; color?: string; size?: number }> = ({ text, atSecond, top, color = colors.white, size = 50 }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', top, left: 40, width: 1000, textAlign: 'center', fontFamily: handFont, fontSize: size, lineHeight: 1.35, color }}>
    {text}
  </Appear>
);

const Card: React.FC<{ top: number; accent?: string; children: React.ReactNode; atSecond?: number; left?: number; width?: number }> = ({ top, accent = colors.border, children, atSecond = 0.3, left = 60, width = 960 }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', left, top, width, boxSizing: 'border-box', borderRadius: 24, border: `4px solid ${accent}`, background: '#0f172a', overflow: 'hidden' }}>
    {children}
  </Appear>
);

const CardHeader: React.FC<{ text: string; color?: string }> = ({ text, color = colors.muted }) => (
  <div style={{ padding: '14px 22px', background: colors.surface, fontFamily: monoFont, fontSize: 26, color }}>{text}</div>
);

type CodeKind = 'removed' | 'added' | 'same';
const CODE_COLORS: Record<CodeKind, { background: string; text: string; sign: string }> = {
  removed: { background: '#fb2c3626', text: '#ff8a90', sign: '-' },
  added: { background: '#00c75826', text: '#5eea9a', sign: '+' },
  same: { background: 'transparent', text: colors.muted, sign: ' ' },
};

const CodeLine: React.FC<{ kind?: CodeKind; text: string; atSecond: number; size?: number; color?: string }> = ({ kind = 'same', text, atSecond, size = 26, color }) => {
  const style = CODE_COLORS[kind];
  return (
    <Appear atSecond={atSecond} style={{ background: style.background, padding: '6px 22px', fontFamily: monoFont, fontWeight: kind === 'same' ? 400 : 700, fontSize: size, color: color ?? style.text, whiteSpace: 'pre' }}>
      {style.sign} {text}
    </Appear>
  );
};

const TerminalLine: React.FC<{ text: string; atSecond: number; color?: string; bold?: boolean; size?: number }> = ({ text, atSecond, color = colors.text, bold = false, size = 28 }) => (
  <Appear atSecond={atSecond} style={{ fontFamily: monoFont, fontWeight: bold ? 700 : 400, fontSize: size, color, lineHeight: 1.55, whiteSpace: 'pre' }}>{text}</Appear>
);

// ---------- Scene 1: the red check ----------
export const RedPipelineIntro: React.FC = () => (
  <Scene>
    <Appear atSecond={0.3} style={{ position: 'absolute', left: 90, top: 60, width: 900, height: 130, boxSizing: 'border-box', borderRadius: 26, border: `4px solid ${colors.red}`, background: colors.red, display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', fontFamily: monoFont, fontWeight: 700, fontSize: 56, color: colors.background }}>
      <span>✗</span>build
    </Appear>
    <Appear atSecond={1.2} style={{ position: 'absolute', left: 90, top: 210, width: 900, fontFamily: monoFont, fontSize: 30, color: colors.muted }}>pull request · 1 check failing</Appear>
    <HandLine text="Stop copying stack traces." atSecond={2.2} top={360} color={colors.amber} size={58} />
  </Scene>
);

// ---------- Scene 2: the copy-paste layer ----------
const MANUAL_STEPS = [
  { text: 'Open the browser', atSecond: 0.8 },
  { text: 'Find the failed job', atSecond: 2.4 },
  { text: 'Scroll through the log', atSecond: 4.4 },
  { text: 'Paste the stack trace', atSecond: 7.4 },
];

export const CopyPasteLayer: React.FC = () => (
  <Scene>
    {MANUAL_STEPS.map((step, index) => (
      <React.Fragment key={step.text}>
        <Appear atSecond={step.atSecond} style={{ position: 'absolute', left: 150, top: index * 130, width: 780, height: 90, boxSizing: 'border-box', borderRadius: 22, border: `4px solid ${colors.border}`, background: '#0f172a', display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: colors.white }}>
          <span style={{ fontFamily: monoFont, color: colors.muted, fontSize: 32 }}>{index + 1}</span>{step.text}
        </Appear>
        {index < MANUAL_STEPS.length - 1 && (
          <Appear atSecond={step.atSecond + 0.5} style={{ position: 'absolute', left: 0, top: index * 130 + 88, width: 1080, textAlign: 'center', fontFamily: monoFont, fontSize: 34, color: colors.muted, lineHeight: 1 }}>↓</Appear>
        )}
      </React.Fragment>
    ))}
    <HandLine text="You are the copy-paste layer." atSecond={9.6} top={560} color={colors.amber} size={56} />
    <HandLine text="Every red build. Again." atSecond={11.4} top={650} color={colors.muted} size={42} />
  </Scene>
);

// ---------- Scene 3: the agent reads the log ----------
export const AgentReads: React.FC = () => (
  <Scene>
    <Appear atSecond={0.3} style={{ position: 'absolute', top: 0, left: 0, width: 1080, textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 50, color: colors.white }}>GitHub MCP server</Appear>
    <Card top={80} accent={colors.cyan} atSecond={1.0}>
      <CardHeader text="agent tool calls" />
      <div style={{ padding: '18px 26px' }}>
        <TerminalLine text="actions_list" atSecond={2.0} color={colors.cyan} bold size={34} />
        <TerminalLine text="  find the failed run" atSecond={2.6} color={colors.muted} size={26} />
        <TerminalLine text="actions_get" atSecond={4.0} color={colors.cyan} bold size={34} />
        <TerminalLine text="  read the run and its jobs" atSecond={4.6} color={colors.muted} size={26} />
        <TerminalLine text="get_job_logs" atSecond={6.0} color={colors.cyan} bold size={34} />
        <Appear atSecond={6.6} style={{ fontFamily: monoFont, fontSize: 30, lineHeight: 1.55, whiteSpace: 'pre' }}>
          {'  '}<span style={{ background: '#edb20033', color: colors.amber, padding: '0 8px', borderRadius: 8 }}>failed_only</span>{'  '}<span style={{ background: '#edb20033', color: colors.amber, padding: '0 8px', borderRadius: 8 }}>tail_lines</span>
        </Appear>
      </div>
    </Card>
    <HandLine text="Only the failed jobs." atSecond={8.0} top={490} color={colors.green} size={56} />
  </Scene>
);

// ---------- Scene 4: the gotcha ----------
export const ActionsToolset: React.FC = () => (
  <Scene>
    <Card top={0} accent={colors.amber} atSecond={0.4}>
      <CardHeader text="GitHub MCP server, remote headers" />
      <div style={{ padding: '14px 0' }}>
        <CodeLine text={'"headers": {'} atSecond={0.8} size={28} />
        <Appear atSecond={1.4} style={{ padding: '6px 22px', fontFamily: monoFont, fontWeight: 700, fontSize: 28, whiteSpace: 'pre', color: colors.text }}>
          {'    "X-MCP-Toolsets": "repos,pull_requests,'}<span style={{ color: colors.cyan, background: '#22d0eb26', padding: '0 6px', borderRadius: 6 }}>actions</span>{'"'}
        </Appear>
        <CodeLine text="}" atSecond={1.8} size={28} />
      </div>
    </Card>
    <Appear atSecond={4.0} style={{ position: 'absolute', left: 60, top: 250, width: 450, boxSizing: 'border-box', padding: '22px 20px', borderRadius: 22, border: `4px solid ${colors.border}`, background: '#0f172a', textAlign: 'center' }}>
      <div style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 28, color: colors.muted }}>without</div>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 38, color: colors.white, marginTop: 6 }}>sees the red check</div>
    </Appear>
    <Appear atSecond={7.2} style={{ position: 'absolute', left: 570, top: 250, width: 450, boxSizing: 'border-box', padding: '22px 20px', borderRadius: 22, border: `4px solid ${colors.green}`, background: '#0f172a', textAlign: 'center' }}>
      <div style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 28, color: colors.green }}>with</div>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 38, color: colors.white, marginTop: 6 }}>reads why it is red</div>
    </Appear>
    <HandLine text="Not in the default toolsets." atSecond={9.4} top={470} color={colors.amber} size={52} />
  </Scene>
);

// ---------- Scene 5: one prompt ----------
const FIX_STEPS = ['reads the log', 'reproduces locally', 'fixes and pushes'];

export const OnePrompt: React.FC = () => (
  <Scene>
    <Card top={0} accent={colors.cyan} atSecond={0.4}>
      <div style={{ padding: '26px 30px', fontFamily: monoFont, fontSize: 34, lineHeight: 1.45, color: colors.white }}>
        <span style={{ color: colors.cyan, fontWeight: 700 }}>&gt; </span>The pipeline on my pull request is red. Find out why and fix it.
      </div>
    </Card>
    {FIX_STEPS.map((step, index) => (
      <React.Fragment key={step}>
        <Appear atSecond={3.4 + index * 1.8} style={{ position: 'absolute', left: 190, top: 250 + index * 120, width: 700, height: 84, boxSizing: 'border-box', borderRadius: 20, border: `4px solid ${index === 2 ? colors.green : colors.border}`, background: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoFont, fontWeight: 700, fontSize: 34, color: colors.white }}>{step}</Appear>
        {index < FIX_STEPS.length - 1 && (
          <Appear atSecond={3.8 + index * 1.8} style={{ position: 'absolute', left: 0, top: 250 + index * 120 + 80, width: 1080, textAlign: 'center', fontFamily: monoFont, fontSize: 30, color: colors.muted, lineHeight: 1 }}>↓</Appear>
        )}
      </React.Fragment>
    ))}
    <HandLine text="You review the fix." atSecond={9.0} top={630} color={colors.green} size={54} />
  </Scene>
);

// ---------- Scene 6: takeaway, the three go-to MCP servers ----------
const MCP_CARDS = [
  { name: 'Context7', note: 'current docs', hint: 'episode 8', color: colors.border, atSecond: 1.6, big: false },
  { name: 'GitHub', note: 'pipelines and pull requests', hint: 'today', color: colors.cyan, atSecond: 3.0, big: true },
  { name: 'Playwright', note: 'the browser', hint: 'tomorrow', color: colors.border, atSecond: 4.6, big: false },
];

export const McpTakeaway: React.FC = () => (
  <Scene>
    <HandLine text="My three go-to MCP servers" atSecond={0.2} top={0} size={54} />
    {MCP_CARDS.map((card, index) => (
      <Appear key={card.name} atSecond={card.atSecond} style={{ position: 'absolute', left: 130, top: 100 + index * 150, width: 820, height: 120, boxSizing: 'border-box', borderRadius: 24, border: `4px solid ${card.color}`, background: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px' }}>
        <div>
          <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: card.big ? 46 : 38, color: card.big ? colors.cyan : colors.muted }}>{card.name}</div>
          <div style={{ fontFamily: monoFont, fontSize: 26, color: card.big ? colors.text : colors.muted }}>{card.note}</div>
        </div>
        <div style={{ fontFamily: monoFont, fontSize: 24, color: colors.muted }}>{card.hint}</div>
      </Appear>
    ))}
    <HandLine text="Let the agent read the red build itself." atSecond={6.4} top={580} color={colors.green} size={50} />
  </Scene>
);

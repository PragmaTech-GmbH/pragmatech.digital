import React from 'react';
import { spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 19 "Let Your Agent Click Through Your App".
// Conceptual slides: no measured run yet. Tool names are from the README of @playwright/mcp (version 0.0.88 here);
// the install line and "headed by default" are from the same README.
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

// ---------- Scene 1: green build, but does it work? ----------
export const BrowserIntro: React.FC = () => (
  <Scene>
    <Appear atSecond={0.3} style={{ position: 'absolute', left: 140, top: 20, width: 800, boxSizing: 'border-box', borderRadius: 24, border: `4px solid ${colors.border}`, background: '#0f172a', overflow: 'hidden' }}>
      <div style={{ padding: '14px 22px', background: colors.surface, display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ width: 16, height: 16, borderRadius: 8, background: colors.red }} />
        <span style={{ width: 16, height: 16, borderRadius: 8, background: colors.amber }} />
        <span style={{ width: 16, height: 16, borderRadius: 8, background: colors.green }} />
        <span style={{ marginLeft: 16, flex: 1, padding: '6px 18px', borderRadius: 14, background: '#0f172a', fontFamily: monoFont, fontSize: 28, color: colors.text }}>localhost:8080</span>
      </div>
      <div style={{ padding: '30px 40px 36px' }}>
        {['First name', 'Last name'].map((label) => (
          <div key={label} style={{ marginBottom: 20 }}>
            <div style={{ fontFamily: monoFont, fontSize: 24, color: colors.muted, marginBottom: 6 }}>{label}</div>
            <div style={{ height: 52, borderRadius: 12, border: `3px solid ${colors.border}` }} />
          </div>
        ))}
        <div style={{ marginTop: 28, display: 'inline-block', padding: '14px 40px', borderRadius: 14, background: colors.cyan, fontFamily: headingFont, fontWeight: 700, fontSize: 34, color: colors.background }}>Save</div>
        <span style={{ marginLeft: 20, fontSize: 52 }}>👆</span>
      </div>
    </Appear>
    <HandLine text="Green build. But does it work?" atSecond={2.2} top={540} color={colors.amber} size={54} />
  </Scene>
);

// ---------- Scene 2: the manual tester ----------
const TESTER_STEPS = [
  { text: 'Start the app', atSecond: 0.8 },
  { text: 'Open the browser', atSecond: 2.8 },
  { text: 'Click through the form', atSecond: 4.8 },
  { text: 'Describe the bug to the agent', atSecond: 7.0 },
];

export const ManualTester: React.FC = () => (
  <Scene>
    {TESTER_STEPS.map((step, index) => (
      <React.Fragment key={step.text}>
        <Appear atSecond={step.atSecond} style={{ position: 'absolute', left: 120, top: index * 130, width: 840, height: 90, boxSizing: 'border-box', borderRadius: 22, border: `4px solid ${colors.border}`, background: '#0f172a', display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', fontFamily: headingFont, fontWeight: 700, fontSize: 38, color: colors.white }}>
          <span style={{ fontFamily: monoFont, color: colors.muted, fontSize: 32 }}>{index + 1}</span>{step.text}
        </Appear>
        {index < TESTER_STEPS.length - 1 && (
          <Appear atSecond={step.atSecond + 0.5} style={{ position: 'absolute', left: 0, top: index * 130 + 88, width: 1080, textAlign: 'center', fontFamily: monoFont, fontSize: 34, color: colors.muted, lineHeight: 1 }}>↓</Appear>
        )}
      </React.Fragment>
    ))}
    <HandLine text="You are the manual tester." atSecond={9.0} top={560} color={colors.amber} size={56} />
    <HandLine text="After every change. Again." atSecond={10.6} top={650} color={colors.muted} size={42} />
  </Scene>
);

// ---------- Scene 3: the agent clicks ----------
const TOOL_CALLS = [
  { name: 'browser_navigate', hint: 'localhost:8080', atSecond: 1.4 },
  { name: 'browser_snapshot', hint: '', atSecond: 2.4 },
  { name: 'browser_fill_form', hint: '', atSecond: 3.6 },
  { name: 'browser_click', hint: '', atSecond: 4.8 },
  { name: 'browser_console_messages', hint: '', atSecond: 5.8 },
  { name: 'browser_network_requests', hint: '', atSecond: 6.8 },
];

export const AgentClicks: React.FC = () => (
  <Scene>
    <Card top={0} accent={colors.cyan} atSecond={0.4}>
      <CardHeader text="Playwright MCP server" />
      <div style={{ padding: '16px 26px' }}>
        {TOOL_CALLS.map((call) => (
          <Appear key={call.name} atSecond={call.atSecond} style={{ fontFamily: monoFont, fontSize: 32, lineHeight: 1.65, whiteSpace: 'pre' }}>
            <span style={{ color: colors.cyan, fontWeight: 700 }}>{call.name}</span>
            {call.hint && <span style={{ color: colors.muted }}>{'  ' + call.hint}</span>}
          </Appear>
        ))}
      </div>
    </Card>
    <HandLine text="A real browser on localhost:8080" atSecond={7.6} top={480} color={colors.muted} size={42} />
  </Scene>
);

// ---------- Scene 4: what it reads ----------
const READ_CHIPS = [
  { label: 'page snapshot', tool: 'browser_snapshot', color: colors.cyan, atSecond: 3.0 },
  { label: 'console messages', tool: 'browser_console_messages', color: colors.muted, atSecond: 6.0 },
  { label: 'network requests', tool: 'browser_network_requests', color: colors.red, atSecond: 8.6 },
];

export const WhatItReads: React.FC = () => (
  <Scene>
    <HandLine text="Not pixels. Text." atSecond={0.4} top={0} color={colors.white} size={54} />
    {READ_CHIPS.map((chip, index) => (
      <Appear key={chip.tool} atSecond={chip.atSecond} style={{ position: 'absolute', left: 100, top: 110 + index * 150, width: 880, height: 118, boxSizing: 'border-box', borderRadius: 24, border: `4px solid ${chip.color}`, background: '#0f172a', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 34px' }}>
        <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 44, color: chip.color === colors.muted ? colors.text : chip.color }}>{chip.label}</div>
        <div style={{ fontFamily: monoFont, fontSize: 26, color: colors.muted }}>{chip.tool}</div>
      </Appear>
    ))}
    <HandLine text="It sees the failed request the page hides." atSecond={11.0} top={590} color={colors.red} size={46} />
    <HandLine text="Text first, not pixels." atSecond={12.6} top={670} color={colors.muted} size={40} />
  </Scene>
);

// ---------- Scene 5: one prompt ----------
const CLICK_STEPS = ['clicks through', 'finds the bug', 'reports the failing request'];

export const ClickPrompt: React.FC = () => (
  <Scene>
    <Card top={0} accent={colors.cyan} atSecond={0.4}>
      <div style={{ padding: '26px 30px', fontFamily: monoFont, fontSize: 32, lineHeight: 1.45, color: colors.white }}>
        <span style={{ color: colors.cyan, fontWeight: 700 }}>&gt; </span>Start the app, add a new owner with a pet in the browser and tell me what breaks.
      </div>
    </Card>
    {CLICK_STEPS.map((step, index) => (
      <React.Fragment key={step}>
        <Appear atSecond={3.8 + index * 1.8} style={{ position: 'absolute', left: 150, top: 260 + index * 120, width: 780, height: 84, boxSizing: 'border-box', borderRadius: 20, border: `4px solid ${index === 2 ? colors.red : colors.border}`, background: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: monoFont, fontWeight: 700, fontSize: 32, color: colors.white }}>{step}</Appear>
        {index < CLICK_STEPS.length - 1 && (
          <Appear atSecond={4.2 + index * 1.8} style={{ position: 'absolute', left: 0, top: 260 + index * 120 + 80, width: 1080, textAlign: 'center', fontFamily: monoFont, fontSize: 30, color: colors.muted, lineHeight: 1 }}>↓</Appear>
        )}
      </React.Fragment>
    ))}
    <HandLine text="You get a bug report, not a guess." atSecond={9.2} top={640} color={colors.green} size={50} />
  </Scene>
);

// ---------- Scene 6: takeaway, the three go-to MCP servers ----------
const PLAYWRIGHT_CARDS = [
  { name: 'Context7', note: 'current docs', hint: 'episode 8', color: colors.border, atSecond: 1.6, big: false },
  { name: 'GitHub', note: 'pipelines and pull requests', hint: 'episode 18', color: colors.border, atSecond: 3.0, big: false },
  { name: 'Playwright', note: 'the browser', hint: 'today', color: colors.cyan, atSecond: 4.6, big: true },
];

export const PlaywrightTakeaway: React.FC = () => (
  <Scene>
    <HandLine text="My three go-to MCP servers" atSecond={0.2} top={0} size={54} />
    {PLAYWRIGHT_CARDS.map((card, index) => (
      <Appear key={card.name} atSecond={card.atSecond} style={{ position: 'absolute', left: 130, top: 100 + index * 150, width: 820, height: 120, boxSizing: 'border-box', borderRadius: 24, border: `4px solid ${card.color}`, background: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px' }}>
        <div>
          <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: card.big ? 46 : 38, color: card.big ? colors.cyan : colors.muted }}>{card.name}</div>
          <div style={{ fontFamily: monoFont, fontSize: 26, color: card.big ? colors.text : colors.muted }}>{card.note}</div>
        </div>
        <div style={{ fontFamily: monoFont, fontSize: 24, color: colors.muted }}>{card.hint}</div>
      </Appear>
    ))}
    <HandLine text="Let the agent see what your users see." atSecond={6.4} top={580} color={colors.green} size={50} />
  </Scene>
);

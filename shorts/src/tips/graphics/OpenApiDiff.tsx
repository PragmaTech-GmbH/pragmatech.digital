import React from 'react';
import { spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 16 "See What Your Agent Changed in Your API".
// All lines come from real runs, see demos/tip-16/README.md (springdoc spec, oasdiff 1.45.0).
// The rename of the required response field is an ERROR in oasdiff (an optional field would be a WARNING).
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

// One line of a diff: removed (red), added (green) or unchanged (grey)
type DiffKind = 'removed' | 'added' | 'same';
const DIFF_COLORS: Record<DiffKind, { background: string; text: string; sign: string }> = {
  removed: { background: '#fb2c3626', text: '#ff8a90', sign: '-' },
  added: { background: '#00c75826', text: '#5eea9a', sign: '+' },
  same: { background: 'transparent', text: colors.muted, sign: ' ' },
};

const DiffLine: React.FC<{ kind: DiffKind; text: string; atSecond: number; size?: number }> = ({ kind, text, atSecond, size = 30 }) => {
  const style = DIFF_COLORS[kind];
  return (
    <Appear atSecond={atSecond} style={{ background: style.background, padding: '6px 22px', fontFamily: monoFont, fontWeight: kind === 'same' ? 400 : 700, fontSize: size, color: style.text, whiteSpace: 'pre' }}>
      {style.sign} {text}
    </Appear>
  );
};

const Card: React.FC<{ top: number; accent?: string; children: React.ReactNode; atSecond?: number; left?: number; width?: number }> = ({ top, accent = colors.border, children, atSecond = 0.3, left = 60, width = 960 }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', left, top, width, boxSizing: 'border-box', borderRadius: 24, border: `4px solid ${accent}`, background: '#0f172a', overflow: 'hidden' }}>
    {children}
  </Appear>
);

const CardHeader: React.FC<{ text: string; color?: string }> = ({ text, color = colors.muted }) => (
  <div style={{ padding: '14px 22px', background: colors.surface, fontFamily: monoFont, fontSize: 26, color }}>{text}</div>
);

// ---------- Scene 1: the change of the agent ----------
export const AgentRename: React.FC = () => (
  <Scene>
    <Card top={40} accent={colors.amber}>
      <CardHeader text="BookResponse.java" />
      <div style={{ padding: '14px 0' }}>
        <DiffLine kind="same" text="public record BookResponse(" atSecond={0.4} />
        <DiffLine kind="same" text="  Long id," atSecond={0.6} />
        <DiffLine kind="same" text="  String title," atSecond={0.8} />
        <DiffLine kind="removed" text="  String isbn" atSecond={1.4} />
        <DiffLine kind="added" text="  String isbnNumber" atSecond={2.0} />
        <DiffLine kind="same" text=") {}" atSecond={2.4} />
      </div>
    </Card>
    <HandLine text="One field renamed in a DTO." atSecond={2.8} top={520} color={colors.amber} size={50} />
  </Scene>
);

// ---------- Scene 2: the silent change ----------
const CHECKS = [
  { text: 'Code compiles', note: '', atSecond: 0.4, color: colors.green },
  { text: 'Tests are green', note: 'the agent updated them too', atSecond: 2.0, color: colors.green },
  { text: '40 files changed', note: '', atSecond: 4.6, color: colors.amber },
];

export const SilentChange: React.FC = () => (
  <Scene>
    {CHECKS.map((check, index) => (
      <Appear key={check.text} atSecond={check.atSecond} style={{ position: 'absolute', left: 90, top: 20 + index * 150, width: 900, height: 120, boxSizing: 'border-box', borderRadius: 24, border: `4px solid ${check.color}`, background: '#0f172a', display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px' }}>
        <span style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 56, color: check.color }}>{check.color === colors.green ? '✓' : '≡'}</span>
        <div>
          <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 44, color: colors.white }}>{check.text}</div>
          {check.note && <div style={{ fontFamily: monoFont, fontSize: 26, color: colors.muted }}>{check.note}</div>}
        </div>
      </Appear>
    ))}
    <HandLine text="Would you spot it in the review?" atSecond={7.4} top={520} color={colors.amber} size={58} />
  </Scene>
);

// ---------- Scene 3: the spec diff ----------
export const SpecDiff: React.FC = () => (
  <Scene>
    <Appear atSecond={0.3} style={{ position: 'absolute', top: 0, left: 0, width: 1080, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <span style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 30, color: colors.white, border: `3px solid ${colors.border}`, borderRadius: 16, padding: '10px 18px', background: '#0f172a' }}>spec on main</span>
      <span style={{ fontFamily: monoFont, fontSize: 30, color: colors.muted }}>vs</span>
      <span style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 30, color: colors.white, border: `3px solid ${colors.border}`, borderRadius: 16, padding: '10px 18px', background: '#0f172a' }}>spec of the PR</span>
    </Appear>
    <HandLine text="oasdiff compares the two" atSecond={5.4} top={78} color={colors.cyan} size={40} />
    <Card top={160} accent={colors.cyan} atSecond={2.0}>
      <CardHeader text="openapi.yaml, generated from the code" />
      <div style={{ padding: '12px 0' }}>
        <DiffLine kind="same" text="BookResponse:" atSecond={2.4} size={26} />
        <DiffLine kind="same" text="  required:" atSecond={2.6} size={26} />
        <DiffLine kind="same" text="  - id" atSecond={2.8} size={26} />
        <DiffLine kind="removed" text="  - isbn" atSecond={3.6} size={26} />
        <DiffLine kind="added" text="  - isbnNumber" atSecond={4.2} size={26} />
        <DiffLine kind="same" text="  - title" atSecond={4.6} size={26} />
        <DiffLine kind="same" text="  properties: ..." atSecond={4.8} size={26} />
        <DiffLine kind="removed" text="    isbn:" atSecond={7.4} size={26} />
        <DiffLine kind="added" text="    isbnNumber:" atSecond={8.0} size={26} />
      </div>
    </Card>
    <HandLine text="Every API change shows up here." atSecond={9.6} top={706} color={colors.green} size={44} />
  </Scene>
);

// ---------- Scene 4: the changelog in the pull request ----------
export const ChangelogComment: React.FC = () => (
  <Scene>
    <Card top={10} accent={colors.border}>
      <CardHeader text="github-actions commented on the pull request" />
      <div style={{ padding: '24px 28px' }}>
        <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 42, color: colors.white }}>API changes</div>
        <Appear atSecond={1.2} style={{ marginTop: 22 }}>
          <div style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 28, color: colors.red }}>error  GET /api/books/{'{id}'}</div>
          <div style={{ marginTop: 6, fontFamily: monoFont, fontSize: 26, color: colors.text }}>removed the required property `isbn`</div>
        </Appear>
        <Appear atSecond={3.2} style={{ marginTop: 22 }}>
          <div style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 28, color: colors.green }}>info   GET /api/books/{'{id}'}</div>
          <div style={{ marginTop: 6, fontFamily: monoFont, fontSize: 26, color: colors.text }}>added the required property `isbnNumber`</div>
        </Appear>
      </div>
    </Card>
    <HandLine text="Added, changed, gone: readable." atSecond={5.2} top={470} color={colors.cyan} size={50} />
  </Scene>
);

// ---------- Scene 5: the red check ----------
const CHECK_ROWS = [
  { text: 'build', ok: true, atSecond: 0.3 },
  { text: 'tests', ok: true, atSecond: 0.9 },
  { text: 'oasdiff breaking', ok: false, atSecond: 1.6 },
];

export const RedCheck: React.FC = () => (
  <Scene>
    {CHECK_ROWS.map((row, index) => (
      <Appear key={row.text} atSecond={row.atSecond} style={{ position: 'absolute', left: 120, top: 10 + index * 120, width: 840, height: 96, boxSizing: 'border-box', borderRadius: 22, border: `4px solid ${row.ok ? colors.green : colors.red}`, background: row.ok ? '#0f172a' : colors.red, display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', fontFamily: monoFont, fontWeight: 700, fontSize: 40, color: row.ok ? colors.white : colors.background }}>
        <span>{row.ok ? '✓' : '✗'}</span>
        {row.text}
      </Appear>
    ))}
    <Appear atSecond={2.8} style={{ position: 'absolute', left: 120, top: 390, width: 840, fontFamily: monoFont, fontSize: 26, color: colors.muted, lineHeight: 1.5 }}>
      <div>$ oasdiff breaking --fail-on ERR</div>
      <div style={{ color: colors.red }}>3 errors: response-required-property-removed</div>
      <div>exit code 1</div>
    </Appear>
  </Scene>
);

// ---------- Scene 6: takeaway ----------
export const DiffPlusContracts: React.FC = () => (
  <Scene>
    <Appear atSecond={0.4} style={{ position: 'absolute', left: 130, top: 20, width: 820, boxSizing: 'border-box', padding: '28px 0', borderRadius: 24, border: `4px solid ${colors.cyan}`, background: '#0f172a', textAlign: 'center' }}>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 46, color: colors.white }}>OpenAPI diff</div>
      <div style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 34, color: colors.cyan }}>what changed</div>
    </Appear>
    <Appear atSecond={4.4} style={{ position: 'absolute', left: 0, top: 190, width: 1080, textAlign: 'center', fontFamily: monoFont, fontWeight: 700, fontSize: 70, color: colors.muted }}>+</Appear>
    <Appear atSecond={5.6} style={{ position: 'absolute', left: 130, top: 300, width: 820, boxSizing: 'border-box', padding: '28px 0', borderRadius: 24, border: `4px solid ${colors.amber}`, background: '#0f172a', textAlign: 'center' }}>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 46, color: colors.white }}>Consumer-driven contracts</div>
      <div style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 34, color: colors.amber }}>who it breaks</div>
    </Appear>
    <HandLine text="The diff shows the change." atSecond={8.6} top={500} size={48} />
    <HandLine text="The contracts name the consumer." atSecond={10.2} top={580} color={colors.amber} size={48} />
  </Scene>
);

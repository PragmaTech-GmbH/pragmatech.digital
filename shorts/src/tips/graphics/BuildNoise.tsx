import React from 'react';
import { spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 22 "Stop Feeding Your Agent Build Noise".
// Measured 2026-12-21 on a scratch copy of talks/the-need-for-speed (Spring Boot 4.1.1, Java 25, 5 Spring contexts, 9 tests), raw output via "rtk proxy ./mvnw ...". Tokens = bytes / 4 (the way rtk estimates).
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

// Numbers of the runs (see the comment at the top)
const RUNS = {
  default: { lines: '353', tokens: '16,000' }, // ./mvnw verify: 353 lines, 64,939 bytes
  quietOnly: { lines: '293' }, // ./mvnw -q verify
  quietRedirect: { lines: '1' }, // ./mvnw -q verify -Dmaven.test.redirectTestOutputToFile=true
  failingQuietRedirect: { lines: '23' }, // the same command with one failing test
  rtkSuccess: { lines: '8' }, // rtk mvn verify
  rtkGain: { commands: '12,601', saved: '1.5M', percent: '32.4%' }, // rtk gain, global scope, 2026-12-21
};

// ---------- Scene 1: the wall of noise ----------
export const NoiseWall: React.FC = () => (
  <Scene>
    <Card top={0} accent={colors.red}>
      <CardHeader text="$ ./mvnw verify" />
      <div style={{ padding: '12px 22px' }}>
        <TerminalLine text="[INFO] Scanning for projects..." atSecond={0.6} size={24} color={colors.muted} />
        <TerminalLine text="INFO --- RepositoryConfigurationDelegate : Bootstrapping..." atSecond={0.9} size={24} color={colors.muted} />
        <TerminalLine text="Mockito is currently self-attaching to enable..." atSecond={1.2} size={24} color={colors.muted} />
        <TerminalLine text="WARNING: A Java agent has been loaded dynamically..." atSecond={1.5} size={24} color={colors.muted} />
        <TerminalLine text="... and more lines" atSecond={1.8} size={24} color={colors.muted} />
      </div>
    </Card>
    <Appear atSecond={3.4} style={{ position: 'absolute', left: 60, top: 300, width: 460, boxSizing: 'border-box', padding: '20px 0', borderRadius: 24, border: `4px solid ${colors.red}`, background: '#0f172a', textAlign: 'center' }}>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 96, lineHeight: 1, color: colors.red }}>{RUNS.default.lines}</div>
      <div style={{ fontFamily: monoFont, fontSize: 28, color: colors.white, marginTop: 10 }}>lines</div>
    </Appear>
    <Appear atSecond={4.8} style={{ position: 'absolute', left: 560, top: 300, width: 460, boxSizing: 'border-box', padding: '20px 0', borderRadius: 24, border: `4px solid ${colors.red}`, background: '#0f172a', textAlign: 'center' }}>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 96, lineHeight: 1, color: colors.red }}>~{RUNS.default.tokens}</div>
      <div style={{ fontFamily: monoFont, fontSize: 28, color: colors.white, marginTop: 10 }}>tokens</div>
    </Appear>
    <Appear atSecond={5.6} style={{ position: 'absolute', left: 60, top: 500, width: 960, textAlign: 'center', fontFamily: monoFont, fontSize: 24, color: colors.muted }}>
      estimated as bytes ÷ 4
    </Appear>
    <HandLine text="Most of it is noise." atSecond={7.0} top={560} color={colors.amber} size={56} />
  </Scene>
);

// ---------- Scene 2: quiet mode in CLAUDE.md ----------
export const QuietMode: React.FC = () => (
  <Scene>
    <Card top={0} accent={colors.cyan}>
      <CardHeader text="CLAUDE.md" />
      <div style={{ padding: '14px 22px' }}>
        <TerminalLine text="Run Maven quiet, tests to files:" atSecond={0.6} size={26} color={colors.muted} />
        <TerminalLine text="./mvnw -q verify" atSecond={1.4} size={30} color={colors.cyan} bold />
        <TerminalLine text="  -Dmaven.test.redirectTestOutputToFile=true" atSecond={4.0} size={26} color={colors.cyan} bold />
      </div>
    </Card>
    <Appear atSecond={6.0} style={{ position: 'absolute', left: 60, top: 245, width: 960, textAlign: 'center', fontFamily: monoFont, fontSize: 26, color: colors.muted }}>
      -q alone: {RUNS.quietOnly.lines} lines
    </Appear>
    <Appear atSecond={8.0} style={{ position: 'absolute', left: 60, top: 310, width: 960, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, fontFamily: headingFont, fontWeight: 700, fontSize: 100 }}>
      <span style={{ color: colors.red }}>{RUNS.default.lines}</span>
      <span style={{ color: colors.muted }}>→</span>
      <span style={{ color: colors.green }}>{RUNS.quietRedirect.lines}</span>
    </Appear>
    <Appear atSecond={8.4} style={{ position: 'absolute', left: 60, top: 440, width: 960, textAlign: 'center', fontFamily: monoFont, fontSize: 28, color: colors.white }}>
      lines · same build, same tests
    </Appear>
    <HandLine text="Test logs go to files." atSecond={11.0} top={530} color={colors.amber} size={52} />
  </Scene>
);

// ---------- Scene 3: the failure is still visible ----------
export const FailureVisible: React.FC = () => (
  <Scene>
    <Card top={0} accent={colors.red}>
      <CardHeader text="$ ./mvnw -q verify (one test fails)" />
      <div style={{ padding: '12px 22px' }}>
        <TerminalLine text="[ERROR] BookRepositoryIT.shouldFindBookByIsbn:19" atSecond={0.6} size={24} color="#ff8a90" bold />
        <TerminalLine text="Expecting an empty Optional but was" atSecond={1.4} size={24} />
        <TerminalLine text="  containing value: ...Book@6196a827" atSecond={1.8} size={24} />
        <TerminalLine text="[ERROR] Tests run: 9, Failures: 1" atSecond={2.6} size={24} color="#ff8a90" bold />
      </div>
    </Card>
    <Appear atSecond={4.0} style={{ position: 'absolute', left: 60, top: 290, width: 960, display: 'flex', justifyContent: 'center' }}>
      <div style={{ padding: '14px 36px', borderRadius: 20, border: `4px solid ${colors.green}`, fontFamily: monoFont, fontWeight: 700, fontSize: 34, color: colors.green, background: '#0f172a' }}>{RUNS.failingQuietRedirect.lines} lines · failure still there</div>
    </Appear>
    <HandLine text="Less noise. Same signal." atSecond={6.0} top={420} color={colors.amber} size={54} />
  </Scene>
);

// ---------- Scene 4: rtk rewrites the command ----------
export const RtkRewrite: React.FC = () => (
  <Scene>
    <Appear atSecond={0.4} style={{ position: 'absolute', left: 60, top: 0, width: 960, textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: colors.muted }}>
      agent runs
    </Appear>
    <Card top={60} accent={colors.muted} atSecond={0.8}>
      <div style={{ padding: '14px 22px', fontFamily: monoFont, fontSize: 32, color: colors.white, textAlign: 'center' }}>./mvnw verify</div>
    </Card>
    <Appear atSecond={3.0} style={{ position: 'absolute', left: 60, top: 160, width: 960, textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: colors.cyan }}>
      ↓ rtk rewrites it
    </Appear>
    <Card top={230} accent={colors.cyan} atSecond={3.8}>
      <div style={{ padding: '14px 22px', fontFamily: monoFont, fontWeight: 700, fontSize: 32, color: colors.cyan, textAlign: 'center' }}>rtk mvn verify</div>
    </Card>
    <Appear atSecond={6.4} style={{ position: 'absolute', left: 60, top: 340, width: 960, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28, fontFamily: headingFont, fontWeight: 700, fontSize: 90 }}>
      <span style={{ color: colors.red }}>{RUNS.default.lines}</span>
      <span style={{ color: colors.muted }}>→</span>
      <span style={{ color: colors.green }}>{RUNS.rtkSuccess.lines}</span>
    </Appear>
    <Appear atSecond={6.8} style={{ position: 'absolute', left: 60, top: 460, width: 960, textAlign: 'center', fontFamily: monoFont, fontSize: 28, color: colors.white }}>
      lines · same build
    </Appear>
    <HandLine text="Git, tests, Docker logs." atSecond={9.4} top={530} color={colors.amber} size={50} />
  </Scene>
);

// ---------- Scene 5: rtk gain ----------
export const RtkGain: React.FC = () => (
  <Scene>
    <Card top={0} accent={colors.green}>
      <CardHeader text="$ rtk gain" />
      <div style={{ padding: '14px 22px' }}>
        <TerminalLine text="RTK Token Savings (Global Scope)" atSecond={0.6} size={26} color={colors.muted} />
        <TerminalLine text={`Total commands:  ${RUNS.rtkGain.commands}`} atSecond={1.6} size={28} />
        <TerminalLine text={`Tokens saved:    ${RUNS.rtkGain.saved} (${RUNS.rtkGain.percent})`} atSecond={3.0} size={30} color={colors.green} bold />
      </div>
    </Card>
    <Appear atSecond={5.6} style={{ position: 'absolute', left: 60, top: 250, width: 960, textAlign: 'center', fontFamily: monoFont, fontSize: 26, color: colors.muted }}>
      estimated by rtk · on my machine
    </Appear>
    <HandLine text="One setup command." atSecond={7.6} top={330} color={colors.amber} size={52} />
    <Appear atSecond={8.6} style={{ position: 'absolute', left: 60, top: 430, width: 960, textAlign: 'center', fontFamily: monoFont, fontWeight: 700, fontSize: 34, color: colors.cyan }}>
      rtk init -g
    </Appear>
  </Scene>
);

// ---------- Scene 6: takeaway ----------
export const NoiseTakeaway: React.FC = () => (
  <Scene>
    <HandLine text="Less noise." atSecond={0.4} top={60} size={80} />
    <HandLine text="Same signal." atSecond={2.2} top={190} color={colors.green} size={80} />
  </Scene>
);

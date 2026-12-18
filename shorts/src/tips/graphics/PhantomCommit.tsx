import React from 'react';
import { Img, spring, staticFile, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 15 "Common Spring Boot Testing Mistake #4: The Phantom Commit".
// Thread names and transaction names are real, see demos/tip-15/log.txt (run with ./mvnw test).
// MockMvc: the controller runs in the thread "main" and joins the transaction of the test.
// RANDOM_PORT: the server answers in "http-nio-auto-1-exec-1" with its own transaction.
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

const Pill: React.FC<{ text: string; accent: string; left: number; top: number; width: number; atSecond: number; filled?: boolean; size?: number }> = ({ text, accent, left, top, width, atSecond, filled = false, size = 40 }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', left, top, width, boxSizing: 'border-box', padding: '20px 0', borderRadius: 22, border: `4px solid ${accent}`, background: filled ? accent : '#0f172a', textAlign: 'center', fontFamily: monoFont, fontWeight: 700, fontSize: size, color: filled ? colors.background : colors.white }}>
    {text}
  </Appear>
);

// ---------- Scene 1: trap card #4 ----------
export const PhantomIntro: React.FC = () => {
  const card = useEntrance(0.3);
  return (
    <div style={{ width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34 }}>
      <div style={{ width: 560, height: 560, borderRadius: 28, overflow: 'hidden', border: `4px solid ${colors.amber}`, boxShadow: `0 0 70px ${colors.amber}55`, background: colors.white, opacity: card, transform: `translateY(${(1 - card) * 40}px)` }}>
        <Img src={staticFile('episode-15/trap-card-4.webp')} style={{ width: '100%', height: '100%', display: 'block', transform: 'scale(1.45) translateY(2%)' }} />
      </div>
      <HandLine text="Agents love @Transactional on tests." atSecond={1.4} top={600} size={46} />
    </div>
  );
};

// ---------- Scene 2: the test transaction ----------
export const TestTransaction: React.FC = () => (
  <Scene>
    <HandLine text="thread: main" atSecond={0.2} top={0} color={colors.muted} size={44} />
    <Pill text="BEGIN" accent={colors.cyan} left={270} top={80} width={540} atSecond={0.8} />
    <Pill text="your test runs" accent={colors.white} left={270} top={220} width={540} atSecond={2.2} />
    <Pill text="ROLLBACK" accent={colors.red} left={270} top={360} width={540} atSecond={3.8} filled />
    <HandLine text="Nothing is ever committed." atSecond={5.2} top={510} color={colors.green} size={54} />
    <HandLine text="But this transaction belongs to the test's thread." atSecond={7} top={610} size={42} />
  </Scene>
);

// ---------- Scene 3: MockMvc, same thread, one shared transaction ----------
export const SameThread: React.FC = () => {
  const frame = useCurrentFrame();
  const bracket = spring({ frame: frame - 1.0 * FPS, fps: FPS, config: { damping: 16 } });
  return (
    <Scene>
      <HandLine text="MockMvc" atSecond={0.2} top={0} color={colors.muted} size={44} />
      <div style={{ position: 'absolute', left: 120, top: 80, width: 840, height: 280, boxSizing: 'border-box', borderRadius: 30, border: `5px dashed ${colors.green}`, opacity: bracket }} />
      <div style={{ position: 'absolute', left: 120, top: 50, width: 840, textAlign: 'center', fontFamily: monoFont, fontWeight: 700, fontSize: 28, color: colors.green, opacity: bracket }}>
        <span style={{ background: colors.background, padding: '0 16px' }}>1 transaction · thread main</span>
      </div>
      <Pill text="Test: save()" accent={colors.white} left={190} top={110} width={700} atSecond={1.4} />
      <Pill text="Controller: findById()" accent={colors.cyan} left={190} top={240} width={700} atSecond={3.0} />
      <HandLine text="One Hibernate session the whole time." atSecond={5.0} top={400} size={44} />
      <HandLine text="Lazy loading always works." atSecond={7.4} top={485} color={colors.amber} size={44} />
      <HandLine text="Green in the test. Exception in production." atSecond={11.4} top={590} color={colors.red} size={46} />
    </Scene>
  );
};

// ---------- Scene 4: real HTTP, two threads, two transactions ----------
export const TwoThreads: React.FC = () => (
  <Scene>
    <HandLine text="RANDOM_PORT + real HTTP" atSecond={0.2} top={0} color={colors.muted} size={44} />
    <Appear atSecond={1.0} style={{ position: 'absolute', left: 60, top: 90, width: 960, height: 190, boxSizing: 'border-box', borderRadius: 28, border: `4px solid ${colors.amber}`, background: '#0f172a', padding: '22px 34px' }}>
      <div style={{ fontFamily: monoFont, fontSize: 28, color: colors.amber }}>thread: main</div>
      <div style={{ marginTop: 10, fontFamily: headingFont, fontWeight: 700, fontSize: 44, color: colors.white }}>Test transaction</div>
      <div style={{ fontFamily: monoFont, fontSize: 28, color: colors.muted }}>customer saved, not committed</div>
    </Appear>
    <HandLine text="GET /customers/1" atSecond={3.0} top={300} color={colors.white} size={44} />
    <Appear atSecond={4.4} style={{ position: 'absolute', left: 60, top: 390, width: 960, height: 190, boxSizing: 'border-box', borderRadius: 28, border: `4px solid ${colors.cyan}`, background: '#0f172a', padding: '22px 34px' }}>
      <div style={{ fontFamily: monoFont, fontSize: 28, color: colors.cyan }}>thread: http-nio-auto-1-exec-1</div>
      <div style={{ marginTop: 10, fontFamily: headingFont, fontWeight: 700, fontSize: 44, color: colors.white }}>Server transaction</div>
      <div style={{ fontFamily: monoFont, fontSize: 28, color: colors.muted }}>its own connection</div>
    </Appear>
    <HandLine text="Two threads. Two transactions." atSecond={6.4} top={620} color={colors.amber} size={54} />
  </Scene>
);

// ---------- Scene 5: proof, real lines of the demo log ----------
const LOG_LINES = [
  { thread: 'main', threadColor: colors.amber, text: 'TEST   save transaction=...serverCannotSee...', atSecond: 0.6 },
  { thread: 'http-nio-auto-1-exec-1', threadColor: colors.cyan, text: 'SERVER find transaction=...findCustomer', atSecond: 1.8 },
  { thread: 'main', threadColor: colors.amber, text: 'TEST   GET /customers/1 -> 404 NOT_FOUND', atSecond: 3.0, textColor: colors.red },
  { thread: 'http-nio-auto-1-exec-2', threadColor: colors.cyan, text: 'SERVER create transaction=...createCustomer', atSecond: 4.0 },
  { thread: 'main', threadColor: colors.amber, text: 'TEST   rows left after the rollback: 1', atSecond: 5.0, textColor: colors.red },
];

export const ThreadProof: React.FC = () => (
  <Scene>
    <Appear atSecond={0.2} style={{ position: 'absolute', left: 30, top: 20, width: 1020, boxSizing: 'border-box', borderRadius: 24, border: `3px solid ${colors.border}`, background: '#0f172a', padding: '34px 28px 14px' }}>
      {LOG_LINES.map((line, index) => (
        <Appear key={index} atSecond={line.atSecond} style={{ marginBottom: 30 }}>
          <div style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 26, color: line.threadColor }}>[{line.thread}]</div>
          <div style={{ marginTop: 4, fontFamily: monoFont, fontSize: 26, color: line.textColor ?? colors.text }}>{line.text}</div>
        </Appear>
      ))}
    </Appear>
    <HandLine text="Real log of my demo test." atSecond={5.6} top={650} color={colors.muted} size={40} />
  </Scene>
);

// ---------- Scene 6: takeaway ----------
export const PhantomTakeaway: React.FC = () => (
  <Scene>
    <Pill text="One test." accent={colors.amber} left={190} top={30} width={700} atSecond={0.4} size={56} />
    <Pill text="Two transactions." accent={colors.red} left={190} top={190} width={700} atSecond={1.8} size={56} filled />
    <HandLine text="Before @Transactional goes on a test, ask:" atSecond={3.6} top={420} color={colors.muted} size={44} />
    <HandLine text="Which thread runs my code?" atSecond={5.6} top={520} color={colors.white} size={62} />
  </Scene>
);

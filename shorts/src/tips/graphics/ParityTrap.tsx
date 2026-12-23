import React from 'react';
import { Img, spring, staticFile, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 21 "Common Spring Boot Testing Mistake #3: The Production Parity Trap".
// Real runs of demos/tip-21 on 2026-12-21 (Spring Boot 4.1.1, Java 25, postgres:17.2): H2 test green, PostgreSQL test red with the error below.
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

const PG_ERROR = 'ERROR: function ifnull(numeric, integer) does not exist';

// ---------- Scene 1: trap card #3 ----------
export const ParityIntro: React.FC = () => {
  const card = useEntrance(0.3);
  return (
    <div style={{ width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34 }}>
      <div style={{ width: 560, height: 560, borderRadius: 28, overflow: 'hidden', border: `4px solid ${colors.amber}`, boxShadow: `0 0 70px ${colors.amber}55`, background: colors.white, opacity: card, transform: `translateY(${(1 - card) * 40}px)` }}>
        <Img src={staticFile('episode-21/trap-card-3.webp')} style={{ width: '100%', height: '100%', display: 'block', transform: 'scale(1.35)' }} />
      </div>
      <HandLine text="It works on my machine." atSecond={1.8} top={600} size={46} />
    </div>
  );
};

// ---------- Scene 2: the agent's repository test, green ----------
export const GreenOnH2: React.FC = () => (
  <Scene>
    <Card top={0} accent={colors.cyan}>
      <CardHeader text="OrderRepositoryTest.java" />
      <div style={{ padding: '10px 0' }}>
        <CodeLine text="@DataJpaTest" atSecond={0.6} size={28} color={colors.cyan} />
        <CodeLine text="class OrderRepositoryTest {" atSecond={0.9} size={28} />
        <CodeLine text="  // saves an order, runs the query" atSecond={1.2} size={28} />
        <CodeLine text="}" atSecond={1.5} size={28} />
      </div>
    </Card>
    <Card top={300} accent={colors.green} atSecond={3.2}>
      <CardHeader text="$ ./mvnw test" />
      <div style={{ padding: '16px 26px' }}>
        <TerminalLine text="Tests run: 1, Failures: 0, Errors: 0" atSecond={3.8} size={28} />
        <TerminalLine text="BUILD SUCCESS" atSecond={4.6} color={colors.green} bold size={44} />
      </div>
    </Card>
    <HandLine text="Green. But on which database?" atSecond={6.4} top={570} color={colors.amber} size={54} />
  </Scene>
);

// ---------- Scene 3: the silent swap ----------
export const SilentSwap: React.FC = () => (
  <Scene>
    <Card top={0} accent={colors.amber}>
      <CardHeader text="test log" />
      <div style={{ padding: '14px 26px' }}>
        <TerminalLine text="Starting embedded database:" atSecond={0.8} size={28} color={colors.muted} />
        <TerminalLine text="url='jdbc:h2:mem:64b7cecb...'" atSecond={1.8} size={30} color={colors.amber} bold />
      </div>
    </Card>
    <Appear atSecond={4.4} style={{ position: 'absolute', left: 0, top: 215, width: 1080, textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: colors.muted }}>
      Production runs
    </Appear>
    <Appear atSecond={5.6} style={{ position: 'absolute', left: 190, top: 285, width: 700, boxSizing: 'border-box', padding: '22px 0', borderRadius: 24, border: `4px solid ${colors.cyan}`, background: '#0f172a', textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 64, color: colors.cyan }}>
      PostgreSQL
    </Appear>
    <HandLine text="Not your database." atSecond={8.0} top={470} color={colors.amber} size={56} />
  </Scene>
);

// ---------- Scene 4: the costume ----------
const EngineCard: React.FC<{ left: number; title: string; sub: string; color: string; atSecond: number }> = ({ left, title, sub, color, atSecond }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', left, top: 0, width: 460, boxSizing: 'border-box', padding: '18px 0', borderRadius: 22, border: `4px solid ${color}`, background: '#0f172a', textAlign: 'center' }}>
    <div style={{ fontFamily: monoFont, fontSize: 24, color: colors.muted }}>{sub}</div>
    <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 56, color }}>{title}</div>
  </Appear>
);

export const Costume: React.FC = () => (
  <Scene>
    <EngineCard left={60} title="H2" sub="Test · in memory" color={colors.amber} atSecond={0.4} />
    <EngineCard left={560} title="PostgreSQL" sub="Production · 17.2" color={colors.cyan} atSecond={1.4} />
    <Appear atSecond={2.8} style={{ position: 'absolute', left: 60, top: 170, width: 960, textAlign: 'center', fontFamily: monoFont, fontSize: 26, color: colors.white }}>
      where ifnull(discount, 0) = 0
    </Appear>
    <Appear atSecond={4.4} style={{ position: 'absolute', left: 60, top: 225, width: 460, textAlign: 'center', fontFamily: monoFont, fontWeight: 700, fontSize: 40, color: colors.green }}>✓ green</Appear>
    <Appear atSecond={7.0} style={{ position: 'absolute', left: 560, top: 225, width: 460, textAlign: 'center', fontFamily: monoFont, fontWeight: 700, fontSize: 40, color: colors.red }}>✗ red</Appear>
    <Appear atSecond={7.8} style={{ position: 'absolute', left: 560, top: 290, width: 460, textAlign: 'center', fontFamily: monoFont, fontSize: 24, lineHeight: 1.4, color: '#ff8a90' }}>
      ERROR: function ifnull(numeric, integer) does not exist
    </Appear>
    <HandLine text="A costume, not the engine." atSecond={9.4} top={460} color={colors.amber} size={54} />
  </Scene>
);

// ---------- Scene 5: the fix ----------
export const TestcontainersFix: React.FC = () => (
  <Scene>
    <Card top={0} accent={colors.green}>
      <CardHeader text="OrderRepositoryPostgresTest.java" />
      <div style={{ padding: '10px 0' }}>
        <CodeLine text="@DataJpaTest" atSecond={0.6} size={26} color={colors.cyan} />
        <CodeLine text="@Testcontainers" atSecond={0.9} size={26} />
        <CodeLine text="class OrderRepositoryPostgresTest {" atSecond={1.2} size={26} />
        <CodeLine text="" atSecond={1.2} size={10} />
        <CodeLine text="  @Container" atSecond={1.8} size={26} />
        <CodeLine kind="added" text="  @ServiceConnection" atSecond={3.4} size={26} />
        <CodeLine text="  static PostgreSQLContainer postgres =" atSecond={2.0} size={26} />
        <CodeLine kind="added" text={'    new PostgreSQLContainer("postgres:17.2");'} atSecond={6.0} size={26} />
      </div>
    </Card>
    <Appear atSecond={8.0} style={{ position: 'absolute', left: 60, top: 470, width: 960, textAlign: 'center', fontFamily: monoFont, fontSize: 26, color: colors.muted }}>
      Testcontainers · same version as production
    </Appear>
    <HandLine text="No manual connection properties." atSecond={10.0} top={550} color={colors.amber} size={52} />
  </Scene>
);

// ---------- Scene 6: takeaway ----------
const TrustRow: React.FC<{ top: number; ok: boolean; text: string; atSecond: number }> = ({ top, ok, text, atSecond }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', left: 60, top, width: 960, boxSizing: 'border-box', padding: '20px 30px', borderRadius: 22, border: `4px solid ${ok ? colors.green : colors.red}`, background: '#0f172a', display: 'flex', alignItems: 'center', gap: 26 }}>
    <span style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 56, color: ok ? colors.green : colors.red }}>{ok ? '✓' : '✗'}</span>
    <span style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 38, lineHeight: 1.2, color: colors.white }}>{text}</span>
  </Appear>
);

export const ParityTakeaway: React.FC = () => (
  <Scene>
    <TrustRow top={0} ok={false} text="Green on H2 tells you about H2" atSecond={0.5} />
    <TrustRow top={150} ok text="Green on PostgreSQL tells you about production" atSecond={2.6} />
    <HandLine text="Give your agent feedback from the real database." atSecond={5.4} top={360} color={colors.amber} size={50} />
  </Scene>
);

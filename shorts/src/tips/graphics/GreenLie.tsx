import React from 'react';
import { Img, spring, staticFile, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 17 "Common Spring Boot Testing Mistake #5: The Green Lie".
// All numbers come from a real run of demos/tip-17/ (JaCoCo 100% lines and branches, PIT 2 of 4 mutants killed).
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

// ---------- Scene 1: trap card #5 ----------
export const GreenLieIntro: React.FC = () => {
  const card = useEntrance(0.3);
  return (
    <div style={{ width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34 }}>
      <div style={{ width: 560, height: 560, borderRadius: 28, overflow: 'hidden', border: `4px solid ${colors.amber}`, boxShadow: `0 0 70px ${colors.amber}55`, background: colors.white, opacity: card, transform: `translateY(${(1 - card) * 40}px)` }}>
        <Img src={staticFile('episode-17/trap-card-5.webp')} style={{ width: '100%', height: '100%', display: 'block', transform: 'scale(1.35)' }} />
      </div>
      <HandLine text="The agent writes the tests." atSecond={1.4} top={600} size={46} />
    </div>
  );
};

// ---------- Scene 2: looks done ----------
const DONE_ROWS = [
  { text: 'BUILD SUCCESS', note: '2 tests, 0 failures', atSecond: 0.4 },
  { text: 'Line coverage 100%', note: 'JaCoCo', atSecond: 1.8 },
  { text: 'Branch coverage 100%', note: 'JaCoCo', atSecond: 3.0 },
];

export const LooksDone: React.FC = () => (
  <Scene>
    {DONE_ROWS.map((row, index) => (
      <Appear key={row.text} atSecond={row.atSecond} style={{ position: 'absolute', left: 90, top: 20 + index * 140, width: 900, height: 112, boxSizing: 'border-box', borderRadius: 24, border: `4px solid ${colors.green}`, background: '#0f172a', display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px' }}>
        <span style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 52, color: colors.green }}>✓</span>
        <div>
          <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 42, color: colors.white }}>{row.text}</div>
          <div style={{ fontFamily: monoFont, fontSize: 24, color: colors.muted }}>{row.note}</div>
        </div>
      </Appear>
    ))}
    <HandLine text="Looks done." atSecond={4.4} top={470} color={colors.green} size={64} />
  </Scene>
);

// ---------- Scene 3: break it on purpose ----------
export const BreakIt: React.FC = () => (
  <Scene>
    <Card top={20} accent={colors.amber}>
      <CardHeader text="DiscountService.java" />
      <div style={{ padding: '14px 0' }}>
        <CodeLine text="public BigDecimal shippingCost(BigDecimal total) {" atSecond={0.5} size={24} />
        <CodeLine kind="removed" text="  if (total.compareTo(LIMIT) >= 0) {" atSecond={1.8} size={24} />
        <CodeLine kind="added" text="  if (total.compareTo(LIMIT) > 0) {" atSecond={2.8} size={24} />
        <CodeLine text="    return BigDecimal.ZERO;" atSecond={0.9} size={24} />
        <CodeLine text="  }" atSecond={1.1} size={24} />
        <CodeLine text={'  return new BigDecimal("4.90");'} atSecond={1.3} size={24} />
      </div>
    </Card>
    <HandLine text="Break it on purpose." atSecond={3.6} top={430} color={colors.amber} size={56} />
    <HandLine text="Flip one comparison." atSecond={4.6} top={520} size={46} />
  </Scene>
);

// ---------- Scene 4: still green ----------
export const StillGreen: React.FC = () => (
  <Scene>
    <Card top={30} accent={colors.green}>
      <CardHeader text="$ ./mvnw test" />
      <div style={{ padding: '22px 28px' }}>
        <TerminalLine text="Tests run: 2, Failures: 0, Errors: 0" atSecond={0.8} />
        <TerminalLine text="BUILD SUCCESS" atSecond={1.6} color={colors.green} bold size={44} />
      </div>
    </Card>
    <HandLine text="Still green." atSecond={2.4} top={330} color={colors.green} size={80} />
  </Scene>
);

// ---------- Scene 5: the weak assertion ----------
export const WeakAssertion: React.FC = () => (
  <Scene>
    <Card top={10} accent={colors.amber}>
      <CardHeader text="DiscountServiceTest.java" />
      <div style={{ padding: '14px 0' }}>
        <CodeLine text={'var cost = service.shippingCost(new BigDecimal("20"));'} atSecond={0.6} size={24} />
        <CodeLine text="" atSecond={0.6} size={14} />
        <CodeLine kind="added" text="assertThat(cost).isNotNull();" atSecond={1.4} size={34} />
      </div>
    </Card>
    <Appear atSecond={3.0} style={{ position: 'absolute', left: 60, top: 270, width: 960, display: 'flex', gap: 30, justifyContent: 'center' }}>
      <div style={{ padding: '14px 30px', borderRadius: 20, border: `4px solid ${colors.green}`, fontFamily: monoFont, fontWeight: 700, fontSize: 34, color: colors.green, background: '#0f172a' }}>✓ line covered</div>
      <div style={{ padding: '14px 30px', borderRadius: 20, border: `4px solid ${colors.red}`, fontFamily: monoFont, fontWeight: 700, fontSize: 34, color: colors.red, background: '#0f172a' }}>✗ nothing checked</div>
    </Appear>
    <HandLine text="Coverage shows what ran." atSecond={5.0} top={420} size={50} />
    <HandLine text="Not what a test would catch." atSecond={7.6} top={510} color={colors.amber} size={50} />
    <HandLine text="Agents chase green and a number." atSecond={10.8} top={610} color={colors.muted} size={40} />
  </Scene>
);

// ---------- Scene 6: the idea of mutation testing ----------
export const MutationIdea: React.FC = () => (
  <Scene>
    <Appear atSecond={0.3} style={{ position: 'absolute', left: 130, top: 0, width: 820, boxSizing: 'border-box', padding: '18px 0', borderRadius: 22, border: `4px solid ${colors.cyan}`, background: '#0f172a', textAlign: 'center' }}>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: colors.white }}>1. Change the code a little</div>
      <div style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 30, color: colors.cyan }}>{'>='} becomes {'>'}  =  one mutant</div>
    </Appear>
    <Appear atSecond={3.6} style={{ position: 'absolute', left: 130, top: 150, width: 820, boxSizing: 'border-box', padding: '18px 0', borderRadius: 22, border: `4px solid ${colors.cyan}`, background: '#0f172a', textAlign: 'center' }}>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: colors.white }}>2. Run your tests</div>
    </Appear>
    <Appear atSecond={7.0} style={{ position: 'absolute', left: 60, top: 270, width: 460, boxSizing: 'border-box', padding: '22px 0', borderRadius: 22, border: `4px solid ${colors.green}`, background: colors.green, textAlign: 'center' }}>
      <div style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 36, color: colors.background }}>test red</div>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: colors.background }}>mutant killed</div>
    </Appear>
    <Appear atSecond={10.0} style={{ position: 'absolute', left: 560, top: 270, width: 460, boxSizing: 'border-box', padding: '22px 0', borderRadius: 22, border: `4px solid ${colors.red}`, background: colors.red, textAlign: 'center' }}>
      <div style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 36, color: colors.background }}>all green</div>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: colors.background }}>mutant survived</div>
    </Appear>
    <HandLine text="A survivor is a gap in your tests." atSecond={12.4} top={460} color={colors.amber} size={52} />
    <HandLine text="Mutation testing automates the check." atSecond={14.2} top={560} size={42} />
  </Scene>
);

// ---------- Scene 7: PIT ----------
export const PitResult: React.FC = () => (
  <Scene>
    <Appear atSecond={0.3} style={{ position: 'absolute', top: 0, left: 0, width: 1080, textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 56, color: colors.white }}>
      PIT <span style={{ color: colors.muted, fontSize: 36 }}>(Pitest)</span>
    </Appear>
    <Card top={80} accent={colors.cyan} atSecond={1.4}>
      <CardHeader text="mvn pitest:mutationCoverage" />
      <div style={{ padding: '16px 24px' }}>
        <TerminalLine text="Line Coverage: 5/5 (100%)" atSecond={3.0} color={colors.green} bold />
        <TerminalLine text="Generated 4 mutations, Killed 2 (50%)" atSecond={6.0} color={colors.red} bold />
        <TerminalLine text="SURVIVED line 14: changed conditional boundary" atSecond={9.0} color="#ff8a90" size={24} />
        <TerminalLine text="SURVIVED line 14: negated conditional" atSecond={10.2} color="#ff8a90" size={24} />
      </div>
    </Card>
    <HandLine text="Coverage 100%. Mutation score 50%." atSecond={11.6} top={430} color={colors.amber} size={50} />
    <HandLine text="Run PIT on the code your agent touched." atSecond={14.6} top={520} color={colors.cyan} size={44} />
    <HandLine text="Let the agent kill the survivors." atSecond={17.0} top={600} size={44} />
  </Scene>
);

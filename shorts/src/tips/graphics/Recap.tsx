import React from 'react';
import { spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 23 "All 5 Spring Boot Testing Mistakes on One Screen" (recap). No numbers except trap numbers and episode numbers.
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

// The five names, mistake lines and fix lines are fixed (they equal the intro cards of episodes 4, 7, 15, 17 and 21)
const TRAPS = [
  { name: 'The Golden Hammer', mistake: '@SpringBootTest for everything', fix: 'Slice the context', episode: 'ep. 4' },
  { name: 'The Context Tax', mistake: 'Every new configuration starts a context', fix: 'Share one base class', episode: 'ep. 7 · 9' },
  { name: 'The Production Parity Trap', mistake: 'Green on H2 · red on PostgreSQL', fix: 'Test against the real database', episode: 'ep. 21' },
  { name: 'The Phantom Commit', mistake: 'The test transaction hides the commit', fix: 'Know which thread runs your code', episode: 'ep. 15' },
  { name: 'The Green Lie', mistake: 'Full coverage · no test notices a bug', fix: 'Check it with mutation testing · PIT', episode: 'ep. 17' },
];

const TrapIcon: React.FC<{ number: number; disarmed: boolean; size?: number }> = ({ number, disarmed, size = 84 }) => {
  const color = disarmed ? colors.green : colors.red;
  return (
    <div style={{ width: size, height: size, borderRadius: size / 4, boxSizing: 'border-box', border: `4px solid ${color}`, background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: size * 0.42, color }}>
      {disarmed ? '✓' : `#${number}`}
    </div>
  );
};

// ---------- Scene 1: five armed traps ----------
export const FiveArmed: React.FC = () => (
  <Scene>
    <div style={{ position: 'absolute', left: 60, top: 60, width: 960, display: 'flex', justifyContent: 'space-between' }}>
      {TRAPS.map((trap, index) => (
        <Appear key={trap.name} atSecond={0.4 + index * 0.5}>
          <TrapIcon number={index + 1} disarmed={false} size={156} />
        </Appear>
      ))}
    </div>
    <HandLine text="One fix each." atSecond={3.4} top={300} color={colors.amber} size={64} />
  </Scene>
);

// ---------- Scenes 2-6: the field of traps, one more disarmed per scene ----------
const ROW_HEIGHT = 140;

const FieldOfTraps: React.FC<{ active: number }> = ({ active }) => {
  const frame = useCurrentFrame();
  const fixSecond = 2.4;
  const fixShown = frame >= fixSecond * FPS;
  return (
    <Scene>
      {TRAPS.map((trap, index) => {
        const rowNumber = index + 1;
        const isActive = rowNumber === active;
        const disarmed = rowNumber < active || (isActive && fixShown);
        const showFix = rowNumber < active || isActive;
        return (
          <div key={trap.name} style={{ position: 'absolute', left: 40, top: index * ROW_HEIGHT, width: 1000, height: ROW_HEIGHT - 12, boxSizing: 'border-box', borderRadius: 22, border: `4px solid ${isActive ? colors.cyan : 'transparent'}`, background: isActive ? '#0f172a' : 'transparent', display: 'flex', alignItems: 'center', gap: 24, padding: '0 24px' }}>
            <TrapIcon number={rowNumber} disarmed={disarmed} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 36, lineHeight: 1.15, color: colors.white }}>{trap.name}</div>
              <div style={{ fontFamily: headingFont, fontSize: 27, lineHeight: 1.25, color: colors.muted }}>{trap.mistake}</div>
              <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 27, lineHeight: 1.25, color: colors.green, height: 34 }}>
                {showFix ? (isActive ? <Appear atSecond={fixSecond}>{trap.fix}</Appear> : trap.fix) : ''}
              </div>
            </div>
            <div style={{ fontFamily: monoFont, fontSize: 24, color: colors.muted }}>{trap.episode}</div>
          </div>
        );
      })}
    </Scene>
  );
};

export const FieldOne: React.FC = () => <FieldOfTraps active={1} />;
export const FieldTwo: React.FC = () => <FieldOfTraps active={2} />;
export const FieldThree: React.FC = () => <FieldOfTraps active={3} />;
export const FieldFour: React.FC = () => <FieldOfTraps active={4} />;
export const FieldFive: React.FC = () => <FieldOfTraps active={5} />;

// ---------- Scene 7: north star ----------
export const NorthStar: React.FC = () => (
  <Scene>
    <Appear atSecond={0.4} style={{ position: 'absolute', left: 60, top: 0, width: 300, boxSizing: 'border-box', borderRadius: 24, border: `4px solid ${colors.border}`, background: '#0f172a', overflow: 'hidden', textAlign: 'center' }}>
      <div style={{ background: colors.red, padding: '10px 0', fontFamily: headingFont, fontWeight: 700, fontSize: 34, color: colors.background }}>Friday</div>
      <div style={{ padding: '22px 0', fontFamily: headingFont, fontWeight: 700, fontSize: 84, lineHeight: 1, color: colors.white }}>16:30</div>
    </Appear>
    <Appear atSecond={1.8} style={{ position: 'absolute', left: 400, top: 20, width: 620, boxSizing: 'border-box', padding: '20px 26px', borderRadius: 22, border: `4px solid ${colors.cyan}`, background: '#0f172a' }}>
      <div style={{ fontFamily: monoFont, fontSize: 24, color: colors.muted }}>Pull request</div>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: colors.cyan }}>Spring Boot upgrade</div>
    </Appear>
    <div style={{ position: 'absolute', left: 400, top: 160, width: 620, display: 'flex', justifyContent: 'space-between' }}>
      {TRAPS.map((trap, index) => (
        <Appear key={trap.name} atSecond={3.4 + index * 0.4}>
          <TrapIcon number={index + 1} disarmed size={100} />
        </Appear>
      ))}
    </div>
    <HandLine text="And still enjoy your weekend." atSecond={6.6} top={380} color={colors.amber} size={54} />
  </Scene>
);

// ---------- Scene 8: closing ----------
export const ClosingLine: React.FC = () => (
  <Scene>
    <HandLine text="You can delegate the typing," atSecond={0.4} top={40} size={66} />
    <Appear atSecond={2.2} style={{ position: 'absolute', left: 40, top: 190, width: 1000, textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 84, lineHeight: 1.1, color: colors.cyan }}>
      not the ownership.
    </Appear>
    <Appear atSecond={3.6} style={{ position: 'absolute', left: 40, top: 420, width: 1000, textAlign: 'center', fontFamily: headingFont, fontSize: 30, color: colors.muted }}>
      Agentic Testing for Spring Boot · link in the description
    </Appear>
  </Scene>
);

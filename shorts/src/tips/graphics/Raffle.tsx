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

// ---------- Scene 1: how the list is built ----------
const StepCard: React.FC<{ top: number; atSecond: number; title: string; note?: string; number: number }> = ({ top, atSecond, title, note, number }) => (
  <Card top={top} atSecond={atSecond} accent={colors.cyan}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 28, padding: '22px 28px' }}>
      <div style={{ width: 72, height: 72, borderRadius: 36, background: colors.cyan, color: '#0a0e16', fontFamily: headingFont, fontWeight: 700, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{number}</div>
      <div>
        <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 38, lineHeight: 1.2, color: colors.white }}>{title}</div>
        {note ? <div style={{ fontFamily: monoFont, fontSize: 24, marginTop: 6, color: colors.muted }}>{note}</div> : null}
      </div>
    </div>
  </Card>
);

const Arrow: React.FC<{ top: number; atSecond: number }> = ({ top, atSecond }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', left: 0, width: 1080, top, textAlign: 'center', fontFamily: headingFont, fontSize: 40, color: colors.muted }}>↓</Appear>
);

export const HowList: React.FC = () => (
  <Scene>
    <StepCard top={20} atSecond={0.4} number={1} title="All comments on the 23 shorts" note="YouTube Data API · until 24 December · 08:00 UTC" />
    <Arrow top={160} atSecond={1.6} />
    <StepCard top={215} atSecond={2.0} number={2} title="One entry per person per video" />
    <Arrow top={340} atSecond={3.2} />
    <StepCard top={395} atSecond={3.6} number={3} title="One random number picks the winner" />
    <HandLine text="No favorites. Just a random number." atSecond={5.2} top={560} color={colors.amber} size={50} />
  </Scene>
);

// ---------- Scene 2: more videos, more chances ----------
const Tickets: React.FC<{ count: number; atSecond: number; top: number; label: string }> = ({ count, atSecond, top, label }) => (
  <Card top={top} atSecond={atSecond} accent={colors.border}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '24px 28px' }}>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 34, color: colors.white, width: 360 }}>{label}</div>
      <div style={{ display: 'flex', gap: 14 }}>
        {Array.from({ length: count }).map((_, index) => (
          <Appear key={index} atSecond={atSecond + 0.4 + index * 0.35}>
            <div style={{ width: 84, height: 56, borderRadius: 12, background: colors.amber, color: '#0a0e16', fontFamily: monoFont, fontWeight: 700, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>entry</div>
          </Appear>
        ))}
      </div>
    </div>
  </Card>
);

export const MoreChances: React.FC = () => (
  <Scene>
    <Tickets top={30} atSecond={0.4} count={1} label="1 video" />
    <Tickets top={190} atSecond={2.0} count={3} label="3 videos" />
    <Tickets top={350} atSecond={4.2} count={5} label="5 videos" />
    <HandLine text="More videos commented, better chances." atSecond={6.4} top={540} color={colors.amber} size={52} />
  </Scene>
);

// ---------- Scene 3: claim your prize ----------
export const ClaimSteps: React.FC = () => (
  <Scene>
    <StepCard top={0} atSecond={0.4} number={1} title="Write to blog@rieckpil.de" />
    <StepCard top={150} atSecond={2.0} number={2} title="I reply with a unique code" note="ADVENT-XXXX" />
    <StepCard top={300} atSecond={4.0} number={3} title="Post the code as a reply below your winning comment" />
    <Card top={490} atSecond={6.0} accent={colors.green}>
      <div style={{ padding: '24px 28px', textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: colors.green }}>Channel confirmed · you get access</div>
    </Card>
  </Scene>
);

// ---------- Scene 4: live raffle ----------
export const LiveRaffle: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.65 + 0.35 * Math.sin((frame / FPS) * 4);
  return (
    <Scene>
      <Appear atSecond={0.3} style={{ position: 'absolute', left: 0, width: 1080, top: 120, textAlign: 'center' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 20, padding: '14px 36px', borderRadius: 60, background: '#fb2c3633', border: `4px solid ${colors.red}` }}>
          <span style={{ width: 28, height: 28, borderRadius: 14, background: colors.red, opacity: pulse }} />
          <span style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 50, color: colors.white }}>LIVE</span>
        </span>
      </Appear>
      <HandLine text="Fingers crossed!" atSecond={1.2} top={300} color={colors.amber} size={64} />
    </Scene>
  );
};

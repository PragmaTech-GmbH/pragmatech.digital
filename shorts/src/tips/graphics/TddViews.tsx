import React from 'react';
import { Img, spring, staticFile, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 14 "Should Your Agent Do TDD?".
// Sources: Kent Beck (Pragmatic Engineer, June 2025), Simon Willison (Agentic Engineering Patterns, red/green TDD),
// Birgitta Böckeler (martinfowler.com, "TDD in the agent loop").
// Böckeler: greenfield business logic, token figures are a rough proxy that overstates the cost. Round portraits of the three people.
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

const HandLine: React.FC<{ text: string; atSecond: number; top: number; color?: string; size?: number }> = ({ text, atSecond, top, color = colors.white, size = 52 }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', top, left: 40, width: 1000, textAlign: 'center', fontFamily: handFont, fontSize: size, lineHeight: 1.35, color }}>
    {text}
  </Appear>
);

const EXPERTS = [
  { monogram: 'KB', photo: 'episode-14/beck.webp', name: 'Kent Beck', verdict: 'Superpower', accent: colors.green },
  { monogram: 'SW', photo: 'episode-14/willison.webp', name: 'Simon Willison', verdict: 'Start with it', accent: colors.cyan },
  { monogram: 'BB', photo: 'episode-14/bockeler.webp', name: 'Birgitta Böckeler', verdict: 'No clear gain', accent: colors.amber },
];

// Photos: Kent Beck from kentbeck.com, Simon Willison from Substack, Birgitta Böckeler from martinfowler.com
const Portrait: React.FC<{ photo: string; accent: string; size: number }> = ({ photo, accent, size }) => (
  <Img src={staticFile(photo)} style={{ width: size, height: size, borderRadius: size / 2, objectFit: 'cover', border: `6px solid ${accent}`, boxSizing: 'border-box', boxShadow: `0 0 50px ${accent}66` }} />
);

// Round portrait of the current expert on top, the key points below
const ExpertView: React.FC<{ current: number; lines: { text: string; color?: string; atSecond: number }[]; note?: string }> = ({ current, lines, note }) => {
  return (
    <Scene>
      <Appear atSecond={0.1} style={{ position: 'absolute', top: 0, left: 0, width: 1080, display: 'flex', justifyContent: 'center' }}>
        <Portrait photo={EXPERTS[current].photo} accent={EXPERTS[current].accent} size={280} />
      </Appear>
      {lines.map((line, index) => (
        <HandLine key={line.text} text={line.text} atSecond={line.atSecond} top={330 + index * 100} color={line.color} size={48} />
      ))}
      {note && (
        <Appear atSecond={9} style={{ position: 'absolute', top: 680, left: 40, width: 1000, textAlign: 'center', fontFamily: monoFont, fontSize: 22, color: colors.muted }}>
          {note}
        </Appear>
      )}
    </Scene>
  );
};

export const TddQuestion: React.FC = () => (
  <Scene>
    <div style={{ position: 'absolute', top: 30, left: 0, width: 1080, display: 'flex', justifyContent: 'center', gap: 30 }}>
      {EXPERTS.map((expert, index) => (
        <Appear key={expert.monogram} atSecond={1.2 + index * 0.6}>
          <Portrait photo={expert.photo} accent={expert.accent} size={290} />
        </Appear>
      ))}
    </div>
    <HandLine text="Three experts, three answers." atSecond={3.2} top={380} color={colors.amber} size={54} />
  </Scene>
);

export const TddBeck: React.FC = () => (
  <ExpertView
    current={0}
    lines={[
      { text: 'Agents introduce regressions.', atSecond: 3, color: colors.red },
      { text: 'The tests catch them.', atSecond: 5.2, color: colors.green },
    ]}
  />
);

export const TddWillison: React.FC = () => (
  <ExpertView
    current={1}
    lines={[
      { text: '“Use red/green TDD.”', atSecond: 2.6, color: colors.amber },
      { text: 'The test fails first,', atSecond: 5.4 },
      { text: 'so it checks something.', atSecond: 6.6 },
    ]}
  />
);

export const TddBockeler: React.FC = () => (
  <ExpertView
    current={2}
    lines={[
      { text: 'Same code quality, same mutation score.', atSecond: 2.6 },
      { text: '3 to 8x the tokens.', atSecond: 6.6, color: colors.red },
      { text: 'She stopped asking for it.', atSecond: 9.6 },
    ]}
    note="Greenfield business logic. Token figures are a rough proxy."
  />
);

export const TddMyTake: React.FC = () => (
  <Scene>
    <Appear atSecond={1.2} style={{ position: 'absolute', top: 30, left: 170, width: 740, boxSizing: 'border-box', padding: '26px 0', borderRadius: 24, border: `4px solid ${colors.border}`, background: '#0f172a', textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: colors.white }}>
      TDD was built for humans
    </Appear>
    <HandLine text="Small steps keep us focused." atSecond={4.4} top={175} size={46} />
    <Appear atSecond={8} style={{ position: 'absolute', top: 290, left: 170, width: 740, boxSizing: 'border-box', padding: '26px 0', borderRadius: 24, border: `4px solid ${colors.cyan}`, background: '#0f172a', textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: colors.white }}>
      Testing skills tell the agent
      <div style={{ color: colors.cyan }}>what a good test is</div>
    </Appear>
    <HandLine text="So I usually skip TDD." atSecond={12} top={490} color={colors.amber} size={56} />
    <HandLine text="But I retry it. Models keep evolving." atSecond={15.5} top={600} color={colors.muted} size={44} />
  </Scene>
);

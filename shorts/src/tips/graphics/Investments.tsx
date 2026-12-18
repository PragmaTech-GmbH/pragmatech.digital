import React from 'react';
import { spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 13 "Top 5 Investments Before You Scale Agentic Coding".
// The five titles match reports/developer-productivity/data/investments.json (the guide of the lead bundle).
// No survey numbers on the slides.
const INVESTMENTS = ['Fast feedback', 'Tests you can trust', 'Testing conventions', 'Reproducible environments', 'Review and gates'];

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

const Box: React.FC<{ title: string; accent: string; top: number; atSecond: number }> = ({ title, accent, top, atSecond }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', top, left: 170, width: 740, boxSizing: 'border-box', padding: '28px 0', borderRadius: 24, border: `4px solid ${accent}`, background: '#0f172a', textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 44, color: colors.white }}>
    {title}
  </Appear>
);

export const Multiplier: React.FC = () => (
  <Scene>
    <HandLine text="It's Sunday. No code today." atSecond={0.2} top={0} color={colors.muted} size={46} />
    <Box title="your delivery system" accent={colors.cyan} top={100} atSecond={1.4} />
    <HandLine text="× coding agent" atSecond={2.2} top={235} color={colors.amber} size={60} />
    <Box title="more output" accent={colors.green} top={340} atSecond={3.0} />
    <Box title="more of its weak points" accent={colors.red} top={475} atSecond={3.8} />
    <HandLine text="So invest in five things first." atSecond={5.6} top={640} />
  </Scene>
);

// The same list on all five slides: done in grey, current one highlighted with its risk below
const Investment: React.FC<{ current: number; risk: string }> = ({ current, risk }) => (
  <Scene>
    {INVESTMENTS.map((title, index) => {
      const isCurrent = index === current;
      const isDone = index < current;
      return (
        <div key={title} style={{ position: 'absolute', top: index * 96, left: 70, width: 940, height: 82, boxSizing: 'border-box', borderRadius: 20, border: `4px solid ${isCurrent ? colors.amber : colors.border}`, background: isCurrent ? colors.amber : '#0f172a', boxShadow: isCurrent ? `0 0 50px ${colors.amber}77` : 'none', display: 'flex', alignItems: 'center', gap: 28, paddingLeft: 32, fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: isCurrent ? colors.background : isDone ? colors.white : colors.border }}>
          <span style={{ fontFamily: monoFont }}>{index + 1}</span>
          {title}
        </div>
      );
    })}
    <HandLine text={risk} atSecond={1.6} top={530} color={colors.red} size={46} />
  </Scene>
);

export const FastFeedback: React.FC = () => <Investment current={0} risk="Otherwise agents queue on one slow pipeline." />;
export const TrustedTests: React.FC = () => <Investment current={1} risk="Code and tests can agree, and both be wrong." />;
export const Conventions: React.FC = () => <Investment current={2} risk="Otherwise the agent copies any style it finds." />;
export const Environments: React.FC = () => <Investment current={3} risk="No verification with a shared test system." />;
export const ReviewGates: React.FC = () => <Investment current={4} risk="Or review is a bottleneck, or a formality." />;

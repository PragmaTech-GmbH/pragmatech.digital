import React from 'react';
import { spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 20 "The AI Productivity Paradox: More Pull Requests, Same Delivery". Sunday stat, no code.
// All numbers were checked on 2026-12-20 on the Faros pages:
//  2025: https://www.faros.ai/blog/ai-productivity-paradox-report-2025 (July 23, 2025): 10,000+ developers, 1,255 teams,
//        teams with high AI adoption: +21% tasks, +98% pull requests merged, +91% PR review time, no significant company-level impact.
//  2026: https://faros.ai/blog/key-takeaways-from-the-dora-report-2025 ("AI Engineering Report 2026: The Speed Trap", 22,000 developers):
//        median time in PR review +441% (compared to +91% in the 2025 dataset), 31% more PRs merged with no review at all.
const FAROS = {
  report2025: { name: 'AI Productivity Paradox Report 2025', developers: '10,000+ developers', mergedPrs: '+98%', tasks: '+21%', reviewTime: '+91%' },
  report2026: { name: 'AI Engineering Report 2026: The Speed Trap', developers: '22,000 developers', reviewTime: '+441%', noReview: '+31%' },
};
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

const SourceLine: React.FC<{ text: string; atSecond: number; top: number }> = ({ text, atSecond, top }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', top, left: 40, width: 1000, textAlign: 'center', fontFamily: monoFont, fontSize: 24, color: colors.muted }}>{text}</Appear>
);

const Kicker: React.FC<{ text: string; atSecond?: number; top?: number; color?: string }> = ({ text, atSecond = 0.3, top = 0, color = colors.muted }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', top, left: 40, width: 1000, textAlign: 'center', fontFamily: monoFont, fontWeight: 700, fontSize: 32, color, letterSpacing: 1 }}>{text}</Appear>
);

const BigNumber: React.FC<{ text: string; color: string; atSecond: number; top: number; size?: number }> = ({ text, color, atSecond, top, size = 260 }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', top, left: 0, width: 1080, textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: size, lineHeight: 1, color }}>{text}</Appear>
);

const HEADING: React.CSSProperties = { position: 'absolute', left: 0, width: 1080, textAlign: 'center', fontFamily: headingFont, fontWeight: 700, color: colors.white };

export const ParadoxIntro: React.FC = () => (
  <Scene>
    <Appear atSecond={0.3} style={{ ...HEADING, top: 30, fontSize: 64, lineHeight: 1.2 }}>The AI<br />Productivity Paradox</Appear>
    <Appear atSecond={1.2} style={{ position: 'absolute', top: 250, left: 0, width: 1080, textAlign: 'center', fontFamily: monoFont, fontSize: 34, color: colors.cyan }}>More pull requests · same delivery</Appear>
    <HandLine text="One stat instead." atSecond={2.6} top={380} color={colors.amber} size={58} />
  </Scene>
);

export const MorePullRequests: React.FC = () => (
  <Scene>
    <Kicker text="Teams with high AI adoption" top={0} />
    <BigNumber text={FAROS.report2025.mergedPrs} color={colors.green} atSecond={4.4} top={70} />
    <Appear atSecond={6.4} style={{ ...HEADING, top: 350, fontSize: 56 }}>more pull requests</Appear>
    <Appear atSecond={9.0} style={{ position: 'absolute', top: 450, left: 0, width: 1080, textAlign: 'center' }}>
      <span style={{ display: 'inline-block', padding: '10px 28px', borderRadius: 40, border: `3px solid ${colors.border}`, fontFamily: monoFont, fontSize: 32, color: colors.muted }}>{FAROS.report2025.tasks} tasks completed</span>
    </Appear>
    <SourceLine text={`Faros AI · ${FAROS.report2025.name} · ${FAROS.report2025.developers}`} atSecond={10} top={580} />
  </Scene>
);

export const ReviewTime: React.FC = () => (
  <Scene>
    <BigNumber text={FAROS.report2025.reviewTime} color={colors.red} atSecond={1.2} top={20} size={230} />
    <Appear atSecond={4.0} style={{ position: 'absolute', top: 290, left: 240, width: 600, display: 'flex', justifyContent: 'space-between' }}>
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <div key={index} style={{ width: 70, height: 30, borderRadius: 8, background: colors.cyan, opacity: 0.85 }} />
      ))}
    </Appear>
    <Appear atSecond={4.6} style={{ position: 'absolute', top: 335, left: 240, width: 600, height: 80, background: '#1e293b', clipPath: 'polygon(0 0, 100% 0, 58% 100%, 42% 100%)' }}><span /></Appear>
    <Appear atSecond={5.2} style={{ position: 'absolute', top: 350, left: 0, width: 1080, textAlign: 'center', fontFamily: monoFont, fontWeight: 700, fontSize: 28, color: colors.red }}>review</Appear>
    <Appear atSecond={5.6} style={{ position: 'absolute', top: 430, left: 505, width: 70, height: 30, borderRadius: 8, background: colors.cyan, opacity: 0.85 }}><span /></Appear>
    <Appear atSecond={7.6} style={{ position: 'absolute', top: 500, left: 150, width: 780, boxSizing: 'border-box', padding: '16px 0', borderRadius: 24, border: `4px solid ${colors.border}`, background: '#0f172a', textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 38, color: colors.white }}>
      Delivery at company level · <span style={{ color: colors.amber }}>flat</span>
    </Appear>
    <SourceLine text={`Faros AI · ${FAROS.report2025.name} · ${FAROS.report2025.developers}`} atSecond={8.4} top={630} />
  </Scene>
);

export const FollowUp2026: React.FC = () => (
  <Scene>
    <Appear atSecond={3.0} style={{ position: 'absolute', top: 0, left: 90, width: 900, height: 255, boxSizing: 'border-box', borderRadius: 26, border: `4px solid ${colors.red}`, background: '#0f172a', textAlign: 'center', paddingTop: 10 }}>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 130, lineHeight: 1.1, color: colors.red }}>{FAROS.report2026.reviewTime}</div>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 36, color: colors.white }}>median time in review</div>
      <div style={{ fontFamily: monoFont, fontSize: 24, color: colors.muted }}>the bottleneck</div>
    </Appear>
    <Appear atSecond={7.0} style={{ position: 'absolute', top: 275, left: 90, width: 900, height: 255, boxSizing: 'border-box', borderRadius: 26, border: `4px solid ${colors.border}`, background: '#0f172a', textAlign: 'center', paddingTop: 10 }}>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 130, lineHeight: 1.1, color: colors.red }}>{FAROS.report2026.noReview}</div>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 32, color: colors.white }}>pull requests merged with no review</div>
      <div style={{ fontFamily: monoFont, fontSize: 24, color: colors.muted }}>the formality</div>
    </Appear>
    <HandLine text="Bottleneck or formality." atSecond={11.0} top={555} color={colors.amber} size={50} />
    <SourceLine text={`Faros AI · ${FAROS.report2026.name}`} atSecond={12} top={650} />
  </Scene>
);

export const ParadoxTakeaway: React.FC = () => (
  <Scene>
    <HandLine text="Your agent speeds up the typing." atSecond={0.3} top={0} size={52} />
    <Appear atSecond={3.0} style={{ ...HEADING, top: 110, left: 60, width: 960, fontSize: 50, lineHeight: 1.25 }}>Not your pipeline.<br />Not your reviewers.</Appear>
    <Appear atSecond={6.0} style={{ position: 'absolute', top: 330, left: 140, width: 800, height: 84, boxSizing: 'border-box', borderRadius: 22, border: `4px solid ${colors.border}`, background: '#0f172a', display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px' }}>
      <span style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 32, color: colors.muted }}>1</span>
      <span style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 34, color: colors.muted }}>Fast feedback</span>
    </Appear>
    <Appear atSecond={8.0} style={{ position: 'absolute', top: 440, left: 140, width: 800, height: 120, boxSizing: 'border-box', borderRadius: 24, border: `4px solid ${colors.cyan}`, background: '#0f172a', display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px' }}>
      <span style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 70, color: colors.cyan }}>5</span>
      <span style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 38, lineHeight: 1.2, color: colors.white }}>Review capacity and automated gates</span>
    </Appear>
    <Appear atSecond={10.0} style={{ position: 'absolute', top: 600, left: 60, width: 960, textAlign: 'center', fontFamily: monoFont, fontSize: 24, color: colors.muted }}>From my free guide · Top 5 investments before you scale agentic coding</Appear>
  </Scene>
);

export const ReadinessBundle: React.FC = () => (
  <Scene>
    <Appear atSecond={0.3} style={{ position: 'absolute', top: 60, left: 110, width: 860, boxSizing: 'border-box', padding: '36px 0', borderRadius: 28, border: `4px solid ${colors.cyan}`, background: '#0f172a', textAlign: 'center', boxShadow: `0 0 60px ${colors.cyan}33` }}>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 54, color: colors.white }}>Free Agentic<br />Readiness Bundle</div>
      <div style={{ marginTop: 14, fontFamily: monoFont, fontSize: 30, color: colors.muted }}>3 free PDFs</div>
    </Appear>
    <HandLine text="Where to start." atSecond={1.6} top={400} color={colors.green} size={56} />
    <Appear atSecond={2.6} style={{ position: 'absolute', top: 520, left: 0, width: 1080, textAlign: 'center', fontFamily: monoFont, fontWeight: 700, fontSize: 30, color: colors.cyan }}>pragmatech.digital/lp/agentic-readiness-bundle</Appear>
  </Scene>
);

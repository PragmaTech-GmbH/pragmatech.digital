import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 7 "The Context Tax": two @SpringBootTest classes that differ only in one @MockitoBean.
// The values are EXAMPLE values for a mid-size Spring Boot app, not a measurement.
// (The tiny demo app "the-need-for-speed" measured 1.557 s + 0.375 s on 2026-12-07, too small for the story.)
export const contextTaxExample = {
  firstClass: 'OrderServiceIT',
  firstMockType: 'PaymentClient',
  firstMockField: 'payments',
  firstStartupSeconds: '8.412',
  firstProcessSeconds: '9.871',
  secondClass: 'OrderRefundIT',
  secondMockType: 'ShippingClient',
  secondMockField: 'shipping',
  secondStartupSeconds: '7.936',
  secondProcessSeconds: '18.957',
  // 8.412 + 7.936 = 16.348
  sumSeconds: '16.3',
};

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const useEntrance = (atSecond: number) => {
  const frame = useCurrentFrame();
  return spring({ frame: frame - atSecond * FPS, fps: FPS, config: { damping: 16 } });
};

const fadeUp = (progress: number): React.CSSProperties => ({
  opacity: progress,
  transform: `translateY(${(1 - progress) * 30}px)`,
});

// Intro: trap card and the line of the talk slide
export const TrapIntro: React.FC = () => {
  const card = useEntrance(0.3);
  const line = useEntrance(1.2);
  return (
    <div style={{ width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34 }}>
      <div
        style={{
          width: 520,
          height: 520,
          borderRadius: 28,
          overflow: 'hidden',
          border: `4px solid ${colors.amber}`,
          boxShadow: `0 0 70px ${colors.amber}55`,
          ...fadeUp(card),
        }}
      >
        <Img src={staticFile('episode-7/trap-card-2.png')} style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>
      <div style={{ width: 860, textAlign: 'center', fontFamily: handFont, fontSize: 46, lineHeight: 1.3, color: colors.white, ...fadeUp(line) }}>
        Every ApplicationContext you use for testing comes with a price.
      </div>
    </div>
  );
};

// Fixed layout of the two test scenes, so the cut from scene 1 to scene 2 reads as "spot the difference"
const CODE_TOP = 0;
const NOTE_TOP = 290;
const ROW_TOP = 400;

const CodeCard: React.FC<{ className: string; mockType: string; mockField: string; accent: string }> = ({ className, mockType, mockField, accent }) => {
  const entrance = useEntrance(0.2);
  const lines = [
    { text: '@SpringBootTest', color: colors.amber },
    { text: `class ${className} {`, color: colors.white },
    { text: `  @MockitoBean ${mockType} ${mockField};`, color: colors.white, highlight: true },
    { text: '}', color: colors.white },
  ];
  return (
    <div
      style={{
        position: 'absolute',
        top: CODE_TOP,
        left: 70,
        width: 940,
        boxSizing: 'border-box',
        padding: '28px 0',
        borderRadius: 24,
        border: `3px solid ${colors.border}`,
        background: '#0f172a',
        fontFamily: monoFont,
        fontSize: 36,
        lineHeight: 1.45,
        ...fadeUp(entrance),
      }}
    >
      {lines.map((line) => (
        <div
          key={line.text}
          style={{
            whiteSpace: 'pre',
            padding: '0 34px',
            color: line.highlight ? accent : line.color,
            fontWeight: line.highlight ? 700 : 400,
            background: line.highlight ? `${accent}26` : 'transparent',
            borderLeft: `8px solid ${line.highlight ? accent : 'transparent'}`,
          }}
        >
          {line.text}
        </div>
      ))}
    </div>
  );
};

// A started context: ring of dots that appear while it is built (same look as the cache in episode 5)
const ContextCircle: React.FC<{ progress: number; color: string; label: string; dimmed?: boolean; tag?: string; tagColor?: string; tagIn?: number }> = ({
  progress,
  color,
  label,
  dimmed = false,
  tag,
  tagColor = colors.red,
  tagIn = 0,
}) => {
  const dots: Array<[number, number]> = [];
  for (let index = 0; index < 8; index++) {
    const angle = (index / 8) * Math.PI * 2;
    dots.push([90 + Math.cos(angle) * 56, 90 + Math.sin(angle) * 56]);
  }
  for (let index = 0; index < 3; index++) {
    const angle = (index / 3) * Math.PI * 2 + 0.5;
    dots.push([90 + Math.cos(angle) * 22, 90 + Math.sin(angle) * 22]);
  }
  const shownColor = dimmed ? colors.muted : color;
  return (
    <div style={{ width: 250, display: 'flex', flexDirection: 'column', alignItems: 'center', }}>
      <svg style={{ opacity: dimmed ? 0.55 : 1 }} width="180" height="180" viewBox="0 0 180 180">
        <circle cx="90" cy="90" r="82" fill={`${shownColor}18`} stroke={shownColor} strokeWidth="5" opacity={interpolate(progress, [0, 0.15], [0, 1], clamp)} />
        {dots.map(([cx, cy], index) => {
          const visible = interpolate(progress, [0.1 + (index / dots.length) * 0.8, 0.2 + (index / dots.length) * 0.8], [0, 1], clamp);
          return <circle key={index} cx={cx} cy={cy} r={11 * visible} fill={index % 2 === 0 ? shownColor : colors.background} stroke={shownColor} strokeWidth="3" />;
        })}
      </svg>
      <div style={{ fontFamily: monoFont, fontWeight: 700, fontSize: 34, color: shownColor, marginTop: 10, opacity: interpolate(progress, [0, 0.3], [0, 1], clamp) * (dimmed ? 0.55 : 1) }}>
        {label}
      </div>
      <div style={{ height: 46, fontFamily: headingFont, fontWeight: 700, fontSize: 36, color: tagColor, opacity: tag ? tagIn : 0 }}>{tag ?? ''}</div>
    </div>
  );
};

const StatCard: React.FC<{ value: string; label: string; color: string; atSecond: number; width?: number; height?: number; labelSize?: number }> = ({
  value,
  label,
  color,
  atSecond,
  width = 400,
  height = 300,
  labelSize = 34,
}) => {
  const entrance = useEntrance(atSecond);
  return (
    <div
      style={{
        width,
        height,
        boxSizing: 'border-box',
        borderRadius: 24,
        background: colors.surface,
        border: `4px solid ${color}`,
        boxShadow: `0 0 40px ${color}44`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        ...fadeUp(entrance),
      }}
    >
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 110, lineHeight: 1, color }}>{value}</div>
      <div style={{ fontFamily: headingFont, fontWeight: 500, fontSize: labelSize, color: colors.text, marginTop: 16, textAlign: 'center', lineHeight: 1.2 }}>{label}</div>
    </div>
  );
};

const BUILD_SECONDS = 1.4;

// Scene: the existing test, one context, cached
export const FirstTest: React.FC = () => {
  const frame = useCurrentFrame();
  const second = frame / FPS;
  const build = interpolate(second, [1.2, 1.2 + BUILD_SECONDS], [0, 1], clamp);
  const ex = contextTaxExample;
  return (
    <div style={{ position: 'relative', width: 1080, height: 740 }}>
      <CodeCard className={ex.firstClass} mockType={ex.firstMockType} mockField={ex.firstMockField} accent={colors.cyan} />
      <div style={{ position: 'absolute', top: ROW_TOP, left: 70, width: 940, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ width: 520, display: 'flex', justifyContent: 'center' }}>
          <ContextCircle progress={build} color={colors.cyan} label="context #1" />
        </div>
        <StatCard value={`${Number(ex.firstStartupSeconds).toFixed(1)} s`} label="context startup" color={colors.cyan} atSecond={2.8} />
      </div>
    </div>
  );
};

// Hand-drawn note with an arrow up to the mock line
const DifferenceNote: React.FC<{ atSecond: number }> = ({ atSecond }) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame / FPS, [atSecond, atSecond + 0.6], [0, 1], clamp);
  const text = interpolate(frame / FPS, [atSecond + 0.3, atSecond + 0.7], [0, 1], clamp);
  return (
    <div style={{ position: 'absolute', top: NOTE_TOP - 70, left: 420, width: 560, height: 160 }}>
      <svg width="560" height="160" viewBox="0 0 560 160" style={{ position: 'absolute', left: 0, top: 0 }}>
        <path
          d="M 120 120 C 80 110, 60 80, 70 30"
          fill="none"
          stroke={colors.red}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="140"
          strokeDashoffset={140 * (1 - draw)}
        />
        <path d="M 52 50 L 70 24 L 88 50" fill="none" stroke={colors.red} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={draw > 0.9 ? 1 : 0} />
      </svg>
      <div style={{ position: 'absolute', left: 140, top: 88, fontFamily: handFont, fontSize: 42, color: colors.red, opacity: text, whiteSpace: 'nowrap' }}>
        the only difference
      </div>
    </div>
  );
};

// Scene: the agent's new test with one different mock, cache miss, context #2
export const AgentTest: React.FC = () => {
  const frame = useCurrentFrame();
  const second = frame / FPS;
  const missIn = interpolate(second, [2.4, 2.7], [0, 1], clamp);
  const build = interpolate(second, [2.8, 2.8 + BUILD_SECONDS], [0, 1], clamp);
  const ex = contextTaxExample;
  return (
    <div style={{ position: 'relative', width: 1080, height: 740 }}>
      <CodeCard className={ex.secondClass} mockType={ex.secondMockType} mockField={ex.secondMockField} accent={colors.red} />
      <DifferenceNote atSecond={1.2} />
      <div style={{ position: 'absolute', top: ROW_TOP, left: 70, width: 940, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ width: 520, display: 'flex', justifyContent: 'space-between' }}>
          <ContextCircle progress={1} color={colors.cyan} label="context #1" dimmed={missIn > 0} tag="cache miss" tagIn={missIn} />
          <ContextCircle progress={build} color={colors.red} label="context #2" />
        </div>
        <StatCard value={`${Number(ex.secondStartupSeconds).toFixed(1)} s`} label="second context startup" color={colors.red} atSecond={4.3} />
      </div>
    </div>
  );
};

// Scene: the build log with two context starts
export const BuildLog: React.FC = () => {
  const frame = useCurrentFrame();
  const second = frame / FPS;
  const terminal = useEntrance(0.2);
  const handIn = interpolate(second, [3.6, 4.0], [0, 1], clamp);
  const ex = contextTaxExample;
  const logLines = [
    { atSecond: 0.9, className: ex.firstClass, seconds: ex.firstStartupSeconds },
    { atSecond: 1.7, className: ex.secondClass, seconds: ex.secondStartupSeconds },
  ];
  return (
    <div style={{ width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30 }}>
      <div
        style={{
          width: 940,
          boxSizing: 'border-box',
          borderRadius: 24,
          border: `3px solid ${colors.border}`,
          background: '#0f172a',
          overflow: 'hidden',
          fontFamily: monoFont,
          ...fadeUp(terminal),
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '18px 28px', background: colors.surface }}>
          {[colors.red, colors.amber, colors.green].map((dotColor) => (
            <div key={dotColor} style={{ width: 20, height: 20, borderRadius: 10, background: dotColor }} />
          ))}
          <div style={{ marginLeft: 18, fontSize: 28, color: colors.muted }}>./mvnw verify</div>
        </div>
        <div style={{ padding: '22px 30px 26px', fontSize: 32, lineHeight: 1.45 }}>
          {logLines.map((line) => (
            <div key={line.className} style={{ marginTop: 12, opacity: second >= line.atSecond ? 1 : 0 }}>
              <div style={{ color: colors.muted, fontSize: 26 }}>INFO --- [main] ... {line.className}</div>
              <div style={{ color: colors.white, whiteSpace: 'pre' }}>
                Started {line.className} in <span style={{ color: colors.red, fontWeight: 700 }}>{line.seconds}</span> seconds
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ width: 940, display: 'flex', justifyContent: 'space-between' }}>
        <StatCard value="2" label="contexts for 2 test classes" color={colors.red} atSecond={2.4} width={455} height={210} labelSize={29} />
        <StatCard value={`${ex.sumSeconds} s`} label="spent on startup" color={colors.red} atSecond={2.9} width={455} height={210} />
      </div>
      <div style={{ fontFamily: handFont, fontSize: 50, color: colors.white, opacity: handIn }}>Same app. Started twice.</div>
    </div>
  );
};

// Scene: takeaway
export const TaxTakeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const second = frame / FPS;
  const lineOne = interpolate(second, [0.3, 0.7], [0, 1], clamp);
  const lineTwo = interpolate(second, [1.0, 1.4], [0, 1], clamp);
  const agents = interpolate(second, [2.2, 2.6], [0, 1], clamp);
  const teaser = interpolate(second, [3.2, 3.6], [0, 1], clamp);
  return (
    <div style={{ width: 1080, height: 740, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ fontFamily: handFont, fontSize: 64, lineHeight: 1.35, color: colors.white }}>
        <div style={{ opacity: lineOne }}>Every new mock combination</div>
        <div style={{ opacity: lineTwo }}>
          starts <span style={{ color: colors.red }}>one more context</span>.
        </div>
      </div>
      <div style={{ fontFamily: headingFont, fontWeight: 500, fontSize: 44, color: colors.text, marginTop: 70, opacity: agents }}>
        Agents add a new mock for every test class.
      </div>
      <div style={{ fontFamily: monoFont, fontSize: 26, color: colors.muted, marginTop: 50, opacity: teaser }}>
        How to detect and avoid it · coming up in Agentic Advent
      </div>
    </div>
  );
};

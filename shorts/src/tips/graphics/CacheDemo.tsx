import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';

// The Spring TestContext cache in 4 beats (values of the talk "The Need for Speed"):
// 1 first test builds a context, 2 same configuration is a hit, 3 other configuration builds another, 4 result.
export type CacheBeat = 1 | 2 | 3 | 4;

type TestRow = {
  name: string;
  hash: string;
  hashColor: string;
  label: string;
  labelColor: string;
  time: string;
  timeColor: string;
  // Second of the beat in which the time shows up
  timeAt: number;
};

const tests: TestRow[] = [
  { name: 'OrderIT', hash: '1815227913', hashColor: colors.cyan, label: 'MISS - build it', labelColor: colors.red, time: '3506 ms', timeColor: colors.red, timeAt: 3.4 },
  { name: 'PaymentIT', hash: '1815227913', hashColor: colors.cyan, label: 'HIT - reuse it', labelColor: colors.green, time: '406 ms', timeColor: colors.green, timeAt: 2.4 },
  { name: 'CheckoutIT', hash: '-874509312', hashColor: colors.amber, label: 'MISS - build another', labelColor: colors.amber, time: '4506 ms', timeColor: colors.red, timeAt: 3.6 },
];

const BUILD_START = 1.4;
const BUILD_SECONDS = 1.6;

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

// A started context: ring of dots, they appear one after the other while it is built
const Blob: React.FC<{ progress: number; color: string; pulse: number }> = ({ progress, color, pulse }) => {
  const dots: Array<[number, number]> = [];
  for (let index = 0; index < 8; index++) {
    const angle = (index / 8) * Math.PI * 2;
    dots.push([75 + Math.cos(angle) * 46, 75 + Math.sin(angle) * 46]);
  }
  for (let index = 0; index < 3; index++) {
    const angle = (index / 3) * Math.PI * 2 + 0.5;
    dots.push([75 + Math.cos(angle) * 18, 75 + Math.sin(angle) * 18]);
  }
  return (
    <svg width="150" height="150" viewBox="0 0 150 150" style={{ transform: `scale(${pulse})` }}>
      <circle cx="75" cy="75" r="68" fill={`${color}18`} stroke={color} strokeWidth="5" opacity={interpolate(progress, [0, 0.15], [0, 1], clamp)} />
      {dots.map(([cx, cy], index) => {
        const visible = interpolate(progress, [0.1 + (index / dots.length) * 0.8, 0.2 + (index / dots.length) * 0.8], [0, 1], clamp);
        return <circle key={index} cx={cx} cy={cy} r={9 * visible} fill={index % 2 === 0 ? color : colors.background} stroke={color} strokeWidth="3" />;
      })}
    </svg>
  );
};

export const CacheDemo: React.FC<{ beat: CacheBeat }> = ({ beat }) => {
  const frame = useCurrentFrame();
  const second = frame / FPS;

  const activeIndex = beat <= 3 ? beat - 1 : -1;

  const buildProgress = (startsInBeat: number) => {
    if (beat > startsInBeat) return 1;
    if (beat < startsInBeat) return 0;
    return interpolate(second, [BUILD_START, BUILD_START + BUILD_SECONDS], [0, 1], clamp);
  };
  const slotOneProgress = buildProgress(1);
  const slotTwoProgress = buildProgress(3);
  // Beat 2: the hit makes slot 1 pulse
  const pulseOne = beat === 2 ? 1 + 0.07 * Math.sin(Math.max(0, second - 1.6) * 9) * (second > 1.6 && second < 2.6 ? 1 : 0) : 1;

  const active = tests[activeIndex];
  const labelIn = interpolate(second, [0.9, 1.2], [0, 1], clamp);

  return (
    <div style={{ width: 960, marginLeft: 60, display: 'flex', flexDirection: 'column', gap: 10 }}>
      {tests.map((test, index) => {
        const isActive = index === activeIndex && second > 0.3;
        const isDone = index < activeIndex || beat === 4;
        const timeShown = isDone || (index === activeIndex && second >= test.timeAt);
        const timeIn = isDone ? 1 : interpolate(second, [test.timeAt, test.timeAt + 0.3], [0, 1], clamp);
        const reached = index <= activeIndex || beat === 4;
        return (
          <div
            key={test.name}
            style={{
              height: 108,
              boxSizing: 'border-box',
              padding: '10px 28px',
              borderRadius: 20,
              backgroundColor: colors.surface,
              border: `4px solid ${isActive ? colors.cyan : colors.border}`,
              boxShadow: isActive ? `0 0 40px ${colors.cyan}55` : 'none',
              opacity: reached ? 1 : 0.45,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 44, color: colors.white, lineHeight: 1.05 }}>{test.name}</div>
              <div style={{ fontFamily: monoFont, fontSize: 28, color: colors.muted }}>
                Unique Context Setup ID: <span style={{ color: test.hashColor, fontWeight: 700 }}>{test.hash}</span>
              </div>
            </div>
            <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 48, color: test.timeColor, opacity: timeShown ? timeIn : 0 }}>
              {test.time}
            </div>
          </div>
        );
      })}

      <div
        style={{
          height: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: monoFont,
          fontWeight: 700,
          fontSize: 36,
          color: beat === 4 ? colors.white : active?.labelColor,
          opacity: beat === 4 ? interpolate(second, [0.3, 0.7], [0, 1], clamp) : labelIn,
        }}
      >
        {beat === 4 ? '3 tests · 2 context starts' : `${beat === 2 ? '↓ ↑' : '↓'}  ${active.label}`}
      </div>

      <div
        style={{
          height: 306,
          boxSizing: 'border-box',
          borderRadius: 24,
          border: `4px solid ${colors.blue}`,
          backgroundColor: colors.background,
          padding: '14px 28px',
        }}
      >
        <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 38, color: colors.white, textAlign: 'center' }}>
          Spring TestContext Cache
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 8 }}>
          {[
            { hash: tests[0].hash, color: colors.cyan, progress: slotOneProgress, pulse: pulseOne },
            { hash: tests[2].hash, color: colors.amber, progress: slotTwoProgress, pulse: 1 },
          ].map((slot) => (
            <div key={slot.hash} style={{ width: 400, textAlign: 'center', opacity: interpolate(slot.progress, [0, 0.1], [0, 1], clamp) }}>
              <div style={{ fontFamily: monoFont, fontSize: 22, color: colors.muted }}>Unique Context Setup ID</div>
              <div style={{ fontFamily: monoFont, fontSize: 28, fontWeight: 700, color: slot.color }}>{slot.hash}</div>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <Blob progress={slot.progress} color={slot.color} pulse={slot.pulse} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

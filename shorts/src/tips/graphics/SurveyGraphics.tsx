import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';

// Graphics for the survey episode: "What 614 Developers Told Me About Spring Boot Testing & AI"
// Source of all numbers: PragmaTech-Spring-Boot-Testing-AI-Survey-2026.pdf

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

// Step 1 of a stat slide is the number and the claim, the press after it shows the chart
export const CHART_SECOND = 2.0;

type StatNumberProps = {
  value: number;
  suffix?: string;
  claim: string;
  color?: string;
  numberSize?: number;
};

// Big number that counts up, with a claim below
export const StatNumber: React.FC<StatNumberProps> = ({ value, suffix = '', claim, color = colors.cyan, numberSize = 200 }) => {
  const frame = useCurrentFrame();
  const progress = spring({ frame: frame - 0.2 * FPS, fps: FPS, config: { damping: 200 }, durationInFrames: 1.2 * FPS });
  const claimIn = interpolate(frame / FPS, [0.9, 1.4], [0, 1], clamp);

  return (
    <div style={{ width: 960, marginLeft: 60, textAlign: 'center' }}>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: numberSize, lineHeight: 1, color }}>
        {Math.round(value * progress)}
        {suffix}
      </div>
      <div style={{ fontFamily: headingFont, fontWeight: 500, fontSize: 44, lineHeight: 1.15, color: colors.white, opacity: claimIn, marginTop: 6 }}>
        {claim}
      </div>
    </div>
  );
};

type Segment = { pct: number; label: string; color: string };

// One horizontal bar with labelled segments. The shares are rounded, so they do not add up to 100.
export const StackedBar: React.FC<{ segments: Segment[]; atSecond?: number }> = ({ segments, atSecond = CHART_SECOND }) => {
  const frame = useCurrentFrame();
  const grow = spring({ frame: frame - atSecond * FPS, fps: FPS, config: { damping: 200 }, durationInFrames: 1.2 * FPS });

  return (
    <div style={{ width: 960, marginLeft: 60, marginTop: 36 }}>
      <div style={{ display: 'flex', height: 100, borderRadius: 20, overflow: 'hidden', width: `${grow * 100}%` }}>
        {segments.map((segment) => (
          <div
            key={segment.label}
            style={{
              flex: segment.pct,
              backgroundColor: segment.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: headingFont,
              fontWeight: 700,
              fontSize: 46,
              color: colors.background,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
            }}
          >
            {segment.pct}%
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', marginTop: 12, opacity: interpolate(grow, [0.6, 1], [0, 1], clamp) }}>
        {segments.map((segment) => (
          <div key={segment.label} style={{ flex: segment.pct, textAlign: 'center', fontFamily: monoFont, fontSize: 26, color: segment.color, padding: '0 6px' }}>
            {segment.label}
          </div>
        ))}
      </div>
    </div>
  );
};

// 10 x 10 dots, "filled" of them are coloured: 1 dot = 1 percent
export const DotGrid: React.FC<{ filled: number; color: string; atSecond?: number; dot?: number }> = ({
  filled,
  color,
  atSecond = CHART_SECOND,
  dot = 24,
}) => {
  const frame = useCurrentFrame();
  const second = frame / FPS;
  const gap = 9;

  return (
    <div style={{ width: 1080, display: 'flex', justifyContent: 'center', marginTop: 30 }}>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(10, ${dot}px)`, gap }}>
        {Array.from({ length: 100 }, (_, index) => {
          const isFilled = index < filled;
          const visible = !isFilled || second >= atSecond + index * 0.016;
          return (
            <div
              key={index}
              style={{
                width: dot,
                height: dot,
                borderRadius: dot,
                backgroundColor: isFilled && visible ? color : colors.surface,
                boxShadow: isFilled && visible ? `0 0 12px ${color}88` : 'none',
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export const SmallLine: React.FC<{ text: string; atSecond?: number }> = ({ text, atSecond = CHART_SECOND + 1.4 }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        width: 900,
        marginLeft: 90,
        marginTop: 26,
        textAlign: 'center',
        fontFamily: monoFont,
        fontSize: 30,
        color: colors.muted,
        opacity: interpolate(frame / FPS, [atSecond, atSecond + 0.4], [0, 1], clamp),
      }}
    >
      {text}
    </div>
  );
};

// Last slide: the pain moved from writing tests to trusting them
export const ShiftGraphic: React.FC = () => {
  const frame = useCurrentFrame();
  const second = frame / FPS;
  const first = interpolate(second, [0.2, 0.7], [0, 1], clamp);
  const arrow = interpolate(second, [1.0, 1.5], [0, 1], clamp);
  const last = spring({ frame: frame - 1.6 * FPS, fps: FPS, config: { damping: 14 } });

  return (
    <div style={{ width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
      <div
        style={{
          width: 760,
          padding: '30px 0',
          borderRadius: 26,
          textAlign: 'center',
          fontFamily: headingFont,
          fontWeight: 700,
          fontSize: 64,
          color: colors.muted,
          backgroundColor: colors.surface,
          border: `3px solid ${colors.border}`,
          opacity: first,
        }}
      >
        Writing tests
      </div>
      <div style={{ fontFamily: headingFont, fontSize: 110, lineHeight: 1, color: colors.cyan, opacity: arrow, transform: `translateY(${(1 - arrow) * -20}px)` }}>↓</div>
      <div
        style={{
          width: 760,
          padding: '30px 0',
          borderRadius: 26,
          textAlign: 'center',
          fontFamily: headingFont,
          fontWeight: 700,
          fontSize: 78,
          color: colors.white,
          backgroundColor: colors.surface,
          border: `4px solid ${colors.cyan}`,
          boxShadow: `0 0 60px ${colors.cyan}66`,
          opacity: interpolate(last, [0, 1], [0, 1]),
          transform: `scale(${0.9 + 0.1 * last})`,
        }}
      >
        Trusting them
      </div>
    </div>
  );
};

import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';

type GoalPart = { title: string; note: string; color: string; atSecond: number };

const parts: GoalPart[] = [
  { title: 'Comprehensive', note: 'your life insurance', color: colors.green, atSecond: 0.3 },
  { title: 'Blazing fast', note: 'feedback in seconds', color: colors.cyan, atSecond: 1.1 },
];

// The two parts of the goal as two cards. Used on the "one goal, two parts" slide.
export const GoalCard: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36 }}>
      {parts.map((part, index) => {
        const progress = spring({ frame: frame - part.atSecond * FPS, fps: FPS, config: { damping: 16 } });
        return (
          <div
            key={part.title}
            style={{
              width: 880,
              padding: '34px 48px',
              borderRadius: 30,
              border: `4px solid ${part.color}`,
              backgroundColor: colors.surface,
              boxShadow: `0 0 60px ${part.color}40`,
              opacity: interpolate(progress, [0, 1], [0, 1]),
              transform: `translateY(${(1 - progress) * 50}px) scale(${0.94 + 0.06 * progress})`,
            }}
          >
            <div style={{ fontFamily: monoFont, fontSize: 30, letterSpacing: 4, color: part.color }}>PART {index + 1}</div>
            <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 82, color: colors.white, lineHeight: 1.1 }}>
              {part.title}
            </div>
            <div style={{ fontFamily: monoFont, fontSize: 38, color: colors.muted, marginTop: 6 }}>{part.note}</div>
          </div>
        );
      })}
    </div>
  );
};

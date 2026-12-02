import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';

// Detail graphic: one rule with its ID, a code example and a short note
export type RuleCardProps = {
  // Example: "U9-H"
  id: string;
  // Max. 3 lines at 44px, approx. 60 characters
  rule: string;
  // Code lines, max. 3 lines with max. 36 characters
  code: string[];
  // Short red note below the code
  note: string;
};

export const RuleCard: React.FC<RuleCardProps> = ({ id, rule, code, note }) => {
  const frame = useCurrentFrame();
  const cardEntrance = spring({ frame: frame - 5, fps: FPS, config: { damping: 15 } });
  const codeEntrance = spring({ frame: frame - 1.4 * FPS, fps: FPS, config: { damping: 15 } });
  const noteEntrance = interpolate(frame, [3 * FPS, 3.4 * FPS], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: 940,
        marginLeft: 70,
        marginTop: 20,
        boxSizing: 'border-box',
        padding: '36px 40px',
        borderRadius: 30,
        border: `4px solid ${colors.cyan}`,
        background: colors.surface,
        opacity: cardEntrance,
        transform: `translateY(${(1 - cardEntrance) * 80}px)`,
      }}
    >
      <div
        style={{
          display: 'inline-block',
          fontFamily: monoFont,
          fontWeight: 700,
          fontSize: 38,
          color: colors.background,
          background: colors.cyan,
          borderRadius: 14,
          padding: '4px 20px',
        }}
      >
        [{id}]
      </div>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 46, lineHeight: 1.25, color: colors.white, marginTop: 24 }}>
        {rule}
      </div>
      <div
        style={{
          marginTop: 30,
          padding: '24px 28px',
          borderRadius: 20,
          background: colors.background,
          border: `2px solid ${colors.border}`,
          fontFamily: monoFont,
          fontSize: 29,
          lineHeight: 1.5,
          color: colors.green,
          whiteSpace: 'pre',
          opacity: codeEntrance,
          transform: `translateY(${(1 - codeEntrance) * 40}px)`,
        }}
      >
        {code.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
      <div
        style={{
          marginTop: 28,
          fontFamily: monoFont,
          fontWeight: 700,
          fontSize: 38,
          color: colors.red,
          opacity: noteEntrance,
        }}
      >
        ✗ {note}
      </div>
    </div>
  );
};

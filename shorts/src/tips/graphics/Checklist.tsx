import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont } from '../../theme';

// Payoff graphic: items get a check mark one after the other, max. 5 items
export type ChecklistProps = { items: string[]; secondsPerItem?: number };

export const Checklist: React.FC<ChecklistProps> = ({ items, secondsPerItem = 1 }) => {
  const frame = useCurrentFrame();

  return (
    <svg width={1080} height={740} viewBox="0 0 1080 740">
      {items.map((item, index) => {
        const itemStart = 12 + index * secondsPerItem * FPS;
        const entrance = spring({ frame: frame - itemStart, fps: FPS, config: { damping: 14 } });
        const checkProgress = interpolate(frame, [itemStart + 10, itemStart + 22], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <g key={item} opacity={entrance} transform={`translate(${80 + (1 - entrance) * -150} ${30 + index * 138})`}>
            <rect width={920} height={112} rx={26} fill={colors.surface} stroke={colors.border} strokeWidth={3} />
            <circle cx={70} cy={56} r={32} fill={colors.green} opacity={checkProgress} />
            <path
              d="M 54 57 l 12 13 l 22 -26"
              fill="none"
              stroke={colors.background}
              strokeWidth={9}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={60}
              strokeDashoffset={60 * (1 - checkProgress)}
            />
            <text x={138} y={72} fontFamily={headingFont} fontWeight={700} fontSize={44} fill={colors.white}>
              {item}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

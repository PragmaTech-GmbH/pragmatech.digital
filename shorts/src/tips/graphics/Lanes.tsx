import React from 'react';
import { spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';

// Solution graphic: isolated lanes that exist side by side, max. 3 lanes with max. 3 chips
export type LanesProps = {
  lanes: { title: string; subtitle: string; chips: string[] }[];
};

const LANE_HEIGHT = 216;
const LANE_SPACING = 244;
const LANE_COLORS = [colors.cyan, colors.green, colors.amber];

export const Lanes: React.FC<LanesProps> = ({ lanes }) => {
  const frame = useCurrentFrame();

  return (
    <svg width={1080} height={740} viewBox="0 0 1080 740">
      {lanes.map((lane, laneIndex) => {
        const laneStart = 15 + laneIndex * 50;
        const entrance = spring({ frame: frame - laneStart, fps: FPS, config: { damping: 15 } });
        const top = 20 + laneIndex * LANE_SPACING;
        const laneColor = LANE_COLORS[laneIndex % LANE_COLORS.length];
        return (
          <g key={lane.title} opacity={entrance} transform={`translate(${(1 - entrance) * 200} 0)`}>
            <rect x={80} y={top} width={920} height={LANE_HEIGHT} rx={28} fill={colors.surface} stroke={laneColor} strokeWidth={4} />
            <text x={120} y={top + 66} fontFamily={headingFont} fontWeight={700} fontSize={44} fill={colors.white}>
              {lane.title}
            </text>
            <text x={960} y={top + 64} textAnchor="end" fontFamily={monoFont} fontSize={28} fill={laneColor}>
              {lane.subtitle}
            </text>
            {lane.chips.map((chip, chipIndex) => {
              const chipEntrance = spring({ frame: frame - laneStart - 18 - chipIndex * 8, fps: FPS, config: { damping: 12 } });
              return (
                <g key={chip} opacity={chipEntrance} transform={`translate(${120 + chipIndex * 286} ${top + 108})`}>
                  <rect width={268} height={76} rx={16} fill={colors.background} stroke={colors.border} strokeWidth={3} />
                  <text x={134} y={48} textAnchor="middle" fontFamily={monoFont} fontWeight={700} fontSize={29} fill={colors.text}>
                    {chip}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
};

import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../theme';

const NODE_X = 90;
const NODE_WIDTH = 720;
const NODE_HEIGHT = 128;
const NODE_SPACING = 184;
const RETURN_X = 960;

const NODES = [
  { title: 'Coding agent', detail: 'e.g. Claude Code', color: colors.cyan, appearAt: 15 },
  { title: 'Fast tests', detail: 'feedback after each change', color: colors.green, appearAt: 75 },
  { title: 'Comprehensive suite', detail: 'checks behavior', color: colors.green, appearAt: 150 },
  { title: 'Ship with confidence', detail: 'Spring Boot app', color: colors.blue, appearAt: 260 },
];

const nodeCenterY = (index: number) => 20 + index * NODE_SPACING + NODE_HEIGHT / 2;

// Red failure signal goes from "Fast tests" and "Comprehensive suite" back to the agent
const returnPath = (fromIndex: number) =>
  `M ${NODE_X + NODE_WIDTH} ${nodeCenterY(fromIndex)} H ${RETURN_X} V ${nodeCenterY(0)} H ${NODE_X + NODE_WIDTH}`;

const ReturnLoop: React.FC<{ fromIndex: number; startAt: number; period: number }> = ({ fromIndex, startAt, period }) => {
  const frame = useCurrentFrame();
  if (frame < startAt) return null;
  const verticalLength = nodeCenterY(fromIndex) - nodeCenterY(0);
  const horizontalLength = RETURN_X - NODE_X - NODE_WIDTH;
  const totalLength = verticalLength + 2 * horizontalLength;
  const travelled = (((frame - startAt) % period) / period) * totalLength;
  const dotX =
    travelled < horizontalLength
      ? NODE_X + NODE_WIDTH + travelled
      : travelled < horizontalLength + verticalLength
        ? RETURN_X
        : RETURN_X - (travelled - horizontalLength - verticalLength);
  const dotY = nodeCenterY(fromIndex) - Math.min(verticalLength, Math.max(0, travelled - horizontalLength));
  const reveal = interpolate(frame, [startAt, startAt + 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <g opacity={reveal}>
      <path d={returnPath(fromIndex)} fill="none" stroke={colors.amber} strokeOpacity={0.55} strokeWidth={5} strokeDasharray="14 12" />
      <circle cx={dotX} cy={dotY} r={30} fill={colors.amber} opacity={0.25} />
      <circle cx={dotX} cy={dotY} r={16} fill={colors.amber} />
    </g>
  );
};

export const AgentSetup: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <svg width={1080} height={740} viewBox="0 0 1080 740">
      <ReturnLoop fromIndex={1} startAt={110} period={40} />
      <ReturnLoop fromIndex={2} startAt={200} period={90} />
      {NODES.map((node, index) => {
        const entrance = spring({ frame: frame - node.appearAt, fps: FPS, config: { damping: 15 } });
        const top = 20 + index * NODE_SPACING;
        return (
          <g key={node.title} opacity={entrance} transform={`translate(${(1 - entrance) * -120} 0)`}>
            {index > 0 && (
              <path
                d={`M ${NODE_X + NODE_WIDTH / 2} ${top - 50} v 38 m -14 -14 l 14 14 l 14 -14`}
                fill="none"
                stroke={colors.muted}
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            <rect x={NODE_X} y={top} width={NODE_WIDTH} height={NODE_HEIGHT} rx={26} fill={colors.surface} stroke={node.color} strokeWidth={4} />
            <text x={NODE_X + NODE_WIDTH / 2} y={top + 58} textAnchor="middle" fontFamily={headingFont} fontWeight={700} fontSize={46} fill={colors.white}>
              {node.title}
            </text>
            <text x={NODE_X + NODE_WIDTH / 2} y={top + 101} textAnchor="middle" fontFamily={monoFont} fontSize={28} fill={colors.muted}>
              {node.detail}
            </text>
          </g>
        );
      })}
      <text
        x={RETURN_X + 52}
        y={nodeCenterY(1)}
        textAnchor="middle"
        fontFamily={monoFont}
        fontWeight={700}
        fontSize={30}
        fill={colors.amber}
        opacity={interpolate(frame, [110, 125], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
        transform={`rotate(90 ${RETURN_X + 52} ${nodeCenterY(1)})`}
      >
        FEEDBACK
      </text>
    </svg>
  );
};

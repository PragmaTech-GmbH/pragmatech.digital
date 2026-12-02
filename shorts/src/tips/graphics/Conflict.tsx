import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';

// Problem graphic: several clients compete for one shared resource
export type ConflictProps = {
  clients: string[];
  resource: string;
  verdict: string;
};

const CLIENT_WIDTH = 300;
const CLIENT_GAP = 30;

export const Conflict: React.FC<ConflictProps> = ({ clients, resource, verdict }) => {
  const frame = useCurrentFrame();
  const rowWidth = clients.length * CLIENT_WIDTH + (clients.length - 1) * CLIENT_GAP;
  const clashFrame = 45 + clients.length * 25;
  const hasClashed = frame >= clashFrame;
  const shake = hasClashed ? interpolate(frame - clashFrame, [0, 25], [18, 0], { extrapolateRight: 'clamp' }) * Math.sin(frame * 2) : 0;
  const verdictEntrance = spring({ frame: frame - clashFrame - 8, fps: FPS, config: { damping: 12 } });

  return (
    <svg width={1080} height={740} viewBox="0 0 1080 740">
      {clients.map((client, index) => {
        const left = (1080 - rowWidth) / 2 + index * (CLIENT_WIDTH + CLIENT_GAP);
        const startX = left + CLIENT_WIDTH / 2;
        const entrance = spring({ frame: frame - 10 - index * 10, fps: FPS, config: { damping: 14 } });
        const connect = interpolate(frame, [45 + index * 25, 65 + index * 25], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <g key={client} opacity={entrance}>
            <rect x={left} y={60} width={CLIENT_WIDTH} height={150} rx={24} fill={colors.surface} stroke={colors.cyan} strokeWidth={4} />
            <text x={startX} y={122} textAnchor="middle" fontFamily={monoFont} fontSize={26} fill={colors.muted}>
              session {index + 1}
            </text>
            <text x={startX} y={170} textAnchor="middle" fontFamily={headingFont} fontWeight={700} fontSize={36} fill={colors.white}>
              {client}
            </text>
            <line
              x1={startX}
              y1={222}
              x2={startX + (540 - startX) * connect}
              y2={222 + 190 * connect}
              stroke={hasClashed ? colors.red : colors.cyan}
              strokeWidth={6}
              strokeDasharray="16 12"
              strokeDashoffset={-frame * 2}
            />
          </g>
        );
      })}
      <g transform={`translate(${shake} 0)`}>
        <rect x={210} y={420} width={660} height={140} rx={28} fill={colors.surface} stroke={hasClashed ? colors.red : colors.border} strokeWidth={6} />
        <text x={540} y={508} textAnchor="middle" fontFamily={monoFont} fontWeight={700} fontSize={52} fill={hasClashed ? colors.red : colors.white}>
          {resource}
        </text>
      </g>
      <text x={540} y={660} textAnchor="middle" fontFamily={headingFont} fontWeight={700} fontSize={50} fill={colors.red} opacity={verdictEntrance}>
        {verdict}
      </text>
    </svg>
  );
};

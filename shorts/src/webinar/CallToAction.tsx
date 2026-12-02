import React from 'react';
import { spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../theme';

const BADGES = [
  { label: 'LIVE ONLY - NO RECORDING', color: colors.red, appearAt: 25 },
  { label: 'MAX. 50 SEATS', color: colors.amber, appearAt: 45 },
];

// Starts at y=980 of the slide, below the date card of the Marp slide
export const CallToAction: React.FC = () => {
  const frame = useCurrentFrame();
  const buttonEntrance = spring({ frame: frame - 75, fps: FPS, config: { damping: 11 } });
  const buttonPulse = 1 + 0.025 * Math.sin((frame / FPS) * 2 * Math.PI);

  return (
    <svg width={1080} height={520} viewBox="0 0 1080 520">
      {BADGES.map((badge, index) => {
        const entrance = spring({ frame: frame - badge.appearAt, fps: FPS, config: { damping: 12 } });
        const blink = index === 0 ? 0.55 + 0.45 * Math.abs(Math.cos((frame / FPS) * Math.PI)) : 1;
        return (
          <g key={badge.label} opacity={entrance} transform={`translate(540 ${60 + index * 112}) scale(${0.7 + 0.3 * entrance})`}>
            <rect x={-350} y={-42} width={700} height={84} rx={42} fill="none" stroke={badge.color} strokeWidth={4} />
            <circle cx={-300} cy={0} r={13} fill={badge.color} opacity={blink} />
            <text x={22} y={12} textAnchor="middle" fontFamily={monoFont} fontWeight={700} fontSize={34} fill={colors.white}>
              {badge.label}
            </text>
          </g>
        );
      })}
      <g opacity={buttonEntrance} transform={`translate(540 345) scale(${buttonEntrance * buttonPulse})`}>
        <defs>
          <linearGradient id="accent" x1="0" x2="1">
            <stop offset="0" stopColor={colors.blue} />
            <stop offset="1" stopColor={colors.cyan} />
          </linearGradient>
        </defs>
        <rect x={-420} y={-68} width={840} height={136} rx={68} fill="url(#accent)" />
        <text y={19} textAnchor="middle" fontFamily={headingFont} fontWeight={700} fontSize={56} fill={colors.background}>
          Save your free seat
        </text>
      </g>
      <text x={540} y={485} textAnchor="middle" fontFamily={monoFont} fontWeight={700} fontSize={46} fill={colors.white} opacity={buttonEntrance}>
        pragmatech.digital
      </text>
    </svg>
  );
};

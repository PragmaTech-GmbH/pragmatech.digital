import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../theme';

// Illustrative race: no real build times, only the relation "short loop vs long loop"
const RACE_START = 20;
const SLOW_LOOP_FRAMES = 300;
const FAST_LOOP_FRAMES = 45;
const RADIUS = 150;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type LoopProps = { centerX: number; label: string; color: string; loopFrames: number; delay: number };

const Loop: React.FC<LoopProps> = ({ centerX, label, color, loopFrames, delay }) => {
  const frame = useCurrentFrame();
  const entrance = spring({ frame: frame - delay, fps: FPS, config: { damping: 14 } });
  const elapsed = Math.max(0, frame - RACE_START);
  const progress = (elapsed % loopFrames) / loopFrames;
  const finishedLoops = Math.floor(elapsed / loopFrames);
  const angle = progress * 2 * Math.PI - Math.PI / 2;
  const centerY = 270;
  const flash = finishedLoops > 0 ? interpolate(elapsed % loopFrames, [0, 12], [1, 0], { extrapolateRight: 'clamp' }) : 0;

  return (
    <g opacity={entrance} transform={`translate(0 ${(1 - entrance) * 80})`}>
      <circle cx={centerX} cy={centerY} r={RADIUS + 26 * flash} fill="none" stroke={color} strokeWidth={4} opacity={0.5 * flash} />
      <circle cx={centerX} cy={centerY} r={RADIUS} fill={colors.surface} stroke={colors.border} strokeWidth={22} />
      <circle
        cx={centerX}
        cy={centerY}
        r={RADIUS}
        fill="none"
        stroke={color}
        strokeWidth={22}
        strokeLinecap="round"
        strokeDasharray={`${progress * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
        transform={`rotate(-90 ${centerX} ${centerY})`}
      />
      <circle cx={centerX + RADIUS * Math.cos(angle)} cy={centerY + RADIUS * Math.sin(angle)} r={24} fill={colors.white} />
      <text x={centerX} y={centerY + 30} textAnchor="middle" fontFamily={headingFont} fontWeight={700} fontSize={110} fill={colors.white}>
        {finishedLoops}
      </text>
      <text x={centerX} y={centerY + 82} textAnchor="middle" fontFamily={monoFont} fontSize={28} fill={colors.muted}>
        {finishedLoops === 1 ? 'loop' : 'loops'}
      </text>
      <text x={centerX} y={centerY + 252} textAnchor="middle" fontFamily={monoFont} fontWeight={700} fontSize={36} fill={color}>
        {label}
      </text>
    </g>
  );
};

const STEPS = ['code', 'test', 'feedback', 'fix'];

export const LoopRace: React.FC = () => {
  const frame = useCurrentFrame();
  const activeStep = Math.floor(Math.max(0, frame - RACE_START) / (FAST_LOOP_FRAMES / STEPS.length)) % STEPS.length;

  return (
    <svg width={1080} height={740} viewBox="0 0 1080 740">
      <Loop centerX={300} label="SLOW SUITE" color={colors.red} loopFrames={SLOW_LOOP_FRAMES} delay={6} />
      <Loop centerX={780} label="FAST SUITE" color={colors.green} loopFrames={FAST_LOOP_FRAMES} delay={12} />
      {STEPS.map((step, index) => {
        const entrance = spring({ frame: frame - 24 - index * 5, fps: FPS });
        const isActive = index === activeStep;
        return (
          <g key={step} opacity={entrance} transform={`translate(${80 + index * 236} 600)`}>
            <rect width={212} height={84} rx={42} fill={isActive ? colors.cyan : colors.surface} stroke={colors.cyan} strokeWidth={3} />
            <text x={106} y={54} textAnchor="middle" fontFamily={monoFont} fontWeight={700} fontSize={32} fill={isActive ? colors.background : colors.text}>
              {step}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

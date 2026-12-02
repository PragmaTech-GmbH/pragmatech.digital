import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont } from '../../theme';

// Presenter step 1 shows the chest and the key, the press after it lets the key open the chest
export const KEY_FALL_SECOND = 1.8;

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const GOLD = '#fbbf24';

// The context cache as a golden key to blazing fast tests: the key falls into the lock,
// the lid lifts and the chest glows.
export const GoldenKeyChest: React.FC<{ atFrame?: number }> = ({ atFrame }) => {
  const currentFrame = useCurrentFrame();
  // atFrame pins the animation to one frame, used for the thumbnail still
  const frame = atFrame ?? currentFrame;
  const second = frame / FPS;

  const bob = Math.sin(second * 3) * 8;
  const fall = spring({ frame: frame - KEY_FALL_SECOND * FPS, fps: FPS, config: { damping: 14, stiffness: 90 } });
  // Key origin is the middle of its bow. 190 px shaft: the tip reaches the lock when the origin is at y 205.
  const keyY = interpolate(fall, [0, 1], [75 + bob, 205]);
  const wiggle = second > 2.5 ? Math.sin((second - 2.5) * 22) * 5 * interpolate(second, [2.5, 3.0], [1, 0], clamp) : 0;
  const keyOpacity = atFrame !== undefined ? 1 : interpolate(second, [3.1, 3.5], [1, 0], clamp);
  const labelOpacity = interpolate(second, [KEY_FALL_SECOND, KEY_FALL_SECOND + 0.4], [1, 0], clamp);

  const lift = spring({ frame: frame - 2.9 * FPS, fps: FPS, config: { damping: 12 } });
  const glow = interpolate(second, [2.9, 3.7], [0, 1], clamp);
  const textIn = interpolate(second, [3.5, 4.1], [0, 1], clamp);
  const rayTurn = second * 8;

  const rays = [];
  for (let index = 0; index < 14; index++) {
    const angle = (index / 14) * 360 + rayTurn;
    rays.push(
      <polygon
        key={index}
        points="0,0 -26,-420 26,-420"
        fill="url(#rayFade)"
        transform={`translate(540 395) rotate(${angle - 90 + 90})`}
        opacity={0.55 * glow}
      />,
    );
  }

  return (
    <svg width="1080" height="740" viewBox="0 0 1080 740" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fde047" />
          <stop offset="0.55" stopColor="#eab308" />
          <stop offset="1" stopColor="#a16207" />
        </linearGradient>
        <linearGradient id="rayFade" x1="0" y1="0" x2="0" y2="-1">
          <stop offset="0" stopColor="#fde68a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fde68a" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="glowBall" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff7c2" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
        <clipPath id="aboveBody">
          <rect x="0" y="0" width="1080" height="400" />
        </clipPath>
      </defs>

      {/* light from the open chest */}
      <g clipPath="url(#aboveBody)">{rays}</g>
      <ellipse cx="540" cy="392" rx={330 * glow} ry={150 * glow} fill="url(#glowBall)" />

      {/* chest body */}
      <g stroke="#4a2f0b" strokeWidth="8" strokeLinejoin="round">
        <rect x="330" y="385" width="420" height="190" rx="18" fill="#8b5a1b" />
        <rect x="395" y="385" width="26" height="190" fill="#6b4210" />
        <rect x="659" y="385" width="26" height="190" fill="#6b4210" />
        <rect x="498" y="385" width="84" height="76" rx="12" fill="url(#gold)" strokeWidth="6" />
        <circle cx="540" cy="412" r="9" fill="#4a2f0b" />
        <rect x="535" y="412" width="10" height="28" rx="4" fill="#4a2f0b" />
      </g>

      {/* lid: lifts when the chest opens */}
      <g
        transform={`translate(0 ${-lift * 78}) rotate(${-lift * 5} 330 385)`}
        stroke="#4a2f0b"
        strokeWidth="8"
        strokeLinejoin="round"
      >
        <path d="M 330 385 Q 330 270 540 270 Q 750 270 750 385 Z" fill="#a8701f" />
        <rect x="395" y="290" width="26" height="95" fill="#8b5a1b" strokeWidth="0" />
        <rect x="659" y="290" width="26" height="95" fill="#8b5a1b" strokeWidth="0" />
      </g>

      {/* the key */}
      <g transform={`translate(${540 + wiggle} ${keyY})`} opacity={keyOpacity}>
        <g stroke="#78350f" strokeWidth="5" strokeLinejoin="round">
          <circle cx="0" cy="0" r="44" fill="none" stroke="url(#gold)" strokeWidth="22" />
          <circle cx="0" cy="0" r="55" fill="none" stroke="#78350f" strokeWidth="4" />
          <circle cx="0" cy="0" r="33" fill="none" stroke="#78350f" strokeWidth="4" />
          <rect x="-11" y="44" width="22" height="146" rx="6" fill="url(#gold)" />
          <rect x="11" y="140" width="46" height="22" rx="5" fill="url(#gold)" />
          <rect x="11" y="106" width="32" height="20" rx="5" fill="url(#gold)" />
        </g>
      </g>
      <g opacity={labelOpacity}>
        <text x="610" y="80" fontFamily={headingFont} fontWeight="700" fontSize="58" fill={GOLD}>
          Context cache
        </text>
        <text x="610" y="130" fontFamily={headingFont} fontWeight="500" fontSize="40" fill={colors.muted}>
          the golden key
        </text>
      </g>

      {/* result */}
      <g opacity={textIn} transform={`translate(0 ${(1 - textIn) * 16})`}>
        <text x="540" y="672" textAnchor="middle" fontFamily={headingFont} fontWeight="700" fontSize="76" fill={GOLD}>
          ⚡ Blazing fast tests
        </text>
      </g>
    </svg>
  );
};

import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';

// Final slide of every tip: the social preview of the course, the prize and the call to comment
export const RaffleOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const imageEntrance = spring({ frame: frame - 5, fps: FPS, config: { damping: 14 } });
  const prizeEntrance = spring({ frame: frame - 30, fps: FPS, config: { damping: 11 } });
  const commentEntrance = spring({ frame: frame - 50, fps: FPS, config: { damping: 11 } });
  const pulse = 1 + 0.03 * Math.sin((frame / FPS) * 2 * Math.PI);
  const glow = interpolate(Math.sin((frame / FPS) * Math.PI), [-1, 1], [0.25, 0.6]);

  return (
    <div style={{ width: 1080, height: 740, position: 'relative' }}>
      <Img
        src={staticFile('course-preview.png')}
        style={{
          position: 'absolute',
          left: 60,
          top: 10,
          width: 960,
          borderRadius: 30,
          border: `5px solid ${colors.amber}`,
          boxSizing: 'border-box',
          boxShadow: `0 0 90px rgba(237, 178, 0, ${glow})`,
          opacity: imageEntrance,
          transform: `translateY(${(1 - imageEntrance) * 80}px) scale(${0.94 + 0.06 * imageEntrance})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 540,
          display: 'flex',
          justifyContent: 'center',
          opacity: prizeEntrance,
          transform: `scale(${prizeEntrance})`,
        }}
      >
        <div
          style={{
            fontFamily: monoFont,
            fontWeight: 700,
            fontSize: 44,
            letterSpacing: 3,
            color: colors.background,
            background: colors.amber,
            borderRadius: 999,
            padding: '14px 48px',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.5)',
          }}
        >
          WIN: BUNDLE EDITION
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 640,
          display: 'flex',
          justifyContent: 'center',
          opacity: commentEntrance,
          transform: `scale(${commentEntrance * pulse})`,
        }}
      >
        <div
          style={{
            fontFamily: headingFont,
            fontWeight: 700,
            fontSize: 52,
            color: colors.background,
            background: `linear-gradient(90deg, ${colors.blue}, ${colors.cyan})`,
            borderRadius: 999,
            padding: '20px 60px',
          }}
        >
          Comment below to join
        </div>
      </div>
    </div>
  );
};

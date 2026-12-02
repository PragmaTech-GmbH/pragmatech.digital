import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';

// Opening scene: the door of the day swings open
const DOOR_WIDTH = 520;
const DOOR_HEIGHT = 610;
const OPEN_AT_FRAME = 3 * FPS;
const SPARKS = Array.from({ length: 14 }, (_, index) => index);

export const AdventDoor: React.FC<{ day: number }> = ({ day }) => {
  const frame = useCurrentFrame();
  const openProgress = spring({ frame: frame - OPEN_AT_FRAME, fps: FPS, config: { damping: 18 }, durationInFrames: 45 });
  // Short knock before the door opens
  const wiggle =
    interpolate(frame, [OPEN_AT_FRAME - 30, OPEN_AT_FRAME - 15, OPEN_AT_FRAME], [0, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) * Math.sin(frame * 1.6);
  const paddedDay = String(day).padStart(2, '0');

  return (
    <div style={{ width: 1080, height: 740, position: 'relative' }}>
      {SPARKS.map((spark) => {
        const angle = (spark / SPARKS.length) * 2 * Math.PI;
        const distance = 250 + openProgress * (140 + (spark % 3) * 45);
        return (
          <div
            key={spark}
            style={{
              position: 'absolute',
              left: 540 + Math.cos(angle) * distance - 8,
              top: 340 + Math.sin(angle) * distance * 0.64 - 8,
              width: 16,
              height: 16,
              transform: 'rotate(45deg)',
              background: spark % 2 ? colors.amber : colors.cyan,
              opacity: openProgress * (0.5 + 0.5 * Math.abs(Math.sin(frame / 12 + spark))),
            }}
          />
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: (1080 - DOOR_WIDTH) / 2,
          top: 10,
          width: DOOR_WIDTH,
          height: DOOR_HEIGHT,
          perspective: 4000,
        }}
      >
        {/* Room behind the door */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '260px 260px 24px 24px',
            background: `radial-gradient(circle at 50% 55%, ${colors.amber}, #7c4a03 55%, #1c1204)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: colors.white,
          }}
        >
          <div style={{ fontFamily: monoFont, fontSize: 54, fontWeight: 700 }}>TIP</div>
          <div style={{ fontFamily: headingFont, fontSize: 230, fontWeight: 700, lineHeight: 1 }}>{paddedDay}</div>
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '260px 260px 24px 24px',
            background: `linear-gradient(160deg, #24354f, ${colors.surface} 60%, #131c2e)`,
            border: `8px solid ${colors.cyan}`,
            boxSizing: 'border-box',
            transformOrigin: 'left center',
            transform: `rotateY(${-76 * openProgress + wiggle * 4}deg)`,
            backfaceVisibility: 'hidden',
            boxShadow: `0 0 70px rgba(34, 208, 235, 0.25)`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 34,
              borderRadius: '220px 220px 14px 14px',
              border: `3px solid ${colors.border}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: colors.white,
            }}
          >
            <div style={{ fontFamily: headingFont, fontSize: 300, fontWeight: 700, lineHeight: 1 }}>{day}</div>
            <div style={{ fontFamily: monoFont, fontSize: 46, letterSpacing: 8, color: colors.cyan }}>DECEMBER</div>
          </div>
          <div
            style={{
              position: 'absolute',
              right: 52,
              top: DOOR_HEIGHT * 0.58,
              width: 40,
              height: 40,
              borderRadius: 20,
              background: colors.amber,
            }}
          />
        </div>
      </div>
    </div>
  );
};

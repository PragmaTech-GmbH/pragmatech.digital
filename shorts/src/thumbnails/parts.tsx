import React from 'react';
import { random } from 'remotion';
import { colors, headingFont, monoFont } from '../theme';

export const gradientText: React.CSSProperties = {
  background: `linear-gradient(90deg, ${colors.blue}, ${colors.cyan})`,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

export const centered: React.CSSProperties = { position: 'absolute', left: 0, right: 0, textAlign: 'center' };

// ---------- Green tinsel along a cubic bezier curve ----------
export type Point = [number, number];
export type Curve = [Point, Point, Point, Point];

const pointOnCurve = ([start, firstControl, secondControl, end]: Curve, progress: number): Point => {
  const inverse = 1 - progress;
  const weights = [inverse ** 3, 3 * inverse ** 2 * progress, 3 * inverse * progress ** 2, progress ** 3];
  return [0, 1].map((axis) =>
    [start, firstControl, secondControl, end].reduce((sum, point, index) => sum + weights[index] * point[axis], 0),
  ) as Point;
};

const TINSEL_GREENS = ['#0b6b34', '#0f8a43', '#17a653', '#2fd47a', '#a7f3c8'];
const BAUBLE_COLORS = [colors.red, colors.amber, '#f8fafc'];

type TinselProps = { curves: Curve[]; thickness?: number; baubleEvery?: number };

export const Tinsel: React.FC<TinselProps> = ({ curves, thickness = 34, baubleEvery = 38 }) => (
  <svg width={1080} height={1920} style={{ position: 'absolute', top: 0, left: 0, overflow: 'visible' }}>
    {curves.map((curve, curveIndex) => {
      const samples = Array.from({ length: 150 }, (_, index) => pointOnCurve(curve, index / 149));
      return (
        <g key={curveIndex}>
          {samples.map(([x, y], sampleIndex) =>
            Array.from({ length: 6 }, (_, needle) => {
              const seed = `${curveIndex}-${sampleIndex}-${needle}`;
              const angle = random(`angle-${seed}`) * 2 * Math.PI;
              const length = thickness * (0.45 + random(`length-${seed}`) * 0.75);
              return (
                <line
                  key={seed}
                  x1={x}
                  y1={y}
                  x2={x + Math.cos(angle) * length}
                  y2={y + Math.sin(angle) * length}
                  stroke={TINSEL_GREENS[Math.floor(random(`color-${seed}`) * TINSEL_GREENS.length)]}
                  strokeWidth={2.6}
                  strokeLinecap="round"
                />
              );
            }),
          )}
          {samples
            .filter((_, index) => index % baubleEvery === Math.floor(baubleEvery / 2))
            .map(([x, y], baubleIndex) => (
              <g key={baubleIndex}>
                <circle cx={x} cy={y + 8} r={19} fill={BAUBLE_COLORS[(baubleIndex + curveIndex) % BAUBLE_COLORS.length]} />
                <circle cx={x - 6} cy={y + 2} r={5} fill="#ffffff" opacity={0.75} />
              </g>
            ))}
        </g>
      );
    })}
  </svg>
);

// ---------- Advent door ----------
export const MiniDoor: React.FC<{ day: number; width: number; height: number }> = ({ day, width, height }) => (
  <div
    style={{
      width,
      height,
      boxSizing: 'border-box',
      borderRadius: `${width / 2}px ${width / 2}px 20px 20px`,
      background: 'linear-gradient(160deg, #8f1d24, #6b1218 60%, #4a0b10)',
      border: `8px solid ${colors.amber}`,
      boxShadow: '0 0 80px rgba(237, 178, 0, 0.45)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      color: colors.white,
    }}
  >
    <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: height * 0.46, lineHeight: 1 }}>{day}</div>
    <div style={{ fontFamily: monoFont, fontWeight: 700, fontSize: width * 0.095, letterSpacing: 6, color: '#fde68a' }}>
      DECEMBER
    </div>
    <div
      style={{
        position: 'absolute',
        right: width * 0.08,
        top: height * 0.6,
        width: width * 0.07,
        height: width * 0.07,
        borderRadius: '50%',
        background: colors.amber,
      }}
    />
  </div>
);


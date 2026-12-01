import React from 'react';
import { spring, useCurrentFrame } from 'remotion';
import { FPS, colors, monoFont } from '../../theme';

// How-to graphic: a terminal that types commands and shows output
export type TerminalLine = {
  text: string;
  // "command" lines are typed, all other lines appear at once
  kind: 'command' | 'comment' | 'success' | 'pending';
  atSecond: number;
};

export type TerminalProps = { title: string; lines: TerminalLine[] };

const TYPING_CHARS_PER_FRAME = 1.4;
const LINE_COLORS = { command: colors.white, comment: colors.muted, success: colors.green, pending: colors.amber };

// Max. 34 characters per line fit into the window
export const Terminal: React.FC<TerminalProps> = ({ title, lines }) => {
  const frame = useCurrentFrame();
  const entrance = spring({ frame: frame - 5, fps: FPS, config: { damping: 15 } });

  return (
    <div
      style={{
        width: 940,
        height: 700,
        marginLeft: 70,
        marginTop: 20,
        borderRadius: 28,
        border: `3px solid ${colors.border}`,
        background: '#0f172a',
        overflow: 'hidden',
        opacity: entrance,
        transform: `translateY(${(1 - entrance) * 80}px)`,
        fontFamily: monoFont,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '22px 28px', background: colors.surface }}>
        {[colors.red, colors.amber, colors.green].map((dotColor) => (
          <div key={dotColor} style={{ width: 22, height: 22, borderRadius: 11, background: dotColor }} />
        ))}
        <div style={{ marginLeft: 20, fontSize: 28, color: colors.muted }}>{title}</div>
      </div>
      <div style={{ padding: '30px 34px', fontSize: 40, lineHeight: 1.5 }}>
        {lines.map((line) => {
          const lineFrame = frame - line.atSecond * FPS;
          if (lineFrame < 0) return null;
          const isCommand = line.kind === 'command';
          const visibleText = isCommand ? line.text.slice(0, Math.floor(lineFrame * TYPING_CHARS_PER_FRAME)) : line.text;
          return (
            <div key={line.text} style={{ color: LINE_COLORS[line.kind], whiteSpace: 'pre', marginTop: isCommand ? 28 : 6 }}>
              {isCommand && <span style={{ color: colors.cyan }}>$ </span>}
              {visibleText}
            </div>
          );
        })}
      </div>
    </div>
  );
};

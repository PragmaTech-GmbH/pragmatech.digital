import React from 'react';
import { spring, useCurrentFrame } from 'remotion';
import { FPS, colors, monoFont } from '../../theme';

// How-to graphic: a terminal that types commands and shows output or a file tree
export type TerminalLine = {
  text: string;
  // "command" lines are typed after the prompt, all other lines appear at once
  kind: 'command' | 'comment' | 'success' | 'pending' | 'error' | 'plain';
  atSecond: number;
};

export type TerminalProps = {
  title: string;
  lines: TerminalLine[];
  // Default "$". Use ">" for a prompt of a coding agent.
  prompt?: string;
  // Default 40. At 40, max. 34 characters fit into a line, at 34 max. 40.
  fontSize?: number;
};

const TYPING_CHARS_PER_FRAME = 1.4;
const LINE_COLORS = {
  command: colors.white,
  comment: colors.muted,
  success: colors.green,
  pending: colors.amber,
  error: colors.red,
  plain: colors.white,
};

export const Terminal: React.FC<TerminalProps> = ({ title, lines, prompt = '$', fontSize = 40 }) => {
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
      <div style={{ padding: '30px 34px', fontSize, lineHeight: 1.5 }}>
        {lines.map((line) => {
          const lineFrame = frame - line.atSecond * FPS;
          if (lineFrame < 0) return null;
          const isCommand = line.kind === 'command';
          const visibleText = isCommand ? line.text.slice(0, Math.floor(lineFrame * TYPING_CHARS_PER_FRAME)) : line.text;
          return (
            <div key={line.text} style={{ color: LINE_COLORS[line.kind], whiteSpace: 'pre', marginTop: isCommand ? 28 : 6 }}>
              {isCommand && <span style={{ color: colors.cyan }}>{prompt} </span>}
              {visibleText}
            </div>
          );
        })}
      </div>
    </div>
  );
};

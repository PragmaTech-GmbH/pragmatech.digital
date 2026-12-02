import React from 'react';
import { Freeze, Html5Video, staticFile, useCurrentFrame } from 'remotion';
import { FPS, colors } from '../../theme';

type SiteClipProps = {
  // File in public/videos/, copied from static/videos/ of the website
  file: string;
  // Length of the clip in seconds
  clipSeconds: number;
  // true: the clip starts again after the end. false: the last frame stays.
  loop?: boolean;
  // Colour of the frame around the clip
  accent?: string;
};

// An animation of the landing page (1200x674) shown at 960 px width
export const SiteClip: React.FC<SiteClipProps> = ({ file, clipSeconds, loop = false, accent = colors.cyan }) => {
  const frame = useCurrentFrame();
  const lastFrame = Math.round(clipSeconds * FPS) - 1;

  return (
    <div
      style={{
        marginLeft: 60,
        width: 960,
        height: 540,
        borderRadius: 28,
        overflow: 'hidden',
        border: `4px solid ${accent}`,
        boxSizing: 'border-box',
        boxShadow: `0 0 70px ${accent}44`,
        backgroundColor: colors.background,
      }}
    >
      <Freeze frame={lastFrame} active={!loop && frame >= lastFrame}>
        <Html5Video src={staticFile(`videos/${file}`)} loop={loop} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Freeze>
    </div>
  );
};

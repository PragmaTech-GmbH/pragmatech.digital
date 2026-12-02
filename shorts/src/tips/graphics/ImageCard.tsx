import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { FPS, colors } from '../../theme';

type ImageCardProps = {
  // File in public/, with a white background
  src: string;
  // Width of the white card in px, the height follows the image
  width?: number;
  // Delay of the pop-in animation in seconds
  atSecond?: number;
  // Colour of the glow around the card
  accent?: string;
};

// A picture with a white background (for example a hand-drawn sketch) as a card on the dark slide
export const ImageCard: React.FC<ImageCardProps> = ({ src, width = 960, atSecond = 0.3, accent = colors.cyan }) => {
  const frame = useCurrentFrame();
  const progress = spring({ frame: frame - atSecond * FPS, fps: FPS, config: { damping: 16 } });

  return (
    <div style={{ width: 1080, display: 'flex', justifyContent: 'center' }}>
      <div
        style={{
          width,
          padding: 20,
          boxSizing: 'border-box',
          borderRadius: 28,
          backgroundColor: colors.white,
          border: `4px solid ${accent}`,
          boxShadow: `0 0 70px ${accent}55`,
          opacity: interpolate(progress, [0, 1], [0, 1]),
          transform: `translateY(${(1 - progress) * 40}px) scale(${0.95 + 0.05 * progress})`,
        }}
      >
        <Img src={staticFile(src)} style={{ width: '100%', display: 'block' }} />
      </div>
    </div>
  );
};

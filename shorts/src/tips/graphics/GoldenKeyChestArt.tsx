import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FPS, colors } from '../../theme';
import { GoldenKeyChest } from './GoldenKeyChest';

// Still image of the open chest (3:2) as the picture of the episode 5 thumbnail
export const GoldenKeyChestArt: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 55%, #1e293b 0%, ${colors.background} 75%)`,
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <GoldenKeyChest atFrame={Math.round(4.6 * FPS)} />
  </AbsoluteFill>
);

import React from 'react';
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { FPS, colors } from './theme';

const FADE_FRAMES = 10;
// First pixel row of the animation zone that the Marp slides keep empty
export const GRAPHIC_TOP = 640;

export type SceneDefinition = {
  seconds: number;
  graphic?: React.ReactNode;
  graphicTop?: number;
  // Presenter mode only: the animation stops at these seconds, each arrow key press shows the next step.
  // After the last step, the next press goes to the next slide. The MP4 ignores them.
  pauses?: number[];
  // Presenter mode only: the animation starts at this second, for example to skip an idle intro
  presenterStartSecond?: number;
};

export type ShortDefinition = {
  // Must match the file name of the Marp deck in decks/
  id: string;
  // One entry per Marp slide, in the same order
  scenes: SceneDefinition[];
};

export const totalFrames = (short: ShortDefinition) =>
  short.scenes.reduce((sum, scene) => sum + scene.seconds * FPS, 0);

export const slidePath = (shortId: string, sceneIndex: number) =>
  `slides/${shortId}/slide.${String(sceneIndex + 1).padStart(3, '0')}.png`;

type SceneProps = {
  slide: string;
  scene: SceneDefinition;
  durationInFrames: number;
  isFirst: boolean;
  isLast: boolean;
};

export const Scene: React.FC<SceneProps> = ({ slide, scene, durationInFrames, isFirst, isLast }) => {
  const frame = useCurrentFrame();
  // No fade-in on the first scene: frame 0 must show the hook
  const fadeIn = isFirst ? 1 : interpolate(frame, [0, FADE_FRAMES], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = isLast
    ? 1
    : interpolate(frame, [durationInFrames - FADE_FRAMES, durationInFrames], [1, 0], { extrapolateLeft: 'clamp' });
  const zoom = isFirst ? 1 : 0.96 + 0.04 * spring({ frame, fps: FPS, config: { damping: 18 } });

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut, transform: `scale(${zoom})` }}>
      <Img src={staticFile(slide)} style={{ width: '100%', height: '100%' }} />
      <div style={{ position: 'absolute', left: 0, top: scene.graphicTop ?? GRAPHIC_TOP }}>{scene.graphic}</div>
    </AbsoluteFill>
  );
};

export const Short: React.FC<{ short: ShortDefinition }> = ({ short }) => {
  const frame = useCurrentFrame();
  let startFrame = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.background }}>
      {short.scenes.map((scene, sceneIndex) => {
        const from = startFrame;
        startFrame += scene.seconds * FPS;
        return (
          <Sequence key={sceneIndex} from={from} durationInFrames={scene.seconds * FPS}>
            <Scene
              slide={slidePath(short.id, sceneIndex)}
              scene={scene}
              durationInFrames={scene.seconds * FPS}
              isFirst={sceneIndex === 0}
              isLast={sceneIndex === short.scenes.length - 1}
            />
          </Sequence>
        );
      })}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 12,
          width: `${(frame / (totalFrames(short) - 1)) * 100}%`,
          background: `linear-gradient(90deg, ${colors.blue}, ${colors.cyan})`,
        }}
      />
    </AbsoluteFill>
  );
};

// Presenter mode for screen recordings: a slide changes only on a click or key press
import { Player, PlayerRef } from '@remotion/player';
import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { staticFile } from 'remotion';
import { Scene, slidePath } from './Short';
import { shorts } from './registry';
import { FPS, HEIGHT, WIDTH, colors } from './theme';

// Long enough that a slide never ends on its own
const HOLD_FRAMES = 60 * 60 * FPS;

const requestedId = new URLSearchParams(window.location.search).get('id') ?? 'tip-01';
const short = shorts.find((candidate) => candidate.id === requestedId) ?? shorts[0];

const PresenterScene: React.FC<{ sceneIndex: number }> = ({ sceneIndex }) => (
  <Scene
    slide={slidePath(short.id, sceneIndex)}
    scene={short.scenes[sceneIndex]}
    durationInFrames={HOLD_FRAMES}
    isFirst={sceneIndex === 0}
    // No automatic fade-out
    isLast
  />
);

const Presenter: React.FC = () => {
  const playerRef = useRef<PlayerRef>(null);
  const [sceneIndex, setSceneIndex] = useState(0);
  // The first slide waits at frame 0, thus the recording can start before the animation
  const [isStarted, setStarted] = useState(false);

  const forward = () => {
    if (!isStarted) {
      setStarted(true);
      playerRef.current?.play();
      return;
    }
    setSceneIndex((index) => Math.min(index + 1, short.scenes.length - 1));
  };
  const back = () => setSceneIndex((index) => Math.max(index - 1, 0));
  const restart = () => {
    setStarted(false);
    setSceneIndex(0);
    playerRef.current?.pause();
    playerRef.current?.seekTo(0);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' || event.key === ' ') forward();
      if (event.key === 'ArrowLeft') back();
      if (event.key === 'r') restart();
      if (event.key === 'f') void document.documentElement.requestFullscreen();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  useEffect(() => {
    // Load all slides up front to prevent an empty frame after a click
    short.scenes.forEach((_, index) => {
      new Image().src = staticFile(slidePath(short.id, index));
    });
  }, []);

  return (
    <div
      onClick={forward}
      style={{ height: '100vh', display: 'flex', justifyContent: 'center', background: colors.background }}
    >
      <Player
        key={sceneIndex}
        ref={playerRef}
        component={PresenterScene}
        inputProps={{ sceneIndex }}
        durationInFrames={HOLD_FRAMES}
        fps={FPS}
        compositionWidth={WIDTH}
        compositionHeight={HEIGHT}
        autoPlay={isStarted}
        clickToPlay={false}
        spaceKeyToPlayOrPause={false}
        style={{ height: '100vh', width: `${(100 * WIDTH) / HEIGHT}vh` }}
        acknowledgeRemotionLicense
      />
    </div>
  );
};

createRoot(document.getElementById('root')!).render(<Presenter />);

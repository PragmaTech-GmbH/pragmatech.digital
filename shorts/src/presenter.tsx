// Presenter mode for live demos and screen recordings.
// An arrow key or click shows the next step of a slide, after the last step the next slide.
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

const pauseFrames = (sceneIndex: number) =>
  (short.scenes[sceneIndex].pauses ?? []).map((second) => Math.round(second * FPS));

const startFrame = (sceneIndex: number) => Math.round((short.scenes[sceneIndex].presenterStartSecond ?? 0) * FPS);

const Presenter: React.FC = () => {
  const playerRef = useRef<PlayerRef>(null);
  // "runId" starts the current slide again, for example after the key "r"
  const [position, setPosition] = useState({ sceneIndex: 0, runId: 0 });
  // Stage n plays up to pause n. The last stage plays on without a limit.
  const stage = useRef(0);
  const hasReachedPause = useRef(false);

  const { sceneIndex } = position;

  // Stops the animation at the next pause point of the current stage
  useEffect(() => {
    stage.current = 0;
    hasReachedPause.current = false;
    const player = playerRef.current;
    if (!player) return;
    const onFrameUpdate = ({ detail }: { detail: { frame: number } }) => {
      const target = pauseFrames(sceneIndex)[stage.current];
      if (target !== undefined && !hasReachedPause.current && detail.frame >= target) {
        hasReachedPause.current = true;
        player.pause();
      }
    };
    player.addEventListener('frameupdate', onFrameUpdate);
    return () => player.removeEventListener('frameupdate', onFrameUpdate);
  }, [position]);

  const forward = () => {
    const player = playerRef.current;
    const pauses = pauseFrames(sceneIndex);
    if (player && stage.current < pauses.length) {
      if (!hasReachedPause.current) {
        // The animation is still running: finish this step at once
        hasReachedPause.current = true;
        player.seekTo(pauses[stage.current]);
        player.pause();
        return;
      }
      stage.current += 1;
      hasReachedPause.current = false;
      player.play();
      return;
    }
    setPosition((current) => ({
      sceneIndex: Math.min(current.sceneIndex + 1, short.scenes.length - 1),
      runId: current.runId + 1,
    }));
  };
  const back = () =>
    setPosition((current) => ({ sceneIndex: Math.max(current.sceneIndex - 1, 0), runId: current.runId + 1 }));
  const restart = () => setPosition((current) => ({ sceneIndex: 0, runId: current.runId + 1 }));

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
    // Load all slides up front to prevent an empty frame after a key press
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
        key={`${position.sceneIndex}-${position.runId}`}
        ref={playerRef}
        component={PresenterScene}
        inputProps={{ sceneIndex }}
        durationInFrames={HOLD_FRAMES}
        initialFrame={startFrame(sceneIndex)}
        fps={FPS}
        compositionWidth={WIDTH}
        compositionHeight={HEIGHT}
        autoPlay
        clickToPlay={false}
        spaceKeyToPlayOrPause={false}
        style={{ height: '100vh', width: `${(100 * WIDTH) / HEIGHT}vh` }}
        acknowledgeRemotionLicense
      />
    </div>
  );
};

createRoot(document.getElementById('root')!).render(<Presenter />);

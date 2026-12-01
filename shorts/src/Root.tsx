import React from 'react';
import { Composition, Still } from 'remotion';
import { Short, totalFrames } from './Short';
import { shorts } from './registry';
import { AdventThumbnail } from './thumbnails/AdventThumbnail';
import { thumbnails } from './thumbnails/registry';
import { FPS, HEIGHT, WIDTH } from './theme';

const RegisteredShort: React.FC<{ shortId: string }> = ({ shortId }) => (
  <Short short={shorts.find((candidate) => candidate.id === shortId)!} />
);

export const RemotionRoot: React.FC = () => (
  <>
    {shorts.map((short) => (
      <Composition
        key={short.id}
        id={short.id}
        component={RegisteredShort}
        // Props must be JSON, thus only the id. The scenes contain React elements.
        defaultProps={{ shortId: short.id }}
        durationInFrames={totalFrames(short)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    ))}
    {Object.entries(thumbnails).map(([thumbnailId, thumbnail]) => (
      <Still
        key={thumbnailId}
        id={`thumbnail-${thumbnailId}`}
        component={AdventThumbnail}
        defaultProps={thumbnail}
        width={WIDTH}
        height={HEIGHT}
      />
    ))}
  </>
);

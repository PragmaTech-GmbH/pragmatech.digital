import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, colors, monoFont } from '../../theme';

type Slice = { name: string; main: boolean; rotation: number };

// The six common slices first, then the rest. The order is the order of appearance.
const slices: Slice[] = [
  { name: '@WebMvcTest', main: true, rotation: -3 },
  { name: '@DataJpaTest', main: true, rotation: 2 },
  { name: '@JsonTest', main: true, rotation: -2 },
  { name: '@RestClientTest', main: true, rotation: 3 },
  { name: '@JdbcTest', main: true, rotation: -1 },
  { name: '@WebFluxTest', main: true, rotation: 2 },
  { name: '@GraphQlTest', main: false, rotation: -2 },
  { name: '@DataMongoTest', main: false, rotation: 3 },
  { name: '@DataRedisTest', main: false, rotation: -3 },
  { name: '@JooqTest', main: false, rotation: 2 },
  { name: '@DataCassandraTest', main: false, rotation: -1 },
  { name: '@DataNeo4jTest', main: false, rotation: 3 },
  { name: '@DataLdapTest', main: false, rotation: -2 },
  { name: '@DataCouchbaseTest', main: false, rotation: 1 },
  { name: '@DataElasticsearchTest', main: false, rotation: -2 },
  { name: '@SqsTest', main: false, rotation: 2 },
  { name: '@WriteYourOwn*', main: false, rotation: 0 },
];

// Presenter step 1 shows the 6 common slices, step 2 the rest
const MAIN_START = 0.2;
const MAIN_GAP = 0.15;
export const CLOUD_REST_START = 2.4;
const REST_GAP = 0.2;

// Cloud of all test slice annotations. @WebMvcTest is highlighted, @WriteYourOwn* closes the cloud.
export const SliceCloud: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        width: 960,
        marginLeft: 60,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '14px 20px',
        fontFamily: monoFont,
      }}
    >
      {slices.map((slice, index) => {
        const startSecond = slice.main ? MAIN_START + index * MAIN_GAP : CLOUD_REST_START + (index - 6) * REST_GAP;
        const progress = spring({ frame: frame - startSecond * FPS, fps: FPS, config: { damping: 14 } });
        const isHighlight = slice.name === '@WebMvcTest';
        const isOwn = slice.name === '@WriteYourOwn*';
        const color = isHighlight ? colors.cyan : isOwn ? colors.amber : slice.main ? colors.white : colors.muted;

        return (
          <div
            key={slice.name}
            style={{
              fontSize: slice.main ? 48 : 30,
              fontWeight: 700,
              color,
              padding: slice.main ? '8px 18px' : '4px 10px',
              borderRadius: 16,
              border: `2px solid ${isHighlight ? colors.cyan : slice.main ? colors.border : 'transparent'}`,
              backgroundColor: slice.main ? colors.surface : 'transparent',
              textDecoration: isOwn ? 'underline' : 'none',
              textShadow: isHighlight ? `0 0 30px ${colors.cyan}88` : 'none',
              opacity: interpolate(progress, [0, 1], [0, 1]),
              transform: `rotate(${slice.rotation}deg) scale(${0.7 + 0.3 * progress})`,
            }}
          >
            {slice.name}
          </div>
        );
      })}
    </div>
  );
};

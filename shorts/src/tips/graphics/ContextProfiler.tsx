import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 9 "Find the Context Tax With the Spring Test Profiler".
// Measured on 2026-12-09 with spring-test-profiler 0.5.1 on the demo project "the-need-for-speed"
// (Spring Boot 4.1.1, Java 25, Apple M4 Max, ./mvnw verify, 9 tests in 5 *IT classes):
// - before: 5 contexts, 4 cache hits, 5 misses, hit ratio 0.4444 (shown as 44.4% in the report)
// - after (one shared base class AbstractIntegrationTest): 1 context, 8 hits, 1 miss, hit ratio 0.8889 (88.9%)
// The report images in public/episode-9/ are real screenshots of the HTML reports of these two runs.
// The client numbers (26 -> 12 and 15 -> 3 minutes) are given by the author, not measured here.
export const profilerFacts = {
  dependencyVersion: '0.5.1',
  reportFolder: 'target/spring-test-profiler/',
  reportPath: 'target/spring-test-profiler/latest.html',
  clientBefore: ['26', '15'],
  clientAfter: ['12', '3'],
};

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const useEntrance = (atSecond: number) => {
  const frame = useCurrentFrame();
  return spring({ frame: frame - atSecond * FPS, fps: FPS, config: { damping: 16 } });
};

const useFade = (atSecond: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame / FPS, [atSecond, atSecond + 0.4], [0, 1], clamp);
};

const fadeUp = (progress: number): React.CSSProperties => ({
  opacity: progress,
  transform: `translateY(${(1 - progress) * 30}px)`,
});

const HandLine: React.FC<{ text: string; atSecond: number; top: number; color?: string; size?: number }> = ({ text, atSecond, top, color = colors.white, size = 50 }) => (
  <div style={{ position: 'absolute', top, left: 70, width: 940, textAlign: 'center', fontFamily: handFont, fontSize: size, lineHeight: 1.3, color, opacity: useFade(atSecond) }}>
    {text}
  </div>
);

// Ring of dots, a started context
const ContextRing: React.FC<{ color: string; size: number }> = ({ color, size }) => {
  const dots: Array<[number, number]> = [];
  for (let index = 0; index < 8; index++) {
    const angle = (index / 8) * Math.PI * 2;
    dots.push([90 + Math.cos(angle) * 56, 90 + Math.sin(angle) * 56]);
  }
  for (let index = 0; index < 3; index++) {
    const angle = (index / 3) * Math.PI * 2 + 0.5;
    dots.push([90 + Math.cos(angle) * 22, 90 + Math.sin(angle) * 22]);
  }
  return (
    <svg width={size} height={size} viewBox="0 0 180 180">
      <circle cx="90" cy="90" r="82" fill={`${color}18`} stroke={color} strokeWidth="5" />
      {dots.map(([cx, cy], index) => (
        <circle key={index} cx={cx} cy={cy} r="11" fill={index % 2 === 0 ? color : colors.background} stroke={color} strokeWidth="3" />
      ))}
    </svg>
  );
};

// Scene: recap of episode 7 and the question
export const TaxRecap: React.FC = () => {
  const ringColors = [colors.cyan, colors.amber, colors.red, colors.green, colors.blue];
  return (
    <div style={{ position: 'relative', width: 1080, height: 740 }}>
      <div style={{ position: 'absolute', top: 40, left: 70, width: 940, display: 'flex', justifyContent: 'space-between' }}>
        {ringColors.map((ringColor, index) => {
          const entrance = useEntrance(0.3 + index * 0.25);
          return (
            <div key={ringColor} style={{ opacity: entrance, transform: `scale(${0.6 + 0.4 * entrance})` }}>
              <ContextRing color={ringColor} size={160} />
            </div>
          );
        })}
      </div>
      <HandLine text="Every new mock combination starts one more context." atSecond={0.8} top={290} size={52} />
      <HandLine text="So how much are you paying?" atSecond={3.2} top={500} color={colors.amber} size={60} />
    </div>
  );
};

// Scene: the dependency and the build
export const AddProfiler: React.FC = () => {
  const frame = useCurrentFrame();
  const card = useEntrance(0.2);
  const terminal = useEntrance(3.0);
  const typedCommand = './mvnw verify'.slice(0, Math.max(0, Math.floor((frame - 3.8 * FPS) * 0.9)));
  const stepOne = useFade(3.2);
  const stepTwo = useFade(5.6);
  const reportLine = useFade(6.3);
  const lines = [
    { text: '<dependency>', color: colors.muted },
    { text: '  <groupId>digital.pragmatech.testing</groupId>', color: colors.white },
    { text: '  <artifactId>spring-test-profiler</artifactId>', color: colors.cyan, bold: true },
    { text: `  <version>${profilerFacts.dependencyVersion}</version>`, color: colors.white },
    { text: '  <scope>test</scope>', color: colors.white },
    { text: '</dependency>', color: colors.muted },
  ];
  return (
    <div style={{ position: 'relative', width: 1080, height: 740 }}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 70,
          width: 940,
          boxSizing: 'border-box',
          padding: '24px 0',
          borderRadius: 24,
          border: `3px solid ${colors.cyan}`,
          background: '#0f172a',
          fontFamily: monoFont,
          fontSize: 30,
          lineHeight: 1.5,
          ...fadeUp(card),
        }}
      >
        {lines.map((line) => (
          <div key={line.text} style={{ whiteSpace: 'pre', padding: '0 28px', color: line.color, fontWeight: line.bold ? 700 : 400 }}>
            {line.text}
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', top: 330, left: 70, width: 940, textAlign: 'center', fontFamily: headingFont, fontWeight: 500, fontSize: 32, color: colors.muted, opacity: useFade(1.4) }}>
        Open source · one test dependency
      </div>
      <div
        style={{
          position: 'absolute',
          top: 420,
          left: 70,
          width: 940,
          boxSizing: 'border-box',
          borderRadius: 24,
          border: `3px solid ${colors.border}`,
          background: '#0f172a',
          overflow: 'hidden',
          fontFamily: monoFont,
          ...fadeUp(terminal),
        }}
      >
        <div style={{ display: 'flex', gap: 12, padding: '14px 24px', background: colors.surface }}>
          {[colors.red, colors.amber, colors.green].map((dotColor) => (
            <div key={dotColor} style={{ width: 18, height: 18, borderRadius: 9, background: dotColor }} />
          ))}
        </div>
        <div style={{ padding: '22px 30px 26px', fontSize: 34, lineHeight: 1.5 }}>
          <div style={{ color: colors.muted, fontSize: 30, opacity: stepOne }}># 1. run a build</div>
          <div style={{ color: colors.white, whiteSpace: 'pre', height: 52 }}>
            <span style={{ color: colors.cyan }}>$ </span>
            {typedCommand}
          </div>
          <div style={{ color: colors.muted, fontSize: 30, marginTop: 14, opacity: stepTwo }}># 2. open the report folder</div>
          <div style={{ color: colors.green, fontSize: 32, fontWeight: 700, opacity: reportLine }}>{profilerFacts.reportFolder}</div>
          <div style={{ color: colors.white, fontSize: 30, opacity: reportLine }}>
            └─ <span style={{ color: colors.green }}>latest.html</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// A real screenshot of the profiler report on a rounded white card
const ReportShot: React.FC<{ src: string; width: number; atSecond: number; accent: string; ratio: number }> = ({ src, width, atSecond, accent, ratio }) => {
  const entrance = useEntrance(atSecond);
  return (
    <div
      style={{
        width,
        height: width * ratio,
        borderRadius: 24,
        overflow: 'hidden',
        border: `4px solid ${accent}`,
        boxShadow: `0 0 50px ${accent}44`,
        background: colors.white,
        ...fadeUp(entrance),
      }}
    >
      <Img src={staticFile(src)} style={{ width: '100%', height: '100%', display: 'block' }} />
    </div>
  );
};

// Card screenshots are 900 x 350 (ratio of the report cards)
const CARD_RATIO = 0.39;

// Scene: two cards of the real report, before or after the fix
export const ReportCards: React.FC<{ variant: 'before' | 'after'; caption: string; captionColor: string; accent: string }> = ({ variant, caption, captionColor, accent }) => (
  <div style={{ position: 'relative', width: 1080, height: 740 }}>
    <div style={{ position: 'absolute', top: 20, left: 120 }}>
      <ReportShot src={`episode-9/${variant}-card-contexts.png`} width={840} atSecond={0.3} accent={accent} ratio={CARD_RATIO} />
    </div>
    <div style={{ position: 'absolute', top: 20 + 840 * CARD_RATIO + 30, left: 120 }}>
      <ReportShot src={`episode-9/${variant}-card-hitrate.png`} width={840} atSecond={1.4} accent={accent} ratio={CARD_RATIO} />
    </div>
    <HandLine text={caption} atSecond={2.8} top={20 + 2 * 840 * CARD_RATIO + 80} color={captionColor} size={50} />
  </div>
);

// Scene: the timeline of the real report, one row per context
export const ReportTimeline: React.FC = () => (
  <div style={{ position: 'relative', width: 1080, height: 740 }}>
    <div style={{ position: 'absolute', top: 40, left: 40 }}>
      <ReportShot src="episode-9/before-chart.png" width={1000} atSecond={0.3} accent={colors.red} ratio={0.342} />
    </div>
    <HandLine text="Five test classes. Five contexts." atSecond={2.4} top={470} size={54} />
    <div style={{ position: 'absolute', top: 580, left: 70, width: 940, textAlign: 'center', fontFamily: monoFont, fontSize: 28, color: colors.muted, opacity: useFade(3.6) }}>
      Context cache timeline · profiler report
    </div>
  </div>
);

// Scene: the shared base class
export const BaseClass: React.FC = () => {
  const card = useEntrance(0.2);
  const second = useCurrentFrame() / FPS;
  const subclass = interpolate(second, [2.4, 2.8], [0, 1], clamp);
  const lines = [
    { text: '@SpringBootTest(webEnvironment = RANDOM_PORT)', color: colors.amber },
    { text: '@AutoConfigureMockMvc', color: colors.amber },
    { text: 'abstract class AbstractIntegrationTest {', color: colors.white, highlight: colors.green },
    { text: '  // same configuration for every test', color: colors.muted },
    { text: '}', color: colors.white },
  ];
  return (
    <div style={{ position: 'relative', width: 1080, height: 740 }}>
      <div
        style={{
          position: 'absolute',
          top: 20,
          left: 70,
          width: 940,
          boxSizing: 'border-box',
          padding: '24px 0',
          borderRadius: 24,
          border: `3px solid ${colors.border}`,
          background: '#0f172a',
          fontFamily: monoFont,
          fontSize: 30,
          lineHeight: 1.5,
          ...fadeUp(card),
        }}
      >
        {lines.map((line) => (
          <div
            key={line.text}
            style={{
              whiteSpace: 'pre',
              padding: '0 24px',
              color: line.highlight ?? line.color,
              fontWeight: line.highlight ? 700 : 400,
              background: line.highlight ? `${line.highlight}26` : 'transparent',
              borderLeft: `8px solid ${line.highlight ?? 'transparent'}`,
            }}
          >
            {line.text}
          </div>
        ))}
      </div>
      <div
        style={{
          position: 'absolute',
          top: 380,
          left: 70,
          width: 940,
          boxSizing: 'border-box',
          padding: '20px 24px',
          borderRadius: 24,
          border: `3px solid ${colors.green}`,
          background: '#0f172a',
          fontFamily: monoFont,
          fontSize: 30,
          lineHeight: 1.6,
          color: colors.white,
          opacity: subclass,
          transform: `translateY(${(1 - subclass) * 20}px)`,
        }}
      >
        <div>class BookApiIT</div>
        <div style={{ color: colors.green, fontWeight: 700 }}>{'    extends AbstractIntegrationTest'}</div>
      </div>
      <HandLine text="One configuration for all integration tests." atSecond={3.6} top={600} size={46} />
    </div>
  );
};

// Scene: the numbers after the fix
export const AfterFix: React.FC = () => {
  const arrow = useEntrance(3.6);
  return (
    <div style={{ position: 'relative', width: 1080, height: 740 }}>
      <ReportCards variant="after" caption="" captionColor={colors.green} accent={colors.green} />
      <div style={{ position: 'absolute', top: 740, left: 70, width: 940, textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 56, ...fadeUp(arrow) }}>
        <span style={{ color: colors.red }}>44.4%</span>
        <span style={{ color: colors.muted }}> → </span>
        <span style={{ color: colors.green }}>88.9%</span>
      </div>
    </div>
  );
};

const ClientCard: React.FC<{ label: string; before: string; after: string; atSecond: number }> = ({ label, before, after, atSecond }) => {
  const entrance = useEntrance(atSecond);
  return (
    <div
      style={{
        width: 455,
        height: 300,
        boxSizing: 'border-box',
        borderRadius: 24,
        background: colors.surface,
        border: `4px solid ${colors.green}`,
        boxShadow: `0 0 40px ${colors.green}44`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        ...fadeUp(entrance),
      }}
    >
      <div style={{ fontFamily: headingFont, fontWeight: 500, fontSize: 34, color: colors.text }}>{label}</div>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 84, lineHeight: 1.2, marginTop: 12 }}>
        <span style={{ color: colors.red }}>{before}</span>
        <span style={{ color: colors.muted }}> → </span>
        <span style={{ color: colors.green }}>{after}</span>
      </div>
      <div style={{ fontFamily: headingFont, fontWeight: 500, fontSize: 34, color: colors.muted }}>minutes</div>
    </div>
  );
};

// Scene: build time on two client projects
export const ClientResults: React.FC = () => (
  <div style={{ position: 'relative', width: 1080, height: 740 }}>
    <div style={{ position: 'absolute', top: 60, left: 70, width: 940, display: 'flex', justifyContent: 'space-between' }}>
      <ClientCard label="Client project 1" before={profilerFacts.clientBefore[0]} after={profilerFacts.clientAfter[0]} atSecond={0.4} />
      <ClientCard label="Client project 2" before={profilerFacts.clientBefore[1]} after={profilerFacts.clientAfter[1]} atSecond={1.4} />
    </div>
    <HandLine text="Same idea. Shorter builds." atSecond={3.0} top={440} size={54} />
  </div>
);

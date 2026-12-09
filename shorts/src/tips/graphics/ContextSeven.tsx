import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 8 "Your Agent Still Writes Spring Boot 3 Tests": old training data, Context7 gives the current docs.
// Facts checked on 2026-12-07:
// - org.springframework.boot.test.mock.mockito.MockBean is not on the test classpath of Spring Boot 4.1.1,
//   @MockitoBean comes from spring-test 7.0.9
// - context7.com/docs/clients/claude-code: primary setup is "npx ctx7 setup --claude"
//   (OAuth sign-in, API key, installs a skill that triggers on its own)
export const CONTEXT7_SETUP_COMMAND = 'npx ctx7 setup --claude';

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
  <div
    style={{
      position: 'absolute',
      top,
      left: 70,
      width: 940,
      textAlign: 'center',
      fontFamily: handFont,
      fontSize: size,
      color,
      opacity: useFade(atSecond),
    }}
  >
    {text}
  </div>
);

// Simple agent: rounded head with antenna and two eyes
const AgentIcon: React.FC<{ size: number; color?: string }> = ({ size, color = colors.cyan }) => (
  <svg width={size} height={size} viewBox="0 0 120 120">
    <line x1="60" y1="8" x2="60" y2="26" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <circle cx="60" cy="8" r="7" fill={color} />
    <rect x="14" y="26" width="92" height="76" rx="24" fill={`${color}22`} stroke={color} strokeWidth="6" />
    <circle cx="44" cy="62" r="9" fill={color} />
    <circle cx="76" cy="62" r="9" fill={color} />
    <line x1="4" y1="56" x2="4" y2="74" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <line x1="116" y1="56" x2="116" y2="74" stroke={color} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

// Intro: the agent with an old habit
export const OldHabitsIntro: React.FC = () => {
  const agent = useEntrance(0.3);
  const bubble = useEntrance(0.9);
  return (
    <div style={{ position: 'relative', width: 1080, height: 740 }}>
      <div style={{ position: 'absolute', top: 60, left: 160, ...fadeUp(agent) }}>
        <AgentIcon size={260} />
      </div>
      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 470,
          padding: '26px 34px',
          borderRadius: 28,
          borderBottomLeftRadius: 4,
          background: '#0f172a',
          border: `3px solid ${colors.border}`,
          fontFamily: monoFont,
          fontSize: 38,
          lineHeight: 1.45,
          color: colors.white,
          ...fadeUp(bubble),
        }}
      >
        <div style={{ color: colors.amber }}>@SpringBootTest</div>
        <div style={{ color: colors.red, fontWeight: 700 }}>@MockBean</div>
        <div style={{ color: colors.muted }}>// ...</div>
      </div>
      <HandLine text="New major version. Old habits." atSecond={1.8} top={430} size={58} />
    </div>
  );
};

// One small document card of a stack
const DocCard: React.FC<{ color: string; width: number }> = ({ color, width }) => (
  <div
    style={{
      width,
      height: 40,
      boxSizing: 'border-box',
      borderRadius: 8,
      background: colors.surface,
      border: `3px solid ${color}`,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '0 14px',
    }}
  >
    <div style={{ width: '35%', height: 6, borderRadius: 3, background: color, opacity: 0.8 }} />
    <div style={{ width: '45%', height: 6, borderRadius: 3, background: color, opacity: 0.4 }} />
  </div>
);

const DocStack: React.FC<{ cards: number; color: string; label: string; caption: string; atSecond: number; labelColor: string }> = ({
  cards,
  color,
  label,
  caption,
  atSecond,
  labelColor,
}) => {
  const frame = useCurrentFrame();
  const second = frame / FPS;
  return (
    <div style={{ width: 400, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ height: 300, display: 'flex', flexDirection: 'column-reverse', alignItems: 'center' }}>
        {Array.from({ length: cards }, (_, index) => {
          const cardIn = interpolate(second, [atSecond + index * 0.06, atSecond + index * 0.06 + 0.2], [0, 1], clamp);
          return (
            <div
              key={index}
              style={{
                marginTop: -22,
                transform: `translateX(${((index * 37) % 5) * 6 - 12}px) translateY(${(1 - cardIn) * -40}px)`,
                opacity: cardIn,
              }}
            >
              <DocCard color={color} width={300} />
            </div>
          );
        })}
      </div>
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 42, color: labelColor, marginTop: 18 }}>{label}</div>
      <div style={{ fontFamily: headingFont, fontWeight: 500, fontSize: 30, color: colors.muted, textAlign: 'center', lineHeight: 1.25, height: 76 }}>
        {caption}
      </div>
    </div>
  );
};

// Scene: the problem, a big old pile and a small new one
export const KnowledgePiles: React.FC = () => {
  const frame = useCurrentFrame();
  const second = frame / FPS;
  const arrows = interpolate(second, [2.6, 3.4], [0, 1], clamp);
  const agent = useEntrance(3.2);
  return (
    <div style={{ position: 'relative', width: 1080, height: 740 }}>
      <div style={{ position: 'absolute', top: 0, left: 70, width: 940, display: 'flex', justifyContent: 'space-between' }}>
        <DocStack cards={16} color={colors.muted} label="Spring Boot 3" labelColor={colors.text} caption="years of blog posts, answers and repos" atSecond={0.3} />
        <DocStack cards={3} color={colors.cyan} label="Spring Boot 4" labelColor={colors.cyan} caption="still new" atSecond={1.6} />
      </div>
      <svg width="1080" height="150" viewBox="0 0 1080 150" style={{ position: 'absolute', top: 500, left: 0 }}>
        <path d="M 270 0 C 270 80, 470 90, 520 130" fill="none" stroke={colors.muted} strokeWidth="26" strokeLinecap="round" strokeDasharray="320" strokeDashoffset={320 * (1 - arrows)} />
        <path d="M 810 0 C 810 80, 610 90, 560 130" fill="none" stroke={colors.cyan} strokeWidth="5" strokeLinecap="round" strokeDasharray="320" strokeDashoffset={320 * (1 - arrows)} />
      </svg>
      <div style={{ position: 'absolute', top: 600, left: 480, ...fadeUp(agent) }}>
        <AgentIcon size={120} />
      </div>
      <HandLine text="Your agent learned from the big pile." atSecond={4.0} top={735} size={46} />
    </div>
  );
};

// Code card at the same place on the symptom and the fix scene
type CodeLine = { text: string; color: string; highlight?: string };

const CodeCard: React.FC<{ lines: CodeLine[]; tag: string; tagColor: string; tagAt: number }> = ({ lines, tag, tagColor, tagAt }) => {
  const entrance = useEntrance(0.2);
  const tagIn = useEntrance(tagAt);
  return (
    <div style={{ position: 'absolute', top: 40, left: 70, width: 940, ...fadeUp(entrance) }}>
      <div
        style={{
          boxSizing: 'border-box',
          padding: '26px 0',
          borderRadius: 24,
          border: `3px solid ${colors.border}`,
          background: '#0f172a',
          fontFamily: monoFont,
          fontSize: 34,
          lineHeight: 1.45,
        }}
      >
        {lines.map((line) => (
          <div
            key={line.text}
            style={{
              whiteSpace: 'pre',
              padding: '0 26px',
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
          top: -26,
          right: 24,
          padding: '6px 20px',
          borderRadius: 999,
          background: tagColor,
          fontFamily: headingFont,
          fontWeight: 700,
          fontSize: 30,
          color: colors.white,
          opacity: tagIn,
          transform: `scale(${0.8 + 0.2 * tagIn})`,
        }}
      >
        {tag}
      </div>
    </div>
  );
};

const testLines = (mockLine: string, highlight: string): CodeLine[] => [
  { text: '@SpringBootTest', color: colors.amber },
  { text: 'class OrderIT {', color: colors.white },
  { text: `  ${mockLine} PaymentClient paymentClient;`, color: colors.white, highlight },
  { text: '  // ...', color: colors.muted },
  { text: '}', color: colors.white },
];

const BELOW_CODE = 390;

// Scene: the symptom, a removed annotation
export const OutdatedTest: React.FC = () => {
  const strip = useEntrance(2.0);
  return (
    <div style={{ position: 'relative', width: 1080, height: 740 }}>
      <CodeCard lines={testLines('@MockBean', colors.red)} tag="removed in Spring Boot 4" tagColor={colors.red} tagAt={1.2} />
      <div
        style={{
          position: 'absolute',
          top: BELOW_CODE,
          left: 70,
          width: 940,
          boxSizing: 'border-box',
          borderRadius: 20,
          background: '#0f172a',
          border: `3px solid ${colors.red}`,
          overflow: 'hidden',
          fontFamily: monoFont,
          ...fadeUp(strip),
        }}
      >
        <div style={{ display: 'flex', gap: 12, padding: '14px 24px', background: colors.surface }}>
          {[colors.red, colors.amber, colors.green].map((dotColor) => (
            <div key={dotColor} style={{ width: 18, height: 18, borderRadius: 9, background: dotColor }} />
          ))}
          <div style={{ marginLeft: 14, fontSize: 24, color: colors.muted, lineHeight: '18px' }}>./mvnw verify</div>
        </div>
        <div style={{ padding: '18px 26px', fontSize: 34, color: colors.red, fontWeight: 700 }}>✗ cannot find symbol: class MockBean</div>
      </div>
      <HandLine text="Looks right. Does not compile." atSecond={3.2} top={600} />
    </div>
  );
};

const FlowBox: React.FC<{ title: string; subtitle?: string; color: string; atSecond: number; strong?: boolean }> = ({ title, subtitle, color, atSecond, strong = false }) => {
  const entrance = useEntrance(atSecond);
  return (
    <div
      style={{
        width: 270,
        height: 140,
        boxSizing: 'border-box',
        borderRadius: 20,
        background: strong ? `${color}22` : colors.surface,
        border: `4px solid ${color}`,
        boxShadow: strong ? `0 0 40px ${color}55` : 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 12px',
        ...fadeUp(entrance),
      }}
    >
      <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 36, color: strong ? color : colors.white, lineHeight: 1.1 }}>{title}</div>
      {subtitle && <div style={{ fontFamily: monoFont, fontSize: 24, color: colors.muted, marginTop: 6 }}>{subtitle}</div>}
    </div>
  );
};

const FlowArrow: React.FC<{ atSecond: number }> = ({ atSecond }) => (
  <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 52, color: colors.cyan, opacity: useFade(atSecond) }}>→</div>
);

// Scene: Context7 hands the current docs to the agent, the line is fixed
export const ContextSevenFix: React.FC = () => (
  <div style={{ position: 'relative', width: 1080, height: 740 }}>
    <CodeCard lines={testLines('@MockitoBean', colors.green)} tag="current API" tagColor={colors.green} tagAt={3.2} />
    <div style={{ position: 'absolute', top: BELOW_CODE, left: 70, width: 940, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <FlowBox title="Your agent" color={colors.border} atSecond={1.0} />
      <FlowArrow atSecond={1.4} />
      <FlowBox title="Context7" subtitle="MCP server" color={colors.cyan} atSecond={1.6} strong />
      <FlowArrow atSecond={2.0} />
      <FlowBox title="Current docs" subtitle="for your version" color={colors.green} atSecond={2.2} />
    </div>
    <HandLine text="Docs first, code second." atSecond={3.8} top={600} />
  </div>
);

// Scene: one setup command, then a prompt
export const AddContextSeven: React.FC = () => {
  const frame = useCurrentFrame();
  const terminal = useEntrance(0.2);
  const typed = CONTEXT7_SETUP_COMMAND.slice(0, Math.max(0, Math.floor((frame - 0.6 * FPS) * 0.9)));
  const comments = useFade(2.0);
  const prompt = useEntrance(3.0);
  const note = useFade(4.2);
  return (
    <div style={{ position: 'relative', width: 1080, height: 740 }}>
      <div
        style={{
          position: 'absolute',
          top: 0,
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
        <div style={{ display: 'flex', gap: 14, padding: '18px 28px', background: colors.surface }}>
          {[colors.red, colors.amber, colors.green].map((dotColor) => (
            <div key={dotColor} style={{ width: 20, height: 20, borderRadius: 10, background: dotColor }} />
          ))}
        </div>
        <div style={{ padding: '26px 32px 30px', fontSize: 40, lineHeight: 1.5 }}>
          <div style={{ color: colors.white, whiteSpace: 'pre', height: 60 }}>
            <span style={{ color: colors.cyan }}>$ </span>
            {typed}
          </div>
          <div style={{ color: colors.muted, fontSize: 30, marginTop: 14, opacity: comments }}>
            # signs you in and creates an API key
            <br /># installs the Context7 skill
          </div>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 350,
          left: 70,
          width: 940,
          boxSizing: 'border-box',
          borderRadius: 24,
          background: colors.surface,
          border: `3px solid ${colors.cyan}`,
          padding: '26px 32px',
          fontFamily: monoFont,
          fontSize: 36,
          lineHeight: 1.45,
          color: colors.white,
          ...fadeUp(prompt),
        }}
      >
        <span style={{ color: colors.cyan, fontWeight: 700 }}>&gt; </span>
        Write an integration test for the order API.{' '}
        <span style={{ color: colors.cyan, fontWeight: 700 }}>use context7</span>
      </div>
      <div style={{ position: 'absolute', top: 600, left: 70, width: 940, textAlign: 'center', fontFamily: headingFont, fontSize: 30, color: colors.muted, opacity: note }}>
        Optional · the skill also triggers on its own
      </div>
    </div>
  );
};

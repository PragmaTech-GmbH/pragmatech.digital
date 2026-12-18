import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 12 "Parallel Unit Tests, Sequential Integration Tests".
// Tested on 2026-12-11 on a copy of "the-need-for-speed" (Spring Boot 4.1.1, Java 25, 9 integration tests)
// plus 12 plain unit tests added to the copy, with the configuration of demos/tip-12/pom-snippet.xml:
// - split: unit tests on 12 threads, integration tests on 1 thread, BUILD SUCCESS
// - everything parallel (junit-platform.properties): BookServiceIT.shouldUpdateBook fails in 6 of 6 runs
// - split plus that junit-platform.properties: integration tests still on 1 thread
// No timing numbers: the demo has no real unit tests.

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const useEntrance = (atSecond: number) => {
  const frame = useCurrentFrame();
  return spring({ frame: frame - atSecond * FPS, fps: FPS, config: { damping: 16 } });
};

const Appear: React.FC<{ atSecond: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ atSecond, style, children }) => {
  const entrance = useEntrance(atSecond);
  return <div style={{ ...style, opacity: entrance, transform: `translateY(${(1 - entrance) * 30}px)` }}>{children}</div>;
};

const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: 'relative', width: 1080, height: 740 }}>{children}</div>
);

const HandLine: React.FC<{ text: string; atSecond: number; top: number; color?: string; size?: number }> = ({ text, atSecond, top, color = colors.white, size = 52 }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', top, left: 40, width: 1000, textAlign: 'center', fontFamily: handFont, fontSize: size, color }}>
    {text}
  </Appear>
);

const card = (accent: string): React.CSSProperties => ({
  position: 'absolute',
  left: 70,
  width: 940,
  boxSizing: 'border-box',
  borderRadius: 24,
  border: `4px solid ${accent}`,
  background: '#0f172a',
});

// ---------- The agent loop ----------
const LoopStep: React.FC<{ label: string; accent: string; top: number; atSecond: number }> = ({ label, accent, top, atSecond }) => (
  <Appear atSecond={atSecond} style={{ ...card(accent), top, left: 250, width: 580, padding: '34px 0', textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 46, color: colors.white }}>
    {label}
  </Appear>
);

export const AgentLoop: React.FC = () => (
  <Scene>
    <LoopStep label="agent changes code" accent={colors.cyan} top={20} atSecond={0.3} />
    <HandLine text="↓ after every change ↓" atSecond={0.9} top={170} color={colors.muted} size={44} />
    <LoopStep label="agent runs the tests" accent={colors.amber} top={260} atSecond={1.5} />
    <HandLine text="Every second of your build counts." atSecond={3.2} top={480} color={colors.amber} />
  </Scene>
);

// ---------- Test blocks: in a row or side by side ----------
const Blocks: React.FC<{ parallel: boolean; top: number; atSecond: number; color: string; label: string }> = ({ parallel, top, atSecond, color, label }) => {
  const second = useCurrentFrame() / FPS;
  return (
    <>
      <div style={{ position: 'absolute', top, left: 70, fontFamily: monoFont, fontSize: 32, color }}>{label}</div>
      {[0, 1, 2, 3].map((index) => {
        const start = parallel ? atSecond : atSecond + index * 0.7;
        const progress = interpolate(second, [start, start + 0.7], [0, 1], clamp);
        const width = 220;
        return (
          <div key={index} style={{ position: 'absolute', top: top + 60 + (parallel ? index * 56 : 0), left: 70 + (parallel ? 0 : index * (width + 20)), width, height: 42, borderRadius: 12, background: colors.surface, overflow: 'hidden' }}>
            <div style={{ width: `${progress * 100}%`, height: '100%', background: color }} />
          </div>
        );
      })}
    </>
  );
};

export const EasyWin: React.FC = () => (
  <Scene>
    <Blocks parallel={false} top={10} atSecond={0.4} color={colors.muted} label="one after the other" />
    <Blocks parallel top={190} atSecond={1.4} color={colors.green} label="in parallel" />
    <HandLine text="JUnit has it. Switch it on." atSecond={3.0} top={540} color={colors.green} />
  </Scene>
);

// ---------- Everything parallel ----------
export const EverythingFails: React.FC = () => (
  <Scene>
    <Appear atSecond={0.3} style={{ ...card(colors.border), top: 10, padding: '30px 0', textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: colors.white }}>
      shared database · shared Spring context
    </Appear>
    <Appear atSecond={1.6} style={{ ...card(colors.red), top: 190, padding: '30px 36px', fontFamily: monoFont, fontSize: 32, lineHeight: 1.7 }}>
      <div style={{ color: colors.red, fontWeight: 700 }}>✗ BookServiceIT.shouldUpdateBook</div>
      <div style={{ color: colors.white }}>Wanted but not invoked:</div>
      <div style={{ color: colors.white }}>bookRepository.findById(1L)</div>
      <div style={{ color: colors.muted }}>zero interactions with this mock</div>
    </Appear>
    <HandLine text="Parallel for everything: tests fail." atSecond={3.2} top={540} color={colors.red} />
  </Scene>
);

// ---------- Two plugins ----------
const PluginCard: React.FC<{ plugin: string; tests: string; accent: string; left: number; atSecond: number }> = ({ plugin, tests, accent, left, atSecond }) => (
  <Appear atSecond={atSecond} style={{ ...card(accent), top: 60, left, width: 455, height: 290, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
    <div style={{ fontFamily: headingFont, fontWeight: 700, fontSize: 60, color: accent }}>{plugin}</div>
    <div style={{ fontFamily: headingFont, fontWeight: 500, fontSize: 36, color: colors.white }}>{tests}</div>
    <div style={{ fontFamily: monoFont, fontSize: 30, color: colors.muted }}>{plugin === 'Surefire' ? '*Test' : '*IT'}</div>
  </Appear>
);

export const TwoPlugins: React.FC = () => (
  <Scene>
    <PluginCard plugin="Surefire" tests="unit tests" accent={colors.green} left={70} atSecond={1.0} />
    <PluginCard plugin="Failsafe" tests="integration tests" accent={colors.amber} left={555} atSecond={2.2} />
    <HandLine text="Each takes its own JUnit parameters." atSecond={5.0} top={430} />
    <HandLine text="in your pom.xml" atSecond={5.6} top={520} color={colors.cyan} />
  </Scene>
);

// ---------- The configuration ----------
const Config: React.FC<{ plugin: string; accent: string; parameters: string[]; note: string }> = ({ plugin, accent, parameters, note }) => (
  <Scene>
    <Appear atSecond={0.3} style={{ ...card(accent), top: 10, padding: '28px 36px', fontFamily: monoFont, fontSize: 32, lineHeight: 1.7, whiteSpace: 'pre' }}>
      <div style={{ color: accent, fontWeight: 700 }}>{`maven-${plugin}-plugin`}</div>
      <div style={{ color: colors.muted }}>{'<configurationParameters>'}</div>
      <div style={{ color: colors.muted }}>{'  junit.jupiter.execution.parallel'}</div>
      {parameters.map((parameter, index) => (
        <Appear key={parameter} atSecond={1 + index * 0.6} style={{ color: colors.white }}>
          {`    ${parameter}`}
        </Appear>
      ))}
      <div style={{ color: colors.muted }}>{'</configurationParameters>'}</div>
    </Appear>
    <HandLine text={note} atSecond={3.4} top={550} color={accent} />
  </Scene>
);

export const SurefireConfig: React.FC = () => (
  <Config plugin="surefire" accent={colors.green} parameters={['.enabled = true', '.mode.default = concurrent', '.mode.classes.default = concurrent']} note="Unit tests use all your cores." />
);

export const FailsafeConfig: React.FC = () => (
  <Config plugin="failsafe" accent={colors.amber} parameters={['.enabled = false']} note="One after the other." />
);

// ---------- Not in junit-platform.properties ----------
export const NotInProperties: React.FC = () => (
  <Scene>
    <Appear atSecond={0.3} style={{ ...card(colors.red), top: 10, left: 170, width: 740, padding: '34px 0', textAlign: 'center', fontFamily: monoFont, fontWeight: 700, fontSize: 38, color: colors.white }}>
      junit-platform.properties
    </Appear>
    <HandLine text="↙                    ↘" atSecond={1.4} top={160} color={colors.red} />
    <PluginRow atSecond={1.8} />
    <HandLine text="One file. Both plugins." atSecond={2.8} top={470} color={colors.red} />
  </Scene>
);

const PluginRow: React.FC<{ atSecond: number }> = ({ atSecond }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', top: 260, left: 70, width: 940, display: 'flex', justifyContent: 'space-between' }}>
    {['Surefire', 'Failsafe'].map((plugin) => (
      <div key={plugin} style={{ width: 455, padding: '34px 0', boxSizing: 'border-box', borderRadius: 24, border: `4px solid ${colors.border}`, background: colors.surface, textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 48, color: colors.white }}>
        {plugin}
      </div>
    ))}
  </Appear>
);

// ---------- Takeaway ----------
export const SplitResult: React.FC = () => (
  <Scene>
    <Blocks parallel top={0} atSecond={0.5} color={colors.green} label="unit tests · parallel where it's safe" />
    <Blocks parallel={false} top={360} atSecond={0.5} color={colors.amber} label="integration tests · sequential" />
    <HandLine text="Sequential where state is shared." atSecond={3.0} top={540} color={colors.amber} />
  </Scene>
);

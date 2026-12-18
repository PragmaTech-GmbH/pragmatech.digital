import React from 'react';
import { spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';
import { handFont } from './hand';

// Episode 11 "Your Coding Agent in a Dev Container".
// Tested on 2026-12-11 with demos/tip-11/.devcontainer on a copy of "the-need-for-speed" (OrbStack, @devcontainers/cli):
// - mounts: no ~/.ssh, no /Users, SSH_AUTH_SOCK not set, only /workspace mounted from the host
// - secrets: GH_TOKEN (dummy value) is the only secret in the environment
// - network: example.com, pypi.org, registry.npmjs.org and port 22 of gitlab.com blocked,
//   api.anthropic.com, GitHub and Maven Central reachable, ./mvnw test: BUILD SUCCESS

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

const HandLine: React.FC<{ text: string; atSecond: number; top: number; color?: string; size?: number }> = ({ text, atSecond, top, color = colors.white, size = 50 }) => (
  <Appear atSecond={atSecond} style={{ position: 'absolute', top, left: 40, width: 1000, textAlign: 'center', fontFamily: handFont, fontSize: size, color }}>
    {text}
  </Appear>
);

const AgentChip: React.FC<{ label?: string }> = ({ label = 'coding agent' }) => (
  <div style={{ display: 'inline-block', padding: '16px 36px', borderRadius: 50, background: colors.surface, border: `4px solid ${colors.cyan}`, boxShadow: `0 0 40px ${colors.cyan}55`, fontFamily: monoFont, fontWeight: 700, fontSize: 36, color: colors.white }}>
    {label}
  </div>
);

// ---------- The agent on your laptop ----------
const REACHABLE = ['all your files', 'your SSH keys', 'cloud credentials', 'the whole internet'];

export const Laptop: React.FC = () => (
  <Scene>
    <Appear atSecond={0.2} style={{ position: 'absolute', top: 10, width: 1080, textAlign: 'center' }}>
      <AgentChip />
    </Appear>
    {REACHABLE.map((label, index) => {
      const left = index % 2 === 0 ? 70 : 560;
      const top = index < 2 ? 220 : 420;
      return (
        <Appear key={label} atSecond={2 + index * 0.8} style={{ position: 'absolute', left, top, width: 450, height: 150, boxSizing: 'border-box', borderRadius: 24, border: `4px solid ${colors.red}`, background: `${colors.red}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 40, color: colors.white }}>
          {label}
        </Appear>
      );
    })}
    <HandLine text="It runs commands as you." atSecond={5.4} top={620} color={colors.amber} size={56} />
  </Scene>
);

// ---------- The container box with three gates ----------
type Gate = 'mounts' | 'secrets' | 'network';
const GATES: Gate[] = ['mounts', 'secrets', 'network'];

const ContainerBox: React.FC<{ active?: Gate; chip?: string }> = ({ active, chip }) => (
  <>
    <div style={{ position: 'absolute', top: 20, left: 70, width: 940, height: 230, boxSizing: 'border-box', borderRadius: 30, border: `5px solid ${colors.green}`, background: '#0f172a', textAlign: 'center' }}>
      <div style={{ fontFamily: monoFont, fontSize: 30, color: colors.green, margin: '20px 0 26px' }}>dev container · devcontainer.json</div>
      <AgentChip label={chip} />
    </div>
    {GATES.map((gate, index) => {
      const isActive = gate === active;
      return (
        <div key={gate} style={{ position: 'absolute', top: 216, left: 100 + index * 305, width: 270, height: 68, boxSizing: 'border-box', borderRadius: 34, border: `4px solid ${isActive ? colors.amber : colors.border}`, background: isActive ? colors.amber : colors.surface, boxShadow: isActive ? `0 0 50px ${colors.amber}88` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 32, color: isActive ? colors.background : colors.muted }}>
          {index + 1} · {gate}
        </div>
      );
    })}
  </>
);

export const ThreeDecisions: React.FC = () => (
  <Scene>
    <Appear atSecond={0.2}>
      <ContainerBox />
    </Appear>
    <HandLine text="Inside: only what you hand in." atSecond={2.4} top={360} color={colors.green} size={58} />
    <HandLine text="One file. Three decisions." atSecond={6.0} top={500} size={54} />
  </Scene>
);

const Row: React.FC<{ allowed: boolean; text: string; atSecond: number }> = ({ allowed, text, atSecond }) => (
  <Appear atSecond={atSecond} style={{ display: 'flex', gap: 24, padding: '0 32px', lineHeight: '62px', color: allowed ? colors.white : colors.muted }}>
    <span style={{ color: allowed ? colors.green : colors.red, fontWeight: 700 }}>{allowed ? '✓' : '✗'}</span>
    {text}
  </Appear>
);

const Decision: React.FC<{ gate: Gate; allowed: string[]; blocked: string[]; proof: string }> = ({ gate, allowed, blocked, proof }) => (
  <Scene>
    <ContainerBox active={gate} />
    <div style={{ position: 'absolute', top: 320, left: 70, width: 940, fontFamily: monoFont, fontSize: 34 }}>
      {allowed.map((text, index) => (
        <Row key={text} allowed text={text} atSecond={0.5 + index * 0.3} />
      ))}
      {blocked.map((text, index) => (
        <Row key={text} allowed={false} text={text} atSecond={2 + index * 0.3} />
      ))}
    </div>
    <Appear atSecond={3.6} style={{ position: 'absolute', top: 660, left: 70, width: 940, boxSizing: 'border-box', padding: '16px 0', borderRadius: 20, border: `3px solid ${colors.green}`, textAlign: 'center', fontFamily: monoFont, fontSize: 28, color: colors.green }}>
      {proof}
    </Appear>
  </Scene>
);

export const Mounts: React.FC = () => (
  <Decision gate="mounts" allowed={['the project folder']} blocked={['your home directory', 'your SSH keys']} proof="tested: ls ~/.ssh → No such file" />
);

export const Secrets: React.FC = () => (
  <Decision gate="secrets" allowed={['one short-lived repo token']} blocked={['your personal token', 'your cloud credentials']} proof="tested: GH_TOKEN is the only secret" />
);

export const Network: React.FC = () => (
  <Decision gate="network" allowed={['api.anthropic.com', 'GitHub', 'repo.maven.apache.org', 'repo1.maven.org']} blocked={['everything else']} proof="example.com blocked · BUILD SUCCESS" />
);

// ---------- Other agents and the takeaway ----------
const AGENTS = ['Claude Code', 'Copilot CLI', 'Codex', 'Gemini CLI'];

export const OpenStandard: React.FC = () => (
  <Scene>
    {AGENTS.map((agent, index) => (
      <Appear key={agent} atSecond={0.4 + index * 0.5} style={{ position: 'absolute', top: index < 2 ? 20 : 140, left: index % 2 === 0 ? 70 : 560, width: 450, textAlign: 'center' }}>
        <AgentChip label={agent} />
      </Appear>
    ))}
    <HandLine text="Same container. Swap the model domain." atSecond={2.6} top={270} size={46} />
    <Appear atSecond={4.8} style={{ position: 'absolute', top: 400, left: 70, width: 940, boxSizing: 'border-box', padding: '36px 20px', borderRadius: 30, border: `5px solid ${colors.amber}`, background: `${colors.amber}14`, textAlign: 'center', fontFamily: headingFont, fontWeight: 700, fontSize: 48, lineHeight: 1.4, color: colors.white }}>
      What is inside,
      <br />
      the agent can read.
      <br />
      <span style={{ color: colors.amber }}>Keep the inside small.</span>
    </Appear>
  </Scene>
);

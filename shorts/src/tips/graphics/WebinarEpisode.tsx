import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { FPS, colors, headingFont, monoFont } from '../../theme';

// Episode 10 "Verification Is the New Bottleneck": webinar announcement.
// Facts (date, time, format, seats, Zoom) match content/lp/agentic-testing-live-webinar.md.
// No measured numbers: the road and the queue only illustrate the relation "writing is fast, verifying is slow".
export const webinarFacts = {
  timeCet: '17:00 CET',
  timeUtc: '16:00 UTC',
  landingPageUrl: 'pragmatech.digital/lp/agentic-testing-live-webinar',
};

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

// ---------- Scene 1: Formula 1 engine on a bumpy road ----------
const ROAD_Y = 470;
const BUMPS = [
  { centerX: 560, halfWidth: 110, height: 60, label: 'slow builds', appearAt: 3.2 },
  { centerX: 880, halfWidth: 110, height: 60, label: 'untrusted tests', appearAt: 5.4 },
];

const roadHeightAt = (x: number) =>
  BUMPS.reduce((sum, bump) => {
    const distance = Math.abs(x - bump.centerX);
    return distance < bump.halfWidth ? sum + bump.height * 0.5 * (1 + Math.cos((distance / bump.halfWidth) * Math.PI)) : sum;
  }, 0);

export const BumpyRoad: React.FC = () => {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;
  // Fast on the smooth part, then slower and slower in front of each bump
  const carX = interpolate(seconds, [0.2, 2.8, 4.6, 6.4, 8.6], [20, 380, 450, 640, 700], clamp);
  const wheelBase = 150;
  const rearY = ROAD_Y - roadHeightAt(carX);
  const frontY = ROAD_Y - roadHeightAt(carX + wheelBase);
  const tilt = (Math.atan2(frontY - rearY, wheelBase) * 180) / Math.PI;
  const speedLineOpacity = interpolate(seconds, [0.4, 2.2, 3.6], [0, 1, 0], clamp);
  const roadPath = Array.from({ length: 109 }, (_, step) => {
    const x = step * 10;
    return `${step === 0 ? 'M' : 'L'} ${x} ${ROAD_Y - roadHeightAt(x)}`;
  }).join(' ');
  const labelEntrance = (appearAt: number) => spring({ frame: frame - appearAt * FPS, fps: FPS, config: { damping: 14 } });

  return (
    <svg width={1080} height={740} viewBox="0 0 1080 740">
      <text x={540} y={92} textAnchor="middle" fontFamily={headingFont} fontWeight={700} fontSize={50} fill={colors.green}>
        Hundreds of lines in minutes
      </text>
      <path d={`${roadPath} V 740 H 0 Z`} fill={colors.surface} />
      <path d={roadPath} fill="none" stroke={colors.border} strokeWidth={8} />
      {BUMPS.map((bump) => {
        const entrance = labelEntrance(bump.appearAt);
        const labelY = ROAD_Y + 100 + BUMPS.indexOf(bump) * 100;
        return (
          <g key={bump.label} opacity={entrance} transform={`translate(${Math.min(bump.centerX, 800)} ${labelY - (1 - entrance) * 30})`}>
            <rect x={-150} y={-46} width={300} height={72} rx={36} fill={colors.background} stroke={colors.red} strokeWidth={4} />
            <text y={4} textAnchor="middle" fontFamily={monoFont} fontWeight={700} fontSize={32} fill={colors.red}>
              {bump.label}
            </text>
          </g>
        );
      })}
      <g transform={`translate(${carX} ${rearY}) rotate(${tilt})`}>
        {[0, 1, 2].map((index) => (
          <line key={index} x1={-30 - index * 40} y1={-30 - index * 16} x2={-110 - index * 40} y2={-30 - index * 16} stroke={colors.cyan} strokeWidth={6} strokeLinecap="round" opacity={speedLineOpacity} />
        ))}
        <path d="M 0 -26 L 14 -52 L 66 -60 L 92 -88 L 118 -60 L 146 -52 L 160 -26 Z" fill={colors.red} />
        <path d="M 74 -64 L 92 -86 L 110 -64 Z" fill={colors.background} />
        <rect x={-10} y={-76} width={24} height={46} rx={4} fill={colors.white} />
        <rect x={124} y={-52} width={34} height={12} rx={4} fill={colors.white} />
        <circle cx={28} cy={-12} r={26} fill={colors.background} stroke={colors.white} strokeWidth={6} />
        <circle cx={134} cy={-12} r={26} fill={colors.background} stroke={colors.white} strokeWidth={6} />
      </g>
    </svg>
  );
};

// ---------- Scene 2: the queue in front of verification ----------
const SPAWN_EVERY_FRAMES = 7;
const CHIP_COUNT = 14;
const GATE_X = 600;
const GATE_SERVICE_FRAMES = 50;
const CHIP_SIZE = 40;
const QUEUE_GAP = 50;
const CHIP_ROW_Y = 330;
const FIRST_SPAWN_FRAME = 20;

// Chips arrive faster than the gate lets them through. Start and end of each chip at the gate:
const gateTimes = (() => {
  const times: Array<{ start: number; end: number }> = [];
  for (let index = 0; index < CHIP_COUNT; index += 1) {
    const arrival = FIRST_SPAWN_FRAME + index * SPAWN_EVERY_FRAMES + 40;
    const start = Math.max(arrival, index === 0 ? 0 : times[index - 1].end);
    times.push({ start, end: start + GATE_SERVICE_FRAMES });
  }
  return times;
})();

export const VerificationQueue: React.FC = () => {
  const frame = useCurrentFrame();
  const gateEntrance = spring({ frame: frame - 4, fps: FPS, config: { damping: 14 } });
  let waitingCount = 0;

  const chips = Array.from({ length: CHIP_COUNT }, (_, index) => {
    const spawnFrame = FIRST_SPAWN_FRAME + index * SPAWN_EVERY_FRAMES;
    if (frame < spawnFrame) return null;
    const { start, end } = gateTimes[index];
    const aheadCount = gateTimes.slice(0, index).filter((other) => other.end > frame).length;
    const queueX = GATE_X - 120 - aheadCount * QUEUE_GAP;
    let chipX: number;
    if (frame >= end) {
      chipX = GATE_X + 170 + (frame - end) * 14;
    } else if (frame >= start) {
      chipX = GATE_X - 120 + ((frame - start) / GATE_SERVICE_FRAMES) * 290;
    } else {
      chipX = Math.min(40 + (frame - spawnFrame) * 14, queueX);
      if (chipX >= queueX - 1) waitingCount += 1;
    }
    return <rect key={index} x={chipX} y={CHIP_ROW_Y - CHIP_SIZE / 2} width={CHIP_SIZE} height={CHIP_SIZE} rx={8} fill={frame >= end ? colors.green : colors.cyan} />;
  });

  return (
    <svg width={1080} height={740} viewBox="0 0 1080 740">
      <text x={280} y={104} textAnchor="middle" fontFamily={monoFont} fontWeight={700} fontSize={36} fill={colors.cyan}>
        AGENT WRITES
      </text>
      <text x={280} y={150} textAnchor="middle" fontFamily={monoFont} fontSize={30} fill={colors.muted}>
        fast
      </text>
      <g opacity={gateEntrance}>
        <rect x={GATE_X - 60} y={CHIP_ROW_Y - 150} width={120} height={104} rx={20} fill={colors.red} opacity={0.9} />
        <rect x={GATE_X - 60} y={CHIP_ROW_Y + 46} width={120} height={104} rx={20} fill={colors.red} opacity={0.9} />
        <text x={GATE_X} y={104} textAnchor="middle" fontFamily={monoFont} fontWeight={700} fontSize={36} fill={colors.red}>
          VERIFY
        </text>
        <text x={GATE_X} y={150} textAnchor="middle" fontFamily={monoFont} fontSize={30} fill={colors.muted}>
          slow
        </text>
      </g>
      <line x1={0} y1={CHIP_ROW_Y + 30} x2={1080} y2={CHIP_ROW_Y + 30} stroke={colors.border} strokeWidth={4} strokeDasharray="4 14" strokeLinecap="round" />
      {chips}
      <text x={540} y={610} textAnchor="middle" fontFamily={headingFont} fontWeight={700} fontSize={84} fill={waitingCount > 0 ? colors.red : colors.green}>
        {waitingCount}
      </text>
      <text x={540} y={668} textAnchor="middle" fontFamily={monoFont} fontSize={34} fill={colors.muted}>
        changes waiting for verification
      </text>
    </svg>
  );
};

// ---------- Scene 3: date card ----------
export const WebinarDateCard: React.FC = () => {
  const frame = useCurrentFrame();
  const card = spring({ frame: frame - 6, fps: FPS, config: { damping: 13 } });
  const badge = spring({ frame: frame - 2.4 * FPS, fps: FPS, config: { damping: 12 } });

  return (
    <svg width={1080} height={740} viewBox="0 0 1080 740">
      <g opacity={card} transform={`translate(540 340) scale(${0.85 + 0.15 * card}) translate(-540 -340)`}>
        <rect x={190} y={40} width={700} height={560} rx={44} fill={colors.white} />
        <path d="M 190 84 a 44 44 0 0 1 44 -44 h 612 a 44 44 0 0 1 44 44 v 96 h -700 Z" fill={colors.red} />
        <text x={540} y={150} textAnchor="middle" fontFamily={headingFont} fontWeight={700} fontSize={64} fill={colors.white}>
          DECEMBER
        </text>
        <text x={540} y={410} textAnchor="middle" fontFamily={headingFont} fontWeight={700} fontSize={250} fill={colors.background}>
          17
        </text>
        <text x={540} y={490} textAnchor="middle" fontFamily={headingFont} fontWeight={700} fontSize={54} fill="#475569">
          Thursday · {webinarFacts.timeCet}
        </text>
        <text x={540} y={552} textAnchor="middle" fontFamily={monoFont} fontSize={32} fill="#64748b">
          {webinarFacts.timeUtc}
        </text>
      </g>
      <g opacity={badge} transform={`translate(540 ${672 + (1 - badge) * 20})`}>
        <rect x={-300} y={-40} width={600} height={80} rx={40} fill="none" stroke={colors.green} strokeWidth={4} />
        <text y={12} textAnchor="middle" fontFamily={monoFont} fontWeight={700} fontSize={34} fill={colors.white}>
          FREE · LIVE · 45 + 15 MIN
        </text>
      </g>
    </svg>
  );
};

// ---------- Scene 4: three things you get ----------
const AGENDA = [
  { title: 'My Claude Code setup', detail: 'how I build with agents', appearAt: 1.0, color: colors.cyan },
  { title: 'A fast test suite', detail: 'matters even more with agents', appearAt: 5.4, color: colors.green },
  { title: 'Tests that verify', detail: 'not just mirror the code', appearAt: 10.2, color: colors.amber },
];

export const WebinarAgenda: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg width={1080} height={740} viewBox="0 0 1080 740">
      {AGENDA.map((item, index) => {
        const entrance = spring({ frame: frame - item.appearAt * FPS, fps: FPS, config: { damping: 14 } });
        return (
          <g key={item.title} opacity={entrance} transform={`translate(${80 + (1 - entrance) * -150} ${30 + index * 230})`}>
            <rect width={920} height={190} rx={32} fill={colors.surface} stroke={item.color} strokeWidth={4} />
            <circle cx={96} cy={95} r={50} fill={item.color} />
            <text x={96} y={116} textAnchor="middle" fontFamily={headingFont} fontWeight={700} fontSize={62} fill={colors.background}>
              {index + 1}
            </text>
            <text x={186} y={92} fontFamily={headingFont} fontWeight={700} fontSize={52} fill={colors.white}>
              {item.title}
            </text>
            <text x={186} y={142} fontFamily={monoFont} fontSize={32} fill={colors.muted}>
              {item.detail}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

// ---------- Scene 5: seats and link (text, because links in Shorts are not clickable) ----------
const SEAT_BADGES = [
  { label: 'LIVE ON ZOOM', color: colors.cyan, appearAt: 0.3 },
  { label: 'MAX. 50 SEATS', color: colors.amber, appearAt: 1.4 },
  { label: 'NO RECORDING', color: colors.red, appearAt: 2.5 },
];

export const WebinarSeats: React.FC = () => {
  const frame = useCurrentFrame();
  const linkEntrance = spring({ frame: frame - 4 * FPS, fps: FPS, config: { damping: 14 } });
  return (
    <svg width={1080} height={740} viewBox="0 0 1080 740">
      {SEAT_BADGES.map((badge, index) => {
        const entrance = spring({ frame: frame - badge.appearAt * FPS, fps: FPS, config: { damping: 12 } });
        return (
          <g key={badge.label} opacity={entrance} transform={`translate(540 ${70 + index * 112}) scale(${0.7 + 0.3 * entrance})`}>
            <rect x={-330} y={-42} width={660} height={84} rx={42} fill="none" stroke={badge.color} strokeWidth={4} />
            <circle cx={-280} cy={0} r={13} fill={badge.color} />
            <text x={22} y={12} textAnchor="middle" fontFamily={monoFont} fontWeight={700} fontSize={34} fill={colors.white}>
              {badge.label}
            </text>
          </g>
        );
      })}
      <g opacity={linkEntrance} transform={`translate(0 ${(1 - linkEntrance) * 30})`}>
        <rect x={60} y={420} width={960} height={190} rx={34} fill={colors.surface} stroke={colors.border} strokeWidth={3} />
        <text x={540} y={486} textAnchor="middle" fontFamily={monoFont} fontSize={30} fill={colors.muted}>
          Save your free seat. Link in the description:
        </text>
        <text x={540} y={560} textAnchor="middle" fontFamily={monoFont} fontWeight={700} fontSize={28} fill={colors.white}>
          {webinarFacts.landingPageUrl}
        </text>
      </g>
    </svg>
  );
};

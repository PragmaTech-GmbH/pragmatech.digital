import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { colors, headingFont, monoFont } from '../theme';
import { Curve, MiniDoor, Tinsel, centered, gradientText } from './parts';

export type TerminalEntry = {
  // Grey context line, max. 36 characters
  label: string;
  // Large green result line, max. 29 characters
  result: string;
  // Colour of the result line, default green. For example red for an error.
  resultColor?: string;
};

export type ThumbnailProps = {
  // Day of December, also the number on the door
  day: number;
  // Title of the tip: 3 lines with max. 17 characters each. The last line is highlighted.
  headline: string[];
  // Graphic of the tip, either a terminal with max. 3 entries ...
  terminal?: TerminalEntry[];
  // ... or an image from the public/ folder (3:2 works best), which wins if both are set
  image?: string;
  // Optional word on the image (max. 14 characters), in the colour `imageLabelColor`
  imageLabel?: string;
  imageLabelColor?: string;
  // ... or a white card with a logo (from public/) on the left and up to 2 before/after numbers on the right.
  // Wins over `terminal`, `image` wins over both.
  logoCard?: LogoCard;
};

export type LogoCard = {
  src: string;
  // `from` in red, `to` in green, max. 6 characters each. `label` is a small line below, max. 16 characters.
  stats: Array<{ from: string; to: string; label: string }>;
};

const LogoCardGraphic: React.FC<{ card: LogoCard }> = ({ card }) => (
  <div
    style={{
      position: 'absolute',
      left: 80,
      top: 820,
      width: 920,
      height: 460,
      boxSizing: 'border-box',
      borderRadius: 30,
      background: colors.white,
      border: `5px solid ${colors.amber}`,
      boxShadow: '0 0 90px rgba(237, 178, 0, 0.35)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 44px 0 30px',
    }}
  >
    <Img src={staticFile(card.src)} style={{ height: 360, width: 'auto', display: 'block' }} />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 34, alignItems: 'center', width: 420 }}>
      {card.stats.map(({ from, to, label }) => (
        <div key={label} style={{ textAlign: 'center', lineHeight: 1 }}>
          <div style={{ fontSize: from.length + to.length <= 4 ? 120 : 56, letterSpacing: -2, whiteSpace: 'pre' }}>
            <span style={{ color: colors.red }}>{from}</span>
            <span style={{ color: '#94a3b8' }}> → </span>
            <span style={{ color: '#00a34a' }}>{to}</span>
          </div>
          <div style={{ fontSize: 36, fontWeight: 500, color: '#475569', marginTop: 10 }}>{label}</div>
        </div>
      ))}
    </div>
  </div>
);

const ImageGraphic: React.FC<{ src: string; label?: string; labelColor?: string }> = ({
  src,
  label,
  labelColor = colors.green,
}) => (
  <>
    <Img
      src={staticFile(src)}
      style={{
        position: 'absolute',
        left: 190,
        top: 812,
        width: 700,
        borderRadius: 28,
        border: `5px solid ${colors.amber}`,
        boxSizing: 'border-box',
        boxShadow: '0 0 90px rgba(237, 178, 0, 0.35)',
      }}
    />
    {label && (
      <div
        style={{
          position: 'absolute',
          left: 190,
          width: 700,
          top: 850,
          textAlign: 'center',
          fontFamily: headingFont,
          fontWeight: 700,
          fontSize: 92,
          letterSpacing: 2,
          color: labelColor,
          textShadow: `0 0 40px ${labelColor}99`,
        }}
      >
        {label}
      </div>
    )}
  </>
);

const TerminalGraphic: React.FC<{ entries: TerminalEntry[] }> = ({ entries }) => (
  <div
    style={{
      position: 'absolute',
      left: 80,
      top: 820,
      width: 920,
      borderRadius: 30,
      overflow: 'hidden',
      background: '#0f172a',
      border: `3px solid ${colors.border}`,
      fontFamily: monoFont,
    }}
  >
    <div style={{ display: 'flex', gap: 14, padding: '18px 30px', background: colors.surface }}>
      {[colors.red, colors.amber, colors.green].map((dotColor) => (
        <div key={dotColor} style={{ width: 24, height: 24, borderRadius: 12, background: dotColor }} />
      ))}
    </div>
    <div style={{ padding: '20px 40px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      {entries.map(({ label, result, resultColor = colors.green }) => (
        <div key={label} style={{ whiteSpace: 'pre' }}>
          <div style={{ fontSize: 38, color: colors.muted }}>{label}</div>
          <div style={{ fontSize: 46, color: resultColor }}>{result}</div>
        </div>
      ))}
    </div>
  </div>
);

// Green tinsel only at the top, the lower part belongs to the door
const TOP_GARLAND: Curve[] = [
  [[-20, 60], [120, 280], [400, 280], [540, 90]],
  [[540, 90], [680, 280], [960, 280], [1100, 60]],
];

// Some YouTube grids crop the top and bottom, thus all text stays between y=285 and y=1640
export const AdventThumbnail: React.FC<ThumbnailProps> = ({ day, headline, terminal = [], image, imageLabel, imageLabelColor, logoCard }) => (
  <AbsoluteFill
    style={{
      backgroundColor: colors.background,
      backgroundImage: [
        'radial-gradient(circle at 50% 52%, rgba(23, 166, 83, 0.22), transparent 55%)',
        'radial-gradient(rgba(148, 163, 184, 0.16) 2px, transparent 2px)',
      ].join(', '),
      backgroundSize: '100% 100%, 56px 56px',
      fontFamily: headingFont,
      fontWeight: 700,
    }}
  >
    <Tinsel curves={TOP_GARLAND} />
    <div style={{ ...centered, top: 295, fontSize: 70, ...gradientText }}>Agentic Advent</div>
    <div style={{ ...centered, top: 420, fontSize: 106, lineHeight: 1.14, letterSpacing: -3, color: colors.white }}>
      {headline.map((line, index) => (
        <div key={line} style={index === headline.length - 1 ? gradientText : undefined}>
          {line}
        </div>
      ))}
    </div>
    {image ? (
      <ImageGraphic src={image} label={imageLabel} labelColor={imageLabelColor} />
    ) : logoCard ? (
      <LogoCardGraphic card={logoCard} />
    ) : (
      <TerminalGraphic entries={terminal} />
    )}
    {/* With an image the door is smaller and lower, so there is a gap above and below it */}
    <div style={image ? { position: 'absolute', left: 400, top: 1350 } : { position: 'absolute', left: 390, top: 1328 }}>
      {image ? <MiniDoor day={day} width={280} height={290} /> : <MiniDoor day={day} width={300} height={325} />}
    </div>
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 18,
        background: `linear-gradient(90deg, ${colors.blue}, ${colors.cyan})`,
      }}
    />
  </AbsoluteFill>
);

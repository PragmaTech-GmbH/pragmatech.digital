import { loadFont as loadMonoFont } from '@remotion/google-fonts/JetBrainsMono';
import { loadFont as loadHeadingFont } from '@remotion/google-fonts/SpaceGrotesk';

export const { fontFamily: monoFont } = loadMonoFont('normal', { weights: ['400', '700'], subsets: ['latin'] });
export const { fontFamily: headingFont } = loadHeadingFont('normal', { weights: ['500', '700'], subsets: ['latin'] });

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;


// Same values as the dark palette of the pragmatech Marp theme
export const colors = {
  background: '#0a0e16',
  surface: '#1e293b',
  border: '#2b3a52',
  text: '#e2e8f0',
  muted: '#94a3b8',
  white: '#ffffff',
  cyan: '#22d0eb',
  blue: '#0ea5e9',
  green: '#00c758',
  red: '#fb2c36',
  amber: '#edb200',
};


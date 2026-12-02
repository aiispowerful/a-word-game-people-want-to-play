// LEFTWORD configuration: logical 1280x720 playfield, fixed 60 Hz step, editorial palette, and scoring.

export const WIDTH = 1280;
export const HEIGHT = 720;
export const STEP = 1 / 60;

export const MIN_STRIKE_SHARE = 0.40;
export const MAX_STRIKE_SHARE = 0.84;
export const ROUNDS_PER_SET = 3;

export const BEST_KEY = 'leftword_best_v1';

export const PALETTE = {
  desk: '#25211e',
  deskEdge: '#1a1714',
  paper: '#f5efe2',
  paperDark: '#ebe2ce',
  paperBorder: '#c9bda4',
  ink: '#1b1917',
  inkMuted: '#635c53',
  inkFaint: '#9c9284',
  red: '#c62828',
  redSoft: 'rgba(198, 40, 40, 0.14)',
  redLine: '#d32f2f',
  green: '#1b7a43',
  greenSoft: 'rgba(27, 122, 67, 0.13)',
  amber: '#b45309',
  amberSoft: 'rgba(180, 83, 9, 0.14)',
  slip: '#fffdf7',
  slipBorder: '#d6c8ad',
  cardBg: '#fdf9f0',
  cardBorder: '#bfa982',
  cursor: '#1d4ed8',
  cursorSoft: 'rgba(29, 78, 216, 0.14)',
  button: '#2c2622',
  buttonHover: '#3f3630',
  buttonText: '#f7f2e7',
};

export const FONTS = {
  serif: 'Georgia, "Times New Roman", serif',
  sans: '"Segoe UI", system-ui, -apple-system, sans-serif',
  mono: 'Consolas, "Cascadia Mono", ui-monospace, monospace',
};

export const SCORE = {
  themeBonus: 120,
  efficiencyScale: 100,
  streakBonus: 40,
};

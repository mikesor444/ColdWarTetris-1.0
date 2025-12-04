export const BOARD_COLS = 10;
export const BOARD_ROWS = 20;
export const LEVEL_MAX = 100;

const START_SPEED_MS = 900;
const MIN_SPEED_MS = 120;

export type TetrominoColorMap = Record<"I" | "O" | "T" | "S" | "Z" | "J" | "L", string>;

// Smoothly ramps from ~900ms at level 1 to ~120ms near level 100.
export function getSpeedForLevel(level: number): number {
  const clamped = Math.min(Math.max(level, 1), LEVEL_MAX);
  const progress = (clamped - 1) / (LEVEL_MAX - 1); // 0 to 1
  const eased = Math.pow(progress, 1.2); // slightly accelerating curve
  return Math.round(START_SPEED_MS - (START_SPEED_MS - MIN_SPEED_MS) * eased);
}

export const TETROMINO_COLORS: TetrominoColorMap = {
  I: "#f49d37", // vibrant orange
  O: "#f2d16b", // warm yellow
  T: "#cbb59d", // soft beige
  S: "#2f9e73", // emerald green
  Z: "#b77939", // rich brown
  J: "#d2a76f", // golden beige
  L: "#f7b267", // bright amber-orange
};

import { LEVEL_MAX } from "./config";
import { Board } from "./board";
import { TetrominoShape } from "./tetrominos";

export interface GameState {
  level: number;
  score: number;
  totalLines: number;
  isGameOver: boolean;
}

// Raise the level every N cleared lines until LEVEL_MAX.
export const LINES_PER_LEVEL = 10;

export function createInitialState(): GameState {
  return {
    level: 1,
    score: 0,
    totalLines: 0,
    isGameOver: false,
  };
}

export function updateStateOnLock(state: GameState, linesCleared: number): GameState {
  // Simple scoring: reward multi-line clears more and scale by level.
  const lineRewards = [0, 100, 300, 500, 800];
  const reward = lineRewards[linesCleared] ?? lineRewards[lineRewards.length - 1];
  const scoreGain = reward * state.level;

  return {
    ...state,
    score: state.score + scoreGain,
    totalLines: state.totalLines + linesCleared,
  };
}

export function levelUpIfNeeded(state: GameState): GameState {
  const targetLevel = Math.min(LEVEL_MAX, Math.floor(state.totalLines / LINES_PER_LEVEL) + 1);
  if (targetLevel !== state.level) {
    return { ...state, level: targetLevel };
  }
  return state;
}

export interface PublicGameView {
  board: Board;
  currentPiece: TetrominoShape;
  nextPiece: TetrominoShape;
  state: GameState;
}

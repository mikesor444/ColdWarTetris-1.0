import { BOARD_COLS, BOARD_ROWS } from "./config";
import { Board, canMove, clearFullLines, createEmptyBoard, mergePieceIntoBoard } from "./board";
import { GameState, createInitialState, levelUpIfNeeded, updateStateOnLock } from "./gameState";
import { TetrominoShape, getRandomTetromino, rotateClockwise } from "./tetrominos";

export interface InternalGame {
  board: Board;
  currentPiece: TetrominoShape;
  nextPiece: TetrominoShape;
  state: GameState;
}

export function initGame(): InternalGame {
  const board = createEmptyBoard(BOARD_COLS, BOARD_ROWS);
  const currentPiece = getRandomTetromino();
  const nextPiece = getRandomTetromino();
  return {
    board,
    currentPiece,
    nextPiece,
    state: createInitialState(),
  };
}

export function resetGame(): InternalGame {
  return initGame();
}

export function tick(game: InternalGame): InternalGame {
  if (game.state.isGameOver) return game;

  if (canMove(game.currentPiece, game.board, 0, 1)) {
    return {
      ...game,
      currentPiece: { ...game.currentPiece, y: game.currentPiece.y + 1 },
    };
  }

  const lockedBoard = mergePieceIntoBoard(game.currentPiece, game.board);
  const { board: clearedBoard, linesCleared } = clearFullLines(lockedBoard);
  const scoredState = updateStateOnLock(game.state, linesCleared);
  const updatedState = levelUpIfNeeded(scoredState);

  const newCurrentPiece = { ...game.nextPiece };
  const nextPiece = getRandomTetromino();

  const collisionOnSpawn = !canMove(newCurrentPiece, clearedBoard, 0, 0);
  return {
    board: clearedBoard,
    currentPiece: newCurrentPiece,
    nextPiece,
    state: collisionOnSpawn ? { ...updatedState, isGameOver: true } : updatedState,
  };
}

export function moveLeft(game: InternalGame): InternalGame {
  if (game.state.isGameOver) return game;
  if (!canMove(game.currentPiece, game.board, -1, 0)) return game;
  return { ...game, currentPiece: { ...game.currentPiece, x: game.currentPiece.x - 1 } };
}

export function moveRight(game: InternalGame): InternalGame {
  if (game.state.isGameOver) return game;
  if (!canMove(game.currentPiece, game.board, 1, 0)) return game;
  return { ...game, currentPiece: { ...game.currentPiece, x: game.currentPiece.x + 1 } };
}

export function rotateCurrent(game: InternalGame): InternalGame {
  if (game.state.isGameOver) return game;
  const rotated = rotateClockwise(game.currentPiece);
  if (!canMove(game.currentPiece, game.board, 0, 0, 1)) return game;
  return { ...game, currentPiece: rotated };
}

// Soft drop: reuse tick logic to move down once (or lock if blocked).
export function softDrop(game: InternalGame): InternalGame {
  return tick(game);
}

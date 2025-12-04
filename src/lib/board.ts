import { BOARD_COLS, BOARD_ROWS } from "./config";
import { TetrominoShape, TetrominoType, rotateClockwise } from "./tetrominos";

export type Cell = { type: TetrominoType | null };
export type Board = Cell[][];

export function createEmptyBoard(cols: number = BOARD_COLS, rows: number = BOARD_ROWS): Board {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({ type: null as TetrominoType | null })),
  );
}

function applyRotation(piece: TetrominoShape, rotationChange: number): TetrominoShape {
  let rotated = piece;
  for (let i = 0; i < rotationChange; i += 1) {
    rotated = rotateClockwise(rotated);
  }
  return rotated;
}

export function canMove(
  piece: TetrominoShape,
  board: Board,
  dx: number,
  dy: number,
  rotationChange: number = 0,
): boolean {
  const testPiece = rotationChange ? applyRotation(piece, rotationChange) : piece;
  const { matrix } = testPiece;

  for (let row = 0; row < matrix.length; row += 1) {
    for (let col = 0; col < matrix[row].length; col += 1) {
      if (!matrix[row][col]) continue;
      const newX = testPiece.x + dx + col;
      const newY = testPiece.y + dy + row;

      if (newX < 0 || newX >= board[0].length) return false;
      if (newY >= board.length) return false;
      if (newY >= 0 && board[newY][newX].type) return false;
    }
  }
  return true;
}

export function mergePieceIntoBoard(piece: TetrominoShape, board: Board): Board {
  const next = board.map((row) => row.map((cell) => ({ ...cell })));
  for (let row = 0; row < piece.matrix.length; row += 1) {
    for (let col = 0; col < piece.matrix[row].length; col += 1) {
      if (!piece.matrix[row][col]) continue;
      const x = piece.x + col;
      const y = piece.y + row;
      if (y >= 0 && y < next.length && x >= 0 && x < next[0].length) {
        next[y][x] = { type: piece.type };
      }
    }
  }
  return next;
}

export function clearFullLines(board: Board): { board: Board; linesCleared: number } {
  const rows: Board = [];
  let linesCleared = 0;

  for (let row = 0; row < board.length; row += 1) {
    const isFull = board[row].every((cell) => cell.type !== null);
    if (isFull) {
      linesCleared += 1;
    } else {
      rows.push(board[row]);
    }
  }

  while (rows.length < board.length) {
    rows.unshift(Array.from({ length: board[0].length }, () => ({ type: null as TetrominoType | null })));
  }

  return { board: rows, linesCleared };
}

import { BOARD_COLS } from "./config";

export type TetrominoType = "I" | "O" | "T" | "S" | "Z" | "J" | "L";

export interface TetrominoShape {
  type: TetrominoType;
  rotationIndex: number;
  matrix: number[][];
  x: number;
  y: number;
}

const SHAPES: Record<TetrominoType, number[][][]> = {
  I: [
    [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    [
      [0, 1, 0, 0],
      [0, 1, 0, 0],
      [0, 1, 0, 0],
      [0, 1, 0, 0],
    ],
  ],
  O: [
    [
      [0, 1, 1, 0],
      [0, 1, 1, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
  ],
  T: [
    [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    [
      [0, 1, 0],
      [0, 1, 1],
      [0, 1, 0],
    ],
    [
      [0, 0, 0],
      [1, 1, 1],
      [0, 1, 0],
    ],
    [
      [0, 1, 0],
      [1, 1, 0],
      [0, 1, 0],
    ],
  ],
  S: [
    [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
    [
      [0, 1, 0],
      [0, 1, 1],
      [0, 0, 1],
    ],
  ],
  Z: [
    [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
    [
      [0, 0, 1],
      [0, 1, 1],
      [0, 1, 0],
    ],
  ],
  J: [
    [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    [
      [0, 1, 1],
      [0, 1, 0],
      [0, 1, 0],
    ],
    [
      [0, 0, 0],
      [1, 1, 1],
      [0, 0, 1],
    ],
    [
      [0, 1, 0],
      [0, 1, 0],
      [1, 1, 0],
    ],
  ],
  L: [
    [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
    [
      [0, 1, 0],
      [0, 1, 0],
      [0, 1, 1],
    ],
    [
      [0, 0, 0],
      [1, 1, 1],
      [1, 0, 0],
    ],
    [
      [1, 1, 0],
      [0, 1, 0],
      [0, 1, 0],
    ],
  ],
};

function createTetromino(type: TetrominoType): TetrominoShape {
  const spawnX = Math.floor(BOARD_COLS / 2) - 2; // near center
  return {
    type,
    rotationIndex: 0,
    matrix: SHAPES[type][0],
    x: spawnX,
    y: 0,
  };
}

export function getRandomTetromino(): TetrominoShape {
  const types: TetrominoType[] = ["I", "O", "T", "S", "Z", "J", "L"];
  const index = Math.floor(Math.random() * types.length);
  return createTetromino(types[index]);
}

export function rotateClockwise(piece: TetrominoShape): TetrominoShape {
  const rotations = SHAPES[piece.type];
  const nextIndex = (piece.rotationIndex + 1) % rotations.length;
  return {
    ...piece,
    rotationIndex: nextIndex,
    matrix: rotations[nextIndex],
  };
}

export function getRotations(type: TetrominoType): number[][][] {
  return SHAPES[type];
}

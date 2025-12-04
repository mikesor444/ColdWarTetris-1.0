"use client";

import React, { useMemo } from "react";
import { Board } from "../lib/board";
import { TETROMINO_COLORS } from "../lib/config";
import { TetrominoShape, TetrominoType } from "../lib/tetrominos";

interface GameBoardProps {
  board: Board;
  currentPiece: TetrominoShape;
}

export default function GameBoard({ board, currentPiece }: GameBoardProps) {
  const boardWithPiece = useMemo(() => {
    const next = board.map((row) => row.map((cell) => cell.type));
    for (let row = 0; row < currentPiece.matrix.length; row += 1) {
      for (let col = 0; col < currentPiece.matrix[row].length; col += 1) {
        if (!currentPiece.matrix[row][col]) continue;
        const x = currentPiece.x + col;
        const y = currentPiece.y + row;
        if (y >= 0 && y < next.length && x >= 0 && x < next[0].length) {
          next[y][x] = currentPiece.type;
        }
      }
    }
    return next;
  }, [board, currentPiece]);

  const rows = boardWithPiece.length;
  const cols = boardWithPiece[0]?.length ?? 0;

  return (
    <div
      className="board-shell"
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
      }}
    >
      {boardWithPiece.map((row, rowIndex) =>
        row.map((cellType, colIndex) => (
          <Cell key={`${rowIndex}-${colIndex}`} type={cellType} />
        )),
      )}
    </div>
  );
}

function Cell({ type }: { type: TetrominoType | null | undefined }) {
  const color = type ? TETROMINO_COLORS[type] : "transparent";
  return (
    <div
      className={`cell ${type ? "cell-filled" : "cell-empty"}`}
      style={{
        backgroundColor: color,
      }}
    />
  );
}

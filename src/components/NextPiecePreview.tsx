"use client";

import React from "react";
import { TETROMINO_COLORS } from "../lib/config";
import { TetrominoShape } from "../lib/tetrominos";

interface NextPiecePreviewProps {
  nextPiece: TetrominoShape;
}

export default function NextPiecePreview({ nextPiece }: NextPiecePreviewProps) {
  const gridSize = 4;
  const matrix = nextPiece.matrix;

  return (
    <div className="preview-card">
      <div className="preview-header">
        <span className="label">Next</span>
        <strong>{nextPiece.type}</strong>
      </div>
      <div
        className="preview-grid"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: gridSize }).map((_, rowIndex) =>
          Array.from({ length: gridSize }).map((__, colIndex) => {
            const isFilled = matrix[rowIndex]?.[colIndex] === 1;
            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`preview-cell ${isFilled ? "preview-filled" : ""}`}
                style={{
                  backgroundColor: isFilled ? TETROMINO_COLORS[nextPiece.type] : "transparent",
                }}
              />
            );
          }),
        )}
      </div>
    </div>
  );
}

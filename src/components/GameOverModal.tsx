"use client";

import React from "react";

interface GameOverModalProps {
  isVisible: boolean;
  score: number;
  onReset: () => void;
}

export default function GameOverModal({ isVisible, score, onReset }: GameOverModalProps) {
  if (!isVisible) return null;

  return (
    <div className="game-over-overlay">
      <div className="game-over-card">
        <h2>Game Over</h2>
        <p className="game-over-score">Score: {score}</p>
        <button className="primary-btn" type="button" onClick={onReset}>
          Play again
        </button>
      </div>
    </div>
  );
}

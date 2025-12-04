"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getSpeedForLevel } from "../lib/config";
import {
  InternalGame,
  initGame,
  moveLeft,
  moveRight,
  resetGame,
  rotateCurrent,
  softDrop,
  tick,
} from "../lib/gameEngine";
import { PublicGameView } from "../lib/gameState";

export function useTetrisGame(): {
  gameView: PublicGameView;
  actions: {
    moveLeft: () => void;
    moveRight: () => void;
    rotate: () => void;
    drop: () => void;
    reset: () => void;
  };
} {
  const [game, setGame] = useState<InternalGame>(() => initGame());

  useEffect(() => {
    if (game.state.isGameOver) return undefined;
    const speed = getSpeedForLevel(game.state.level);
    const id = window.setInterval(() => {
      setGame((current) => tick(current));
    }, speed);
    return () => window.clearInterval(id);
  }, [game.state.level, game.state.isGameOver]);

  const handleMoveLeft = useCallback(() => setGame((g) => moveLeft(g)), []);
  const handleMoveRight = useCallback(() => setGame((g) => moveRight(g)), []);
  const handleRotate = useCallback(() => setGame((g) => rotateCurrent(g)), []);
  const handleDrop = useCallback(() => setGame((g) => softDrop(g)), []);
  const handleReset = useCallback(() => setGame(() => resetGame()), []);

  const actions = useMemo(
    () => ({
      moveLeft: handleMoveLeft,
      moveRight: handleMoveRight,
      rotate: handleRotate,
      drop: handleDrop,
      reset: handleReset,
    }),
    [handleMoveLeft, handleMoveRight, handleRotate, handleDrop, handleReset],
  );

  return {
    gameView: game,
    actions,
  };
}

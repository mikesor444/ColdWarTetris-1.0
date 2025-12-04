"use client";

import React from "react";
import { GameState } from "../lib/gameState";

interface HUDProps {
  state: GameState;
}

export default function HUD({ state }: HUDProps) {
  return (
    <div className="hud">
      <div key={`level-${state.level}`} className="hud-pill level-pulse">
        <span className="label">Level</span>
        <strong>{state.level}</strong>
      </div>
      <div className="hud-pill">
        <span className="label">Score</span>
        <strong>{state.score}</strong>
      </div>
      <div className="hud-pill">
        <span className="label">Lines</span>
        <strong>{state.totalLines}</strong>
      </div>
    </div>
  );
}

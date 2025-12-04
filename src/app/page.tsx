"use client";

import GameBoard from "../components/GameBoard";
import GameOverModal from "../components/GameOverModal";
import GameShell from "../components/GameShell";
import HUD from "../components/HUD";
import NextPiecePreview from "../components/NextPiecePreview";
import PdfButton from "../components/PdfButton";
import { useKeyboardControls } from "../hooks/useKeyboardControls";
import { useTetrisGame } from "../hooks/useTetrisGame";

export default function Home() {
  const { gameView, actions } = useTetrisGame();
  useKeyboardControls(actions);

  return (
    <div className="w-full flex items-center justify-center">
      <GameShell>
        <div className="flex flex-col h-full gap-4">
          <div className="flex items-start justify-between">
            <div className="flex flex-col">
              <span className="label">Cold War</span>
              <h1>Cold War Tetris</h1>
            </div>
            <PdfButton />
          </div>

          <HUD state={gameView.state} />

          <GameBoard board={gameView.board} currentPiece={gameView.currentPiece} />

          <div className="footer-row">
            <NextPiecePreview nextPiece={gameView.nextPiece} />
            <div className="text-right text-xs text-slate-300 leading-relaxed flex-1">
              <div>Arrow keys: move (Down = faster drop)</div>
              <div>Space: rotate</div>
              <div className="text-slate-400">Clears raise speed every 10 lines.</div>
            </div>
          </div>
        </div>

        <GameOverModal isVisible={gameView.state.isGameOver} score={gameView.state.score} onReset={actions.reset} />
      </GameShell>
    </div>
  );
}

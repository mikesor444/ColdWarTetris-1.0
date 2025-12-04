"use client";

import { useEffect } from "react";

type Actions = {
  moveLeft: () => void;
  moveRight: () => void;
  rotate: () => void;
  drop: () => void;
};

export function useKeyboardControls(actions: Actions): void {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        actions.moveLeft();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        actions.moveRight();
      } else if (event.code === "Space" || event.key === " ") {
        event.preventDefault();
        actions.rotate();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        actions.drop();
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [actions]);
}

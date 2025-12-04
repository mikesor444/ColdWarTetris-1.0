"use client";

import React from "react";

interface GameShellProps {
  children: React.ReactNode;
}

export default function GameShell({ children }: GameShellProps) {
  return (
    <div className="device-frame">
      <div className="device-inner">{children}</div>
    </div>
  );
}

import { type ReactNode } from "react";

import { WindowControls } from "./window/window-controls";

interface ITitleBarProps {
  children?: ReactNode;
}

export function TitleBar({ children }: ITitleBarProps) {
  return (
    <header
      data-tauri-drag-region
      className="flex h-16 items-center border-b border-overlay/5 bg-night-900 pl-6 select-none"
    >
      <span data-tauri-drag-region className="text-xl font-extrabold text-heading">
        Nibbo
      </span>

      <div data-tauri-drag-region className="flex h-full flex-1 items-center">
        {children}
      </div>

      <WindowControls />
    </header>
  );
}

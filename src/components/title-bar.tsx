import { type ReactNode } from "react";
import { WindowControls } from "./window/window-controls";

interface ITitleBarProps {
  children?: ReactNode
}

export function TitleBar({ children }: ITitleBarProps) {
  return (
    <header
      data-tauri-drag-region
      className="flex h-16 items-center bg-night-900 pl-6 border-b border-white/5 select-none"
    >
      <span
        data-tauri-drag-region
        className="font-extrabold text-xl text-heading"
      >
        Nibbo
      </span>

      {children}

      <div data-tauri-drag-region className="h-full flex-1" />

      <WindowControls />

    </header>
  )
}

import { WindowControls } from "./window/window-controls";

export function TitleBar() {
  return (
    <header
      data-tauri-drag-region
      className="flex h-12 items-center justify-between bg-night-900 pl-3 select-none"
    >
      <span
        data-tauri-drag-region
        className="font-extrabold text-sm text-heading">
        Nibbo
      </span>

      <WindowControls />

    </header>
  )
}

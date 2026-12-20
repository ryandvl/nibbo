import { getCurrentWindow } from "@tauri-apps/api/window";

import { WindowButton } from "./window-button";
import { MinusIcon, SquareIcon, XIcon } from "lucide-react";

const appWindow = getCurrentWindow();

export function WindowControls() {
  return (
    <div role="group" aria-label="Window controls" className="flex h-full">
      <WindowButton label="Minimize" icon={MinusIcon} onClick={() => appWindow.minimize()} />
      <WindowButton label="Maximize" icon={SquareIcon} onClick={() => appWindow.toggleMaximize()} />
      <WindowButton label="Close" icon={XIcon} onClick={() => appWindow.close()} danger />
    </div>
  );
}

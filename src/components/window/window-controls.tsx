import { useEffect, useState } from "react";

import { getCurrentWindow } from "@tauri-apps/api/window";
import { invoke } from "@tauri-apps/api/core";

import { MinusIcon, SquareIcon, XIcon } from "lucide-react";

import { WindowButton } from "./window-button";

const appWindow = getCurrentWindow();

export function WindowControls() {
  const [isTiling, setIsTiling] = useState<boolean>(true);

  useEffect(() => {
    invoke<boolean>("is_tiling").then(setIsTiling);
  }, []);

  return (
    <div role="group" aria-label="Window controls" className="flex items-center gap-1 pr-4">
      {!isTiling && (
        <>
          <WindowButton label="Minimize" icon={MinusIcon} onClick={() => appWindow.minimize()} />
          <WindowButton
            label="Maximize"
            icon={SquareIcon}
            onClick={() => appWindow.toggleMaximize()}
          />
        </>
      )}

      <WindowButton label="Close" icon={XIcon} onClick={() => appWindow.close()} danger />
    </div>
  );
}

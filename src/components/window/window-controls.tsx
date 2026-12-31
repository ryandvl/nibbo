import { useEffect, useState } from "react";

import { getCurrentWindow } from "@tauri-apps/api/window";
import { invoke, isTauri } from "@tauri-apps/api/core";

import { MinusIcon, SquareIcon, XIcon } from "lucide-react";

import { WindowButton } from "./window-button";

export function WindowControls() {
  const [isTiling, setIsTiling] = useState<boolean>(true);

  useEffect(() => {
    if (!isTauri()) return;

    invoke<boolean>("is_tiling").then(setIsTiling);
  }, []);

  if (!isTauri()) return null;

  const appWindow = getCurrentWindow();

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

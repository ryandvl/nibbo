import { useState } from "react";
import { twMerge } from "tailwind-merge";

import { PanelLeftCloseIcon, PanelLeftOpenIcon } from "lucide-react";
import { FileList } from "./file-list";

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const ToggleIcon = isCollapsed ? PanelLeftOpenIcon : PanelLeftCloseIcon;

  return (
    <aside
      className={twMerge(
        "flex shrink-0 flex-col overflow-hidden border-r border-overlay/5 bg-night-950 py-4 transition-[width] duration-200",
        isCollapsed ? "w-13.25" : "w-60",
      )}
    >
      <div
        className={twMerge(
          "flex items-center text-zinc-400",
          isCollapsed ? "justify-center" : "justify-between px-5",
        )}
      >
        {!isCollapsed && <span className="font-semibold uppercase">Files</span>}

        <button
          type="button"
          onClick={() => setIsCollapsed(!isCollapsed)}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!isCollapsed}
          aria-controls="file-list"
          className={twMerge(
            "grid size-8 place-items-center rounded-lg hover:bg-overlay/10",
            !isCollapsed && "-mr-1.5",
          )}
        >
          <ToggleIcon size={22} aria-hidden="true" />
        </button>
      </div>

      <FileList isCollapsed={isCollapsed} />
    </aside>
  );
}

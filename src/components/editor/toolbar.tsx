import { FilePlusIcon, FolderOpenIcon, KeyboardIcon, SaveIcon } from "lucide-react";
import { twMerge } from "tailwind-merge";

import { useFiles } from "@/contexts";
import { isMarkdown } from "@/lib";
import { type TViewMode } from "@/types";

import { Separator } from "@/components/separator";
import { ToolbarButton } from "./toolbar-button";
import { ThemeSwitcher } from "./theme-switcher";
import { ViewSwitcher } from "./view-switcher";

export function Toolbar() {
  const { activeFile, vimEnabled, viewMode, openFile, saveAs, saveFile, toggleVim, setViewMode } =
    useFiles();

  function handleOnChangeViewMode(newViewMode: TViewMode) {
    localStorage.setItem("view-mode", newViewMode);
    setViewMode(newViewMode);
  }

  return (
    <>
      <Separator orientation="vertical" className="mr-2 ml-4" />

      <div role="toolbar" aria-label="File actions" className="flex items-center gap-2">
        <ToolbarButton label="Open" shortcut="Ctrl+O" icon={FolderOpenIcon} onClick={openFile} />
        {activeFile && (
          <>
            <ToolbarButton label="Save" shortcut="Ctrl+S" icon={SaveIcon} onClick={saveFile} />
            <ToolbarButton
              label="Save as"
              shortcut="Ctrl+Shift+S"
              icon={FilePlusIcon}
              onClick={saveAs}
            />
          </>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2">
        {activeFile && isMarkdown(activeFile) && (
          <ViewSwitcher value={viewMode} onChange={handleOnChangeViewMode} />
        )}

        <button
          type="button"
          aria-pressed={vimEnabled}
          onClick={toggleVim}
          onMouseDown={(event) => event.preventDefault()}
          className={twMerge(
            "flex h-9 items-center gap-2 rounded-lg bg-muted/5 px-3 text-sm font-medium text-muted transition-colors duration-200 hover:bg-overlay/10",
            vimEnabled && "bg-ink-400/16 text-ink-400 hover:bg-ink-400/25",
          )}
        >
          <KeyboardIcon size={18} aria-hidden="true" />
          Vim
        </button>

        <ThemeSwitcher />
      </div>

      <Separator orientation="vertical" className="mx-3" />
    </>
  );
}

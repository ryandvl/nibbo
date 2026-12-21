import { FilePlusIcon, FolderOpenIcon, SaveIcon } from "lucide-react";

import { ToolbarButton } from "./toolbar-button";
import { Separator } from "../separator";

import { useFiles } from "../../contexts/files-context";

export function Toolbar() {
  const { openFile, saveAs, saveFile } = useFiles();

  return (
    <>
      <Separator orientation="vertical" className="mr-2 ml-4" />

      <div
        role="toolbar"
        aria-label="File actions"
        className="flex items-center justify-center gap-2"
      >
        <ToolbarButton label="Open" icon={FolderOpenIcon} onClick={openFile} />
        <ToolbarButton label="Save" icon={SaveIcon} onClick={saveFile} />
        <ToolbarButton label="Save as" icon={FilePlusIcon} onClick={saveAs} />
      </div>
    </>
  );
}

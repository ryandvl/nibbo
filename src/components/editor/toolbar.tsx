import { FilePlusIcon, FolderOpenIcon, SaveIcon } from "lucide-react";

import { ToolbarButton } from "./toolbar-button";
import { Separator } from "../separator";

export function Toolbar() {
  return (
    <>
      <Separator orientation="vertical" className="mr-2 ml-4" />

      <div
        role="toolbar"
        aria-label="File actions"
        className="flex items-center justify-center gap-2"
      >
        <ToolbarButton label="Open" icon={FolderOpenIcon} onClick={() => {}} />
        <ToolbarButton label="Save" icon={SaveIcon} onClick={() => {}} />
        <ToolbarButton label="Save as" icon={FilePlusIcon} onClick={() => {}} />
      </div>
    </>
  );
}

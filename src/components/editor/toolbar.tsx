import { FilePlusIcon, FolderOpenIcon, SaveIcon } from "lucide-react";

import { ToolbarButton } from "./toolbar-button";
import { Separator } from "../separator";

export function Toolbar() {
  return (
    <>
      <Separator orientation="vertical" className="ml-4 mr-2" />

      <div role="toolbar" aria-label="File actions" className="flex justify-center items-center gap-2">
        <ToolbarButton label="Open" icon={FolderOpenIcon} onClick={() => { }} />
        <ToolbarButton label="Save" icon={SaveIcon} onClick={() => { }} />
        <ToolbarButton label="Save as" icon={FilePlusIcon} onClick={() => { }} />
      </div>
    </>
  )
}

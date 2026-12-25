import { ask } from "@tauri-apps/plugin-dialog";

import { type IOpenFile } from "../types";

export const fileFilters = [{ name: "Text", extensions: ["txt", "md", "markdown"] }];

export function isDirty(file: IOpenFile) {
  return file.content !== file.savedContent;
}

export function confirmDiscard(message: string) {
  return ask(message, {
    title: "Unsaved changes",
    kind: "warning",
    okLabel: "Close",
    cancelLabel: "Cancel",
  });
}

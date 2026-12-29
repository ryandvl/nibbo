import { ask, message } from "@tauri-apps/plugin-dialog";

import { type IOpenFile } from "@/types";

export const fileFilters = [{ name: "Text", extensions: ["txt", "md", "markdown"] }];

export function isDirty(file: IOpenFile): boolean {
  return file.content !== file.savedContent;
}

export function confirmDiscard(message: string): Promise<boolean> {
  return ask(message, {
    title: "Unsaved changes",
    kind: "warning",
    okLabel: "Close",
    cancelLabel: "Cancel",
  });
}

export function showError(text: string) {
  return message(text, { title: "Nibbo", kind: "error" });
}

export function isMarkdown(file: IOpenFile): boolean {
  return /\.(md|markdown)$/i.test(file.name);
}

import { type EditorState } from "@codemirror/state";

import { type ICursor } from "../types";

export function padNumber(value: number): string {
  return value === 0 ? "0" : String(value).padStart(2, "0");
}

export function getCursor(state: EditorState): ICursor {
  const { head } = state.selection.main;
  const line = state.doc.lineAt(head);

  return { line: line.number, column: head - line.from + 1 };
}

export function countWords(text: string): number {
  return text.match(/\S+/g)?.length ?? 0;
}

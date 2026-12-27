import { type ICursor } from "../types";

export function padNumber(value: number): string {
  return value === 0 ? "0" : String(value).padStart(2, "0");
}

export function getCursor(text: string, index: number): ICursor {
  const lines = text.slice(0, index).split("\n");

  return { line: lines.length, column: lines[lines.length - 1].length + 1 };
}

export function countWords(text: string): number {
  return text.match(/\S+/g)?.length ?? 0;
}

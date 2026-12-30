export type TVimMode = "normal" | "insert" | "visual" | "visual line" | "visual block" | "replace";

export interface IVimModeEvent {
  mode: TVimMode;
  subMode?: "linewise" | "blockwise";
}

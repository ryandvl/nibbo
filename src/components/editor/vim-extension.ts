import { Prec } from "@codemirror/state";
import { ViewPlugin } from "@codemirror/view";
import { getCM, vim } from "@replit/codemirror-vim";

import { type TVimMode, type IVimModeEvent } from "@/types";

export function createVimExtension(onModeChange: (mode: TVimMode) => void) {
  const modeListener = ViewPlugin.define((view) => {
    const editor = getCM(view);

    function handleModeChange({ mode, subMode }: IVimModeEvent) {
      if (subMode) onModeChange(subMode === "linewise" ? "visual line" : "visual block");
      else onModeChange(mode);
    }

    onModeChange("normal");
    editor?.on("vim-mode-change", handleModeChange);

    return { destroy: () => editor?.off("vim-mode-change", handleModeChange) };
  });

  return [Prec.highest(vim()), modeListener];
}

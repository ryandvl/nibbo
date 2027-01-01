import { type TViewMode, viewModes } from "@/types";

const DEFAULT_VIEW_MODE = "split";

export function getViewMode(): TViewMode {
  const saved = localStorage.getItem("view-mode");

  const viewMode = viewModes.find((viewMode) => viewMode === saved);

  return viewMode ?? DEFAULT_VIEW_MODE;
}

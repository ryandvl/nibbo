import { useEffect } from "react";

import { getKeyCombo } from "@/lib";

export function useShortcuts(shortcuts: Map<string, () => void>) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (document.querySelector("dialog[open]")) return;

      const action = shortcuts.get(getKeyCombo(event));
      if (!action) return;

      event.preventDefault();
      event.stopPropagation();

      if (!event.repeat) action();
    }

    window.addEventListener("keydown", handleKeyDown, true);

    return () => window.removeEventListener("keydown", handleKeyDown, true);
  });
}

import { useEffect } from "react";

import { getKeyCombo } from "../lib";

export function useShortcuts(shortcuts: Map<string, () => void>) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const action = shortcuts.get(getKeyCombo(event));
      if (!action) return;

      event.preventDefault();

      action();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  });
}

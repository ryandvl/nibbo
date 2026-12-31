import { useEffect, useRef } from "react";

import { getCurrentWindow } from "@tauri-apps/api/window";
import { isTauri } from "@tauri-apps/api/core";

import { confirmDiscard } from "@/lib";

export function useCloseGuard(hasUnsavedChanges: boolean) {
  const hasUnsavedChangesRef = useRef(hasUnsavedChanges);

  useEffect(() => {
    hasUnsavedChangesRef.current = hasUnsavedChanges;
  }, [hasUnsavedChanges]);

  useEffect(() => {
    if (!isTauri()) return;

    const appWindow = getCurrentWindow();

    const unlisten = appWindow.onCloseRequested(async (event) => {
      if (!hasUnsavedChangesRef.current) return;

      event.preventDefault();

      const confirmed = await confirmDiscard("You have unsaved changes. Close anyway?");

      if (confirmed) await appWindow.destroy();
    });

    return () => {
      unlisten.then((stop) => stop());
    };
  }, []);
}

import { twMerge } from "tailwind-merge";

import { useFiles } from "@/contexts";
import { countWords, padNumber } from "@/lib";
import { type TVimMode } from "@/types";

const modeColors: Record<TVimMode, string> = {
  normal: "bg-ink-600",
  insert: "bg-emerald-700",
  visual: "bg-amber-700",
  "visual line": "bg-amber-700",
  "visual block": "bg-amber-700",
  replace: "bg-red-700",
};

export function FooterBar() {
  const { activeFile, cursor, vimEnabled, vimMode } = useFiles();

  return (
    <footer
      className={twMerge(
        "h-0 shrink-0 overflow-hidden transition-[height] duration-150 ease-out motion-reduce:transition-none",
        activeFile && "h-8 duration-200",
      )}
    >
      <div className="flex h-8 items-center gap-4 border-t border-overlay/5 bg-night-900 px-6 text-sm text-zinc-400">
        {activeFile && (
          <>
            {vimEnabled && (
              <span
                className={twMerge(
                  "rounded px-2 py-0.5 font-mono font-bold tracking-[0.06em] text-white uppercase",
                  modeColors[vimMode],
                )}
              >
                {vimMode}
              </span>
            )}
            <span>{activeFile.name}</span>

            <div className="flex-1" />

            <span>
              Ln {padNumber(cursor.line)}, Col {padNumber(cursor.column)}
            </span>
            <span>{padNumber(countWords(activeFile.content))} words</span>
          </>
        )}
      </div>
    </footer>
  );
}

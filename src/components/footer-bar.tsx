import { useFiles } from "../contexts/files-context";
import { countWords, padNumber } from "../lib";

export function FooterBar() {
  const { activeFile, cursor } = useFiles();

  if (!activeFile) return;

  return (
    <footer className="flex h-8 w-full items-center gap-4 border-t border-white/5 bg-night-900 px-6 text-sm text-zinc-400">
      <span>{activeFile.name}</span>

      <div className="flex-1" />

      <span>
        Ln {padNumber(cursor.line)}, Col {padNumber(cursor.column)}
      </span>
      <span>{padNumber(countWords(activeFile.content))} words</span>
    </footer>
  );
}

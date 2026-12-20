import { FileTextIcon, PlusIcon } from "lucide-react";
import { twMerge } from "tailwind-merge";

const files = [
  { name: "notes.txt", dirty: false },
  { name: "ideas.md", dirty: true },
];
const activeFile = "ideas.md";

interface IFileListProps {
  isCollapsed: boolean;
}

export function FileList({ isCollapsed }: IFileListProps) {
  return (
    <div id="file-list" className="mt-5 flex flex-col px-2">
      <nav aria-label="Open files" className="flex flex-col gap-1">
        {files.map((file) => (
          <button
            key={file.name}
            type="button"
            title={isCollapsed ? file.name : undefined}
            aria-current={file.name === activeFile ? "page" : undefined}
            className={twMerge(
              "flex h-9 items-center gap-3 rounded-lg px-3 text-sm text-zinc-300 transition-colors duration-200 hover:bg-white/5",
              isCollapsed && "justify-center px-0",
              file.name === activeFile && "bg-ink-400/15 text-zinc-50 hover:bg-ink-400/25",
            )}
          >
            <FileTextIcon size={16} className="shrink-0" aria-hidden="true" />
            {!isCollapsed && <span className="truncate">{file.name}</span>}
            {!isCollapsed && file.dirty && (
              <span
                role="img"
                aria-label="Unsaved changes"
                className="ml-auto size-2 shrink-0 rounded-full bg-ink-400"
              />
            )}
          </button>
        ))}
      </nav>

      <button
        type="button"
        className={twMerge(
          "mt-4 flex h-9 items-center gap-3 rounded-lg border border-dashed border-night-700 px-3 text-sm text-zinc-300 transition-colors duration-200 hover:bg-white/5",
          isCollapsed && "justify-center px-0",
        )}
      >
        <PlusIcon size={16} className="shrink-0" aria-hidden="true" />
        {!isCollapsed && <span>New file</span>}
      </button>
    </div>
  );
}

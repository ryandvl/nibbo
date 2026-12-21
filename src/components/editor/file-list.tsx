import { twMerge } from "tailwind-merge";

import { FileTextIcon, PlusIcon } from "lucide-react";

import { useFiles } from "../../contexts/files-context";

interface IFileListProps {
  isCollapsed: boolean;
}

export function FileList({ isCollapsed }: IFileListProps) {
  const { files, activeFile, newFile, selectFile } = useFiles();

  return (
    <div id="file-list" className="mt-4 flex min-h-0 flex-1 flex-col overflow-y-auto p-2">
      <nav aria-label="Open files" className="flex flex-col gap-2">
        {files.map((file) => (
          <button
            key={file.id}
            type="button"
            onClick={() => selectFile(file.id)}
            title={isCollapsed ? file.name : undefined}
            aria-current={file.id === activeFile?.id ? "page" : undefined}
            className={twMerge(
              "flex h-9 shrink-0 items-center gap-3 rounded-lg px-3 text-sm text-zinc-300 transition-colors duration-200 hover:bg-white/5",
              isCollapsed && "justify-center px-0",
              file.id === activeFile?.id && "bg-ink-400/15 text-zinc-50 hover:bg-ink-400/25",
            )}
          >
            <FileTextIcon size={16} className="shrink-0" aria-hidden="true" />
            {!isCollapsed && <span className="truncate">{file.name}</span>}
            {!isCollapsed && file.content !== file.savedContent && (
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
        onClick={newFile}
        className={twMerge(
          "mt-4 flex h-9 shrink-0 items-center gap-3 rounded-lg border border-dashed border-night-700 px-3 text-sm text-zinc-300 transition-colors duration-200 hover:bg-white/5",
          isCollapsed && "justify-center px-0",
        )}
      >
        <PlusIcon size={16} className="shrink-0" aria-hidden="true" />
        {!isCollapsed && <span>New file</span>}
      </button>
    </div>
  );
}

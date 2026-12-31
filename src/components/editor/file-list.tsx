import { twMerge } from "tailwind-merge";

import { FileTextIcon, PlusIcon, XIcon } from "lucide-react";

import { useFiles } from "@/contexts";
import { isDirty } from "@/lib";

interface IFileListProps {
  isCollapsed: boolean;
}

export function FileList({ isCollapsed }: IFileListProps) {
  const { files, activeFile, newFile, selectFile, closeFile } = useFiles();

  return (
    <div id="file-list" className="mt-4 flex min-h-0 flex-1 flex-col overflow-y-auto p-2">
      <ul aria-label="Open files" className="flex flex-col gap-2">
        {files.map((file) => (
          <li
            key={file.id}
            className={twMerge(
              "group relative flex h-9 shrink-0 items-center rounded-lg text-sm text-zinc-300 transition-colors duration-200 hover:bg-overlay/5",
              file.id === activeFile?.id && "bg-ink-400/15 text-zinc-50 hover:bg-ink-400/25",
            )}
          >
            <button
              type="button"
              aria-current={file.id === activeFile?.id ? "page" : undefined}
              title={isCollapsed ? file.name : undefined}
              onClick={() => selectFile(file.id)}
              className={twMerge(
                "flex h-full min-w-0 flex-1 items-center gap-3 rounded-lg px-3",
                isCollapsed && "justify-center px-0",
              )}
            >
              <FileTextIcon size={16} className="shrink-0" aria-hidden="true" />
              {!isCollapsed && <span className="truncate pr-6">{file.name}</span>}
            </button>

            {!isCollapsed && (
              <div className="absolute right-2 grid size-5 place-items-center">
                {isDirty(file) && (
                  <span
                    role="img"
                    aria-label="Unsaved changes"
                    className="size-2 rounded-full bg-ink-400 group-focus-within:hidden group-hover:hidden"
                  />
                )}

                <button
                  type="button"
                  aria-label={`Close ${file.name}`}
                  onClick={() => closeFile(file.id)}
                  className="absolute inset-0 grid place-items-center rounded opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 hover:bg-overlay/10"
                >
                  <XIcon size={16} aria-hidden="true" />
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>

      <button
        type="button"
        title="New file (Ctrl+N)"
        onClick={newFile}
        className={twMerge(
          "flex h-9 shrink-0 items-center gap-3 rounded-lg border border-dashed border-night-700 px-3 text-sm text-zinc-300 transition-colors duration-200 hover:bg-overlay/5",
          isCollapsed && "justify-center px-0",
          files.length && "mt-4",
        )}
      >
        <PlusIcon size={16} className="shrink-0" aria-hidden="true" />
        {!isCollapsed && <span>New file</span>}
      </button>
    </div>
  );
}

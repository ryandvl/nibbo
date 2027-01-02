import { FolderOpenIcon, PlusIcon } from "lucide-react";

import { useFiles } from "@/contexts";

import { Kbd } from "@/components/kbd";

export function EmptyEditor() {
  const { newFile, openFile } = useFiles();

  const actions = [
    { label: "New file", icon: PlusIcon, keys: ["Ctrl", "N"], onClick: newFile },
    { label: "Open file", icon: FolderOpenIcon, keys: ["Ctrl", "O"], onClick: openFile },
  ];

  return (
    <div
      onDoubleClick={newFile}
      className="flex size-full flex-col items-center justify-center gap-5 p-6 transition-opacity duration-120 ease-out select-none motion-reduce:transition-none starting:opacity-0"
    >
      <h1 className="text-lg font-semibold text-heading">No file open</h1>

      <div
        onDoubleClick={(event) => event.stopPropagation()}
        className="flex w-full max-w-70 flex-col gap-2"
      >
        {actions.map(({ label, icon: Icon, keys, onClick }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            className="flex h-11 items-center gap-3 rounded-lg bg-muted/7 px-3 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:bg-overlay/10"
          >
            <Icon size={18} aria-hidden="true" className="text-muted" />
            <span className="flex-1 text-left">{label}</span>

            <span className="flex gap-1">
              {keys.map((key) => (
                <Kbd key={key} className="min-w-5.5 px-1.5 py-0.5 text-muted">
                  {key}
                </Kbd>
              ))}
            </span>
          </button>
        ))}
      </div>

      <p className="text-[13px] text-muted">Or double-click anywhere to create one</p>
    </div>
  );
}

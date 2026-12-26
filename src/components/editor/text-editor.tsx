import { type ChangeEvent } from "react";

import { useFiles } from "../../contexts/files-context";

export function TextEditor() {
  const { activeFile, updateContent, newFile } = useFiles();

  function handleOnChange(event: ChangeEvent<HTMLTextAreaElement>) {
    updateContent(event.target.value);
  }

  if (!activeFile)
    return (
      <div
        onDoubleClick={newFile}
        className="flex size-full flex-col items-center justify-center gap-2 text-center select-none"
      >
        <span className="text-lg text-zinc-300">No file open</span>
        <span className="text-sm text-zinc-500">
          Open a file or double-click to create a new one
        </span>
      </div>
    );

  return (
    <textarea
      key={activeFile.id} // New element per file.
      aria-label="Text editor"
      spellCheck={false}
      autoFocus
      value={activeFile.content}
      onChange={handleOnChange}
      className="size-full resize-none bg-transparent p-6 font-mono text-sm leading-relaxed text-zinc-200 outline-none"
    />
  );
}

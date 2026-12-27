import { type SyntheticEvent, useDeferredValue, type ChangeEvent } from "react";

import { useFiles } from "../../contexts/files-context";
import { getCursor, isMarkdown } from "../../lib";
import { MarkdownPreview } from "./markdown-preview";

export function TextEditor() {
  const { activeFile, updateContent, newFile, setCursor } = useFiles();

  const deferredContent = useDeferredValue(activeFile?.content ?? "");

  function handleOnChange(event: ChangeEvent<HTMLTextAreaElement>) {
    updateContent(event.target.value);
  }

  function handleCursor(event: SyntheticEvent<HTMLTextAreaElement>) {
    const { value, selectionStart } = event.currentTarget;

    setCursor(getCursor(value, selectionStart));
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
    <div key={activeFile.id} className="flex h-full">
      <textarea
        aria-label="Text editor"
        spellCheck={false}
        autoFocus
        value={activeFile.content}
        onSelect={handleCursor}
        onFocus={handleCursor}
        onChange={handleOnChange}
        className="h-full min-w-0 flex-1 resize-none bg-transparent p-6 font-mono text-sm leading-relaxed text-zinc-200 outline-none"
      />

      {isMarkdown(activeFile) && <MarkdownPreview content={deferredContent} />}
    </div>
  );
}

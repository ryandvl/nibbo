import { useState, useDeferredValue, useEffect, useMemo } from "react";

import CodeMirror, { type ViewUpdate } from "@uiw/react-codemirror";
import { EditorView } from "@codemirror/view";
import { Vim } from "@replit/codemirror-vim";
import { twMerge } from "tailwind-merge";

import { useFiles } from "@/contexts";
import { getCursor, isMarkdown } from "@/lib";
import { useScrollSync } from "@/hooks";

import { editorTheme } from "./editor-theme";
import { markdownExtension } from "./markdown-extension";
import { MarkdownPreview } from "./markdown-preview";
import { createVimExtension } from "./vim-extension";

const baseExtensions = [
  EditorView.lineWrapping,
  EditorView.contentAttributes.of({ "aria-label": "Text editor" }),
];

const basicSetup = {
  lineNumbers: true,
  foldGutter: false,
  highlightActiveLine: false,
  autocompletion: false,
  closeBrackets: false,
};

export function TextEditor() {
  const [editorView, setEditorView] = useState<EditorView | null>(null);
  const [preview, setPreview] = useState<HTMLDivElement | null>(null);

  const {
    activeFile,
    vimEnabled,
    viewMode,
    updateContent,
    newFile,
    setCursor,
    saveFile,
    closeFile,
    setVimMode,
  } = useFiles();

  const deferredContent = useDeferredValue(activeFile?.content ?? "");

  const isMarkdownFile = activeFile !== undefined && isMarkdown(activeFile);
  const view = isMarkdownFile ? viewMode : "editor";
  const extensions = useMemo(
    () => [
      vimEnabled ? createVimExtension(setVimMode) : [],
      baseExtensions,
      isMarkdownFile ? markdownExtension : [],
    ],
    [vimEnabled, isMarkdownFile, setVimMode],
  );

  function handleUpdate({ state, docChanged, selectionSet, focusChanged }: ViewUpdate) {
    if (docChanged || selectionSet || focusChanged) setCursor(getCursor(state));
  }

  useEffect(() => {
    // Keeps focus on the view switcher while using its arrow keys
    if (document.activeElement?.closest("[role=radiogroup]")) return;

    if (view === "preview") preview?.focus();
    else editorView?.focus();
  }, [view, preview, editorView]);

  useScrollSync(editorView?.scrollDOM ?? null, preview);

  useEffect(() => {
    Vim.defineEx("write", "w", () => saveFile());
    Vim.defineEx("quit", "q", () => closeFile());
  });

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
      <CodeMirror
        autoFocus
        value={activeFile.content}
        height="100%"
        theme={editorTheme}
        basicSetup={basicSetup}
        extensions={extensions}
        onCreateEditor={setEditorView}
        onChange={updateContent}
        onUpdate={handleUpdate}
        className={twMerge(
          "h-full min-w-0 flex-1",
          view === "split" && "border-r border-overlay/5",
          view === "preview" && "hidden",
        )}
      />

      {view !== "editor" && <MarkdownPreview ref={setPreview} content={deferredContent} />}
    </div>
  );
}

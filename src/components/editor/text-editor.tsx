import { useDeferredValue, useEffect, useMemo } from "react";

import CodeMirror, { type ViewUpdate } from "@uiw/react-codemirror";
import { EditorView } from "@codemirror/view";
import { Prec } from "@codemirror/state";
import { Vim, vim } from "@replit/codemirror-vim";

import { useFiles } from "../../contexts/files-context";
import { getCursor, isMarkdown } from "../../lib";
import { MarkdownPreview } from "./markdown-preview";
import { editorTheme } from "./editor-theme";
import { markdownExtension } from "./markdown-extension";

const baseExtensions = [
  EditorView.lineWrapping,
  EditorView.contentAttributes.of({ "aria-label": "Text editor" }),
];

const basicSetup = {
  lineNumbers: false,
  foldGutter: false,
  highlightActiveLine: false,
  autocompletion: false,
  closeBrackets: false,
};

const vimExtension = Prec.highest(vim({ status: true }));

export function TextEditor() {
  const { activeFile, vimEnabled, updateContent, newFile, setCursor, saveFile, closeFile } =
    useFiles();

  const deferredContent = useDeferredValue(activeFile?.content ?? "");

  const isMarkdownFile = activeFile !== undefined && isMarkdown(activeFile);
  const extensions = useMemo(
    () => [vimEnabled ? vimExtension : [], baseExtensions, isMarkdownFile ? markdownExtension : []],
    [vimEnabled, isMarkdownFile],
  );

  function handleUpdate({ state, docChanged, selectionSet, focusChanged }: ViewUpdate) {
    if (docChanged || selectionSet || focusChanged) setCursor(getCursor(state));
  }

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
        onChange={updateContent}
        onUpdate={handleUpdate}
        className="h-full min-w-0 flex-1"
      />

      {isMarkdownFile && <MarkdownPreview content={deferredContent} />}
    </div>
  );
}

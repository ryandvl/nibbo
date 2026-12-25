import { type ReactNode, createContext, useContext, useEffect, useRef, useState } from "react";

import { ask, open, save } from "@tauri-apps/plugin-dialog";
import { readTextFile, writeTextFile } from "@tauri-apps/plugin-fs";
import { getCurrentWindow } from "@tauri-apps/api/window";

import { getFilename, getKeyCombo } from "../lib";

export interface IOpenFile {
  id: string;
  name: string;
  path: string | null;
  content: string;
  savedContent: string;
}

interface IFilesContext {
  files: IOpenFile[];
  activeFile: IOpenFile | undefined;
  selectFile: (id: string) => void;
  newFile: () => void;
  openFile: () => Promise<void>;
  saveFile: () => Promise<void>;
  saveAs: () => Promise<void>;
  updateContent: (content: string) => void;
  closeFile: (id?: string) => Promise<void>;
}

const FilesContext = createContext<IFilesContext | null>(null);

const filters = [{ name: "Text", extensions: ["txt", "md", "markdown"] }];

export function FilesProvider({ children }: { children: ReactNode }) {
  const [files, setFiles] = useState<IOpenFile[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeFile = files.find((file) => file.id === activeId);

  const hasUnsavedRef = useRef(false);

  useEffect(() => {
    hasUnsavedRef.current = files.some((file) => file.content !== file.savedContent);
  }, [files]);

  useEffect(() => {
    const appWindow = getCurrentWindow();

    const unlisten = appWindow.onCloseRequested(async (event) => {
      if (!hasUnsavedRef.current) return;

      event.preventDefault();

      const confirmed = await ask("You have unsaved changes. Close anyway?", {
        title: "Unsaved changes",
        kind: "warning",
        okLabel: "Close",
        cancelLabel: "Cancel",
      });

      if (confirmed) await appWindow.destroy();
    });

    return () => {
      unlisten.then((stop) => stop());
    };
  }, []);

  function newFile() {
    const id = crypto.randomUUID();

    setFiles((oldFiles) => [
      ...oldFiles,
      { id, path: null, name: "untitled.md", content: "", savedContent: "" },
    ]);

    setActiveId(id);
  }

  async function openFile() {
    const path = await open({
      multiple: false,
      filters,
    });
    if (!path) return;

    const existing = files.find((file) => file.path === path);
    if (existing) return setActiveId(existing.id);

    const content = await readTextFile(path);
    const id = crypto.randomUUID();
    const name = getFilename(path);

    setFiles((oldFiles) => [...oldFiles, { id, path, name, content, savedContent: content }]);

    setActiveId(id);
  }

  async function writeFile(file: IOpenFile, path: string) {
    await writeTextFile(path, file.content);

    setFiles((oldFiles) =>
      oldFiles.map((oldFile) =>
        oldFile.id === file.id
          ? { ...oldFile, path, name: getFilename(path), savedContent: file.content }
          : oldFile,
      ),
    );
  }

  async function saveFile() {
    if (!activeFile) return;

    const { path } = activeFile;
    if (!path) return saveAs();

    await writeFile(activeFile, path);
  }

  async function saveAs() {
    if (!activeFile) return;

    const path = await save({
      title: "Save as",
      defaultPath: activeFile.name,
      filters,
    });
    if (!path) return;

    const duplicate = files.find((file) => file.path === path && file.id !== activeFile.id);
    if (duplicate) {
      setFiles((oldFiles) => oldFiles.filter((file) => file.id !== duplicate.id));
    }

    await writeFile(activeFile, path);
  }

  function updateContent(content: string) {
    setFiles((oldFiles) =>
      oldFiles.map((file) => (file.id === activeId ? { ...file, content } : file)),
    );
  }

  async function closeFile(id: string | undefined = activeFile?.id) {
    const fileIndex = files.findIndex((file) => file.id === id);
    const file = files[fileIndex];

    if (!file) return;

    if (file.content !== file.savedContent) {
      const confirmed = await ask(`"${file.name}" has unsaved changes. Close anyway?`, {
        title: "Unsaved changes",
        kind: "warning",
        okLabel: "Close",
        cancelLabel: "Cancel",
      });

      if (!confirmed) return;
    }

    setFiles((oldFiles) => oldFiles.filter((f) => f.id !== file.id));

    if (file.id === activeId) {
      const neighbor = files[fileIndex - 1] ?? files[fileIndex + 1];

      setActiveId(neighbor?.id ?? null);
    }
  }

  function getFileIndex(id: string): number {
    return files.findIndex((file) => file.id === id);
  }

  function changeFileTab(position: number) {
    const file = files[position];
    if (!file) return;

    setActiveId(file.id);
  }

  function previousFile() {
    if (!activeFile) return;

    changeFileTab(getFileIndex(activeFile.id) - 1);
  }

  function nextFile() {
    if (!activeFile) return;

    changeFileTab(getFileIndex(activeFile.id) + 1);
  }

  const shortcuts = new Map([
    ["ctrl+shift+s", saveAs],
    ["ctrl+s", saveFile],
    ["ctrl+o", openFile],
    ["ctrl+n", newFile],
    ["ctrl+w", closeFile],
    ["ctrl+shift+tab", previousFile],
    ["ctrl+tab", nextFile],
  ]);
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const action = shortcuts.get(getKeyCombo(event));
      if (!action) return;

      event.preventDefault();

      action();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <FilesContext
      value={{
        files,
        activeFile,
        selectFile: setActiveId,
        newFile,
        openFile,
        saveFile,
        saveAs,
        updateContent,
        closeFile,
      }}
    >
      {children}
    </FilesContext>
  );
}

export function useFiles() {
  const context = useContext(FilesContext);

  if (!context) throw new Error("useFiles must be used inside FilesProvider");

  return context;
}

import { type ReactNode, createContext, useContext, useState } from "react";

import { open, save } from "@tauri-apps/plugin-dialog";
import { readTextFile, writeTextFile } from "@tauri-apps/plugin-fs";

import {
  getFilename,
  isDirty,
  fileFilters,
  confirmDiscard,
  showError,
  getViewMode,
  isMarkdown,
} from "@/lib";
import { useCloseGuard, useShortcuts } from "@/hooks";
import { type TVimMode, type ICursor, type IOpenFile, type TViewMode, viewModes } from "@/types";

interface IFilesContext {
  files: IOpenFile[];
  activeFile: IOpenFile | undefined;
  cursor: ICursor;
  vimEnabled: boolean;
  vimMode: TVimMode;
  viewMode: TViewMode;
  selectFile: (id: string) => void;
  newFile: () => void;
  openFile: () => Promise<void>;
  saveFile: () => Promise<void>;
  saveAs: () => Promise<void>;
  updateContent: (content: string) => void;
  closeFile: (id?: string) => Promise<void>;
  setCursor: (cursor: ICursor) => void;
  toggleVim: () => void;
  setVimMode: (mode: TVimMode) => void;
  setViewMode: (mode: TViewMode) => void;
}

const FilesContext = createContext<IFilesContext | null>(null);

export function FilesProvider({ children }: { children: ReactNode }) {
  const [files, setFiles] = useState<IOpenFile[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [cursor, setCursor] = useState<ICursor>({ line: 1, column: 1 });
  const [vimEnabled, setVimEnabled] = useState<boolean>(
    () => localStorage.getItem("vim") === "true",
  );
  const [vimMode, setVimMode] = useState<TVimMode>("normal");
  const [viewMode, setViewModeState] = useState<TViewMode>(getViewMode);

  const activeFile = files.find((file) => file.id === activeId);

  useCloseGuard(files.some(isDirty));

  function newFile() {
    const id = crypto.randomUUID();

    setFiles((prev) => [
      ...prev,
      { id, path: null, name: "untitled.md", content: "", savedContent: "" },
    ]);

    setActiveId(id);

    if (viewMode === "preview") setViewMode("split");
  }

  async function openFile() {
    const path = await open({
      multiple: false,
      filters: fileFilters,
    });
    if (!path) return;

    const existing = files.find((file) => file.path === path);
    if (existing) return setActiveId(existing.id);

    let content: string;

    try {
      content = await readTextFile(path);
    } catch {
      await showError(`Could not open "${getFilename(path)}".`);
      return;
    }

    const id = crypto.randomUUID();
    const name = getFilename(path);

    setFiles((prev) => [...prev, { id, path, name, content, savedContent: content }]);

    setActiveId(id);
  }

  async function writeToDisk(file: IOpenFile, path: string): Promise<boolean> {
    try {
      await writeTextFile(path, file.content);
    } catch {
      await showError(`Could not save "${getFilename(path)}".`);

      return false;
    }

    setFiles((prev) =>
      prev.map((other) =>
        other.id === file.id
          ? { ...other, path, name: getFilename(path), savedContent: file.content }
          : other,
      ),
    );

    return true;
  }

  async function saveFile() {
    if (!activeFile) return;

    const { path } = activeFile;
    if (!path) return saveAs();

    await writeToDisk(activeFile, path);
  }

  async function saveAs() {
    if (!activeFile) return;

    const path = await save({
      title: "Save as",
      defaultPath: activeFile.name,
      filters: fileFilters,
    });
    if (!path) return;

    const duplicate = files.find((file) => file.path === path && file.id !== activeFile.id);

    const saved = await writeToDisk(activeFile, path);

    if (saved && duplicate) {
      setFiles((prev) => prev.filter((file) => file.id !== duplicate.id));
    }
  }

  function updateContent(content: string) {
    setFiles((prev) => prev.map((file) => (file.id === activeId ? { ...file, content } : file)));
  }

  async function closeFile(id: string | undefined = activeFile?.id) {
    const fileIndex = files.findIndex((file) => file.id === id);
    const file = files[fileIndex];

    if (!file) return;

    if (isDirty(file)) {
      const confirmed = await confirmDiscard(`"${file.name}" has unsaved changes. Close anyway?`);

      if (!confirmed) return;
    }

    setFiles((prev) => prev.filter((other) => other.id !== file.id));

    if (file.id === activeId) {
      const neighbor = files[fileIndex - 1] ?? files[fileIndex + 1];

      setActiveId(neighbor?.id ?? null);
    }
  }

  function selectRelative(offset: number) {
    const fileIndex = files.findIndex((file) => file.id === activeId);
    const target = files[fileIndex + offset];

    if (target) setActiveId(target.id);
  }

  function toggleVim() {
    localStorage.setItem("vim", String(!vimEnabled));

    setVimEnabled(!vimEnabled);
  }

  function setViewMode(mode: TViewMode) {
    localStorage.setItem("view-mode", mode);

    setViewModeState(mode);
  }

  function nextViewMode() {
    if (!activeFile || !isMarkdown(activeFile)) return;

    const nextIndex = (viewModes.indexOf(viewMode) + 1) % viewModes.length;

    setViewMode(viewModes[nextIndex]);
  }

  const shortcuts = new Map([
    ["ctrl+shift+s", saveAs],
    ["ctrl+s", saveFile],
    ["ctrl+o", openFile],
    ["ctrl+n", newFile],
    ["ctrl+w", closeFile],
    ["ctrl+shift+tab", () => selectRelative(-1)],
    ["ctrl+tab", () => selectRelative(1)],
    ["ctrl+shift+m", nextViewMode],
  ]);
  useShortcuts(shortcuts);

  return (
    <FilesContext
      value={{
        files,
        activeFile,
        cursor,
        vimEnabled,
        vimMode,
        viewMode,
        selectFile: setActiveId,
        newFile,
        openFile,
        saveFile,
        saveAs,
        updateContent,
        closeFile,
        setCursor,
        toggleVim,
        setVimMode,
        setViewMode,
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

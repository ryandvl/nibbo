import { type ReactNode, createContext, useContext, useState } from "react";

import { open } from "@tauri-apps/plugin-dialog";
import { readTextFile } from "@tauri-apps/plugin-fs";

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
  updateContent: (content: string) => void;
}

const FilesContext = createContext<IFilesContext | null>(null);

export function FilesProvider({ children }: { children: ReactNode }) {
  const [files, setFiles] = useState<IOpenFile[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeFile = files.find((file) => file.id === activeId);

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
      filters: [{ name: "Text", extensions: ["txt", "md", "markdown"] }],
    });

    if (!path) return;

    const existing = files.find((file) => file.path === path);
    if (existing) return setActiveId(existing.id);

    const content = await readTextFile(path);
    const id = crypto.randomUUID();
    const name = path.split(/[\\/]/).pop() ?? path;

    setFiles((oldFiles) => [...oldFiles, { id, path, name, content, savedContent: content }]);

    setActiveId(id);
  }

  function updateContent(content: string) {
    setFiles((oldFiles) =>
      oldFiles.map((file) => (file.id === activeId ? { ...file, content } : file)),
    );
  }

  return (
    <FilesContext
      value={{ files, activeFile, selectFile: setActiveId, newFile, openFile, updateContent }}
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

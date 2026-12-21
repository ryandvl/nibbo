import { type ReactNode, createContext, useContext, useState } from "react";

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

  function updateContent(content: string) {
    setFiles((oldFiles) =>
      oldFiles.map((file) => (file.id === activeId ? { ...file, content } : file)),
    );
  }

  return (
    <FilesContext value={{ files, activeFile, selectFile: setActiveId, newFile, updateContent }}>
      {children}
    </FilesContext>
  );
}

export function useFiles() {
  const context = useContext(FilesContext);

  if (!context) throw new Error("useFiles must be used inside FilesProvider");

  return context;
}

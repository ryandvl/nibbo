export interface IOpenFile {
  id: string;
  name: string;
  path: string | null;
  content: string;
  savedContent: string;
}

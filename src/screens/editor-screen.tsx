import { Sidebar } from "../components/editor/sidebar";

export function EditorScreen() {
  return (
    <div className="flex min-h-0 h-full flex-1">
      <Sidebar />

      <main className="min-w-0 flex-1 bg-night-950">
        {/* TextEditor */}
      </main>
    </div>
  )
}

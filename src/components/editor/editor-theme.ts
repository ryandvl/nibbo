import { EditorView } from "@codemirror/view";

export const editorTheme = EditorView.theme(
  {
    "&": {
      height: "100%",
      backgroundColor: "transparent",
      color: "var(--color-zinc-200)",
      fontSize: "14px",
    },
    "&.cm-focused": { outline: "none" },
    ".cm-scroller": { fontFamily: "var(--font-mono)", lineHeight: "1.625" },
    ".cm-content": { padding: "24px 0", caretColor: "var(--color-ink-400)" },
    ".cm-line": { padding: "0 24px" },
    ".cm-cursor": { borderLeftColor: "var(--color-ink-400)" },
    "&.cm-focused .cm-fat-cursor": { background: "var(--color-ink-400) !important" },
    ".cm-panels": {
      backgroundColor: "var(--color-night-900)",
      color: "var(--color-zinc-300)",
    },
  },
  { dark: true },
);

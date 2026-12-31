import { EditorView } from "@codemirror/view";

export const editorTheme = EditorView.theme(
  {
    // Blinking with opacity leaves marks on WebKitGTK when switching workspaces
    "@keyframes cm-blink": { "50%": { visibility: "hidden" } },
    "@keyframes cm-blink2": { "50%": { visibility: "hidden" } },

    "&": {
      height: "100%",
      backgroundColor: "transparent",
      color: "var(--color-zinc-200)",
      fontSize: "14px",
    },
    "&.cm-focused": { outline: "none" },
    ".cm-scroller": { fontFamily: "var(--font-mono)", lineHeight: "1.625" },
    ".cm-content": { padding: "24px 0", caretColor: "var(--color-ink-400)" },
    ".cm-line": { padding: "0 16px" },
    ".cm-cursor": { borderLeftColor: "var(--color-ink-400)" },
    "&.cm-focused .cm-fat-cursor": { background: "var(--color-ink-400) !important" },
    "&:not(.cm-focused) .cm-fat-cursor": { outlineColor: "var(--color-ink-400) !important" },
    ".cm-selectionBackground, &.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":
      {
        background: "color-mix(in srgb, var(--color-ink-400) 25%, transparent)",
      },
    ".cm-selectionMatch": {
      backgroundColor: "color-mix(in srgb, var(--color-ink-400) 15%, transparent)",
    },
    ".cm-searchMatch": {
      backgroundColor: "color-mix(in srgb, var(--color-amber-300) 35%, transparent)",
    },
    ".cm-panels": {
      backgroundColor: "var(--color-night-900)",
      color: "var(--color-zinc-300)",
    },
    ".cm-vim-panel": { fontFamily: "var(--font-mono)", minHeight: "0", padding: "0" },
    ".cm-vim-panel > div:not(:has(input))": {
      position: "fixed",
      top: "80px",
      right: "16px",
      maxWidth: "min(400px, 90vw)",
      padding: "10px 16px",
      borderRadius: "8px",
      border: "1px solid var(--color-night-700)",
      backgroundColor: "var(--color-night-900)",
      cursor: "pointer",
    },
    ".cm-vim-message": {
      color: "var(--color-red-400) !important",
      whiteSpace: "pre-wrap !important",
      overflowWrap: "anywhere",
    },
    ".cm-vim-panel > div:has(input)": {
      position: "fixed",
      top: "35%",
      left: "50%",
      transform: "translateX(-50%)",
      width: "min(480px, 90vw)",
      padding: "12px 16px",
      borderRadius: "8px",
      border: "1px solid var(--color-ink-400)",
      backgroundColor: "var(--color-night-900)",
      fontSize: "16px",
    },
    ".cm-vim-panel span:has(input) ~ span": { display: "none" },
    ".cm-vim-panel input": { minWidth: "0", font: "inherit", color: "inherit" },
    ".cm-gutters": {
      backgroundColor: "transparent",
      color: "var(--color-zinc-600)",
      border: "none",
      paddingLeft: "12px",
    },
    ".cm-activeLineGutter": {
      backgroundColor: "transparent",
      color: "var(--color-ink-400)",
    },
  },
  { dark: true },
);

import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { languages } from "@codemirror/language-data";

import { tags } from "@lezer/highlight";

const heading = { color: "var(--color-ink-400)", fontWeight: "bold" };

const highlightStyle = HighlightStyle.define([
  // markdown
  { tag: tags.heading1, ...heading, fontSize: "1.75em" },
  { tag: tags.heading2, ...heading, fontSize: "1.5em" },
  { tag: tags.heading3, ...heading, fontSize: "1.25em" },
  { tag: tags.heading, ...heading },
  { tag: tags.strong, color: "var(--color-zinc-50)", fontWeight: "bold" },
  { tag: tags.emphasis, fontStyle: "italic" },
  { tag: tags.strikethrough, textDecoration: "line-through" },
  { tag: tags.link, color: "var(--color-sky-300)" },
  { tag: tags.url, color: "var(--color-sky-300)", textDecoration: "underline" },
  { tag: tags.monospace, color: "var(--color-emerald-300)" },
  { tag: tags.quote, color: "var(--color-muted)", fontStyle: "italic" },
  { tag: [tags.processingInstruction, tags.contentSeparator], color: "var(--color-zinc-500)" },

  // code blocks
  { tag: tags.comment, color: "var(--color-zinc-500)", fontStyle: "italic" },
  { tag: [tags.keyword, tags.bool, tags.null], color: "var(--color-ink-400)" },
  { tag: tags.string, color: "var(--color-emerald-300)" },
  { tag: [tags.number, tags.propertyName], color: "var(--color-amber-300)" },
  { tag: tags.function(tags.variableName), color: "var(--color-sky-300)" },
  { tag: tags.typeName, color: "var(--color-teal-300)" },
]);

export const markdownExtension = [
  markdown({ base: markdownLanguage, codeLanguages: languages }),
  syntaxHighlighting(highlightStyle),
];

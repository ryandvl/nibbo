import { type ChangeEvent, useState } from "react";

export function TextEditor() {
  const [content, setContent] = useState<string>("");

  function handleOnChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setContent(event.target.value);
  }

  return (
    <textarea
      aria-label="Text editor"
      spellCheck={false}
      value={content}
      onChange={handleOnChange}
      className="size-full resize-none bg-transparent p-6 font-mono text-sm leading-relaxed text-zinc-200 outline-none"
    />
  );
}

import { type KeyboardEvent, useRef } from "react";

import { CheckIcon, XIcon } from "lucide-react";
import { twMerge } from "tailwind-merge";

import { type TTheme, applyTheme, getTheme, themes } from "@/lib";
import { useShortcuts } from "@/hooks";
import { useTheme } from "@/contexts";

import { Separator } from "../separator";

const arrowSteps = new Map([
  ["ArrowDown", 1],
  ["ArrowUp", -1],
  ["j", 1],
  ["k", -1],
]);

export function ThemeSwitcher() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { theme, selectTheme } = useTheme();

  function handleSelect(newTheme: TTheme) {
    selectTheme(newTheme);
    closeDialog();
  }

  function openDialog() {
    dialogRef.current?.showModal();
    dialogRef.current?.querySelector<HTMLElement>("[aria-pressed=true]")?.focus();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    const step = arrowSteps.get(event.key);
    if (!step) return;

    event.preventDefault();
    if (event.repeat) return;

    const options = [...event.currentTarget.querySelectorAll<HTMLElement>("[aria-pressed]")];
    const index = options.findIndex((option) => option === document.activeElement);

    options[(index + step + options.length) % options.length].focus();
  }

  useShortcuts(new Map([["ctrl+shift+t", openDialog]]));

  return (
    <dialog
      ref={dialogRef}
      aria-label="Select theme"
      onClose={() => applyTheme(getTheme())}
      onKeyDown={handleKeyDown}
      onClick={(event) => event.target === event.currentTarget && closeDialog()}
      className="m-auto w-80 rounded-xl border border-night-700 bg-night-900 text-sm text-zinc-300 shadow-lg backdrop:bg-black/20"
    >
      <div className="flex flex-col gap-1 p-2">
        <div className="flex items-center justify-between pl-3">
          <span className="text-base font-semibold text-heading">Select theme</span>

          <button
            type="button"
            aria-label="Close theme menu"
            onClick={closeDialog}
            className="grid size-9 place-items-center rounded-lg text-muted transition-colors duration-200 hover:bg-overlay/10 hover:text-heading"
          >
            <XIcon size={18} aria-hidden="true" />
          </button>
        </div>

        <Separator className="-mx-2 my-1 w-auto bg-overlay/10" />

        {themes.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === theme}
            onMouseEnter={(event) => event.currentTarget.focus()}
            onFocus={() => applyTheme(item)}
            onClick={() => handleSelect(item)}
            className={twMerge(
              "flex h-9 w-full items-center justify-between rounded-lg pr-2.5 pl-3 capitalize transition-colors duration-200 hover:bg-overlay/10",
              item === theme && "bg-ink-400/15 font-medium text-ink-400 hover:bg-ink-400/25",
            )}
          >
            {item}
            {item === theme && <CheckIcon size={16} aria-hidden="true" />}
          </button>
        ))}
      </div>
    </dialog>
  );
}

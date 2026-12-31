import { type ToggleEvent, useState } from "react";

import { CheckIcon, PaletteIcon, XIcon } from "lucide-react";
import { twMerge } from "tailwind-merge";

import { type TTheme, applyTheme, getTheme, themes } from "@/lib";
import { Separator } from "../separator";

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<TTheme>(getTheme);

  function selectTheme(newTheme: TTheme) {
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    setTheme(newTheme);
  }

  function handleToggle(event: ToggleEvent<HTMLDivElement>) {
    if (event.newState !== "open") return;

    event.currentTarget.querySelector<HTMLElement>("[aria-pressed=true]")?.focus();
  }

  return (
    <>
      <button
        type="button"
        aria-label="Select theme"
        title="Select theme"
        popoverTarget="theme-popup"
        onMouseDown={(event) => event.preventDefault()}
        className="ml-2 grid size-9 place-items-center rounded-lg text-muted transition-colors duration-200 hover:bg-overlay/10"
      >
        <PaletteIcon size={18} aria-hidden="true" />
      </button>

      <div
        id="theme-popup"
        popover="auto"
        onToggle={handleToggle}
        className="m-auto w-80 flex-col gap-1 rounded-xl border border-night-700 bg-night-900 p-2 text-sm text-zinc-300 shadow-lg backdrop:bg-black/50 open:flex"
      >
        <div className="flex items-center justify-between pl-3">
          <span className="text-base font-semibold text-heading">Select theme</span>

          <button
            type="button"
            aria-label="Close theme menu"
            popoverTarget="theme-popup"
            popoverTargetAction="hide"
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
            popoverTarget="theme-popup"
            popoverTargetAction="hide"
            onClick={() => selectTheme(item)}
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
    </>
  );
}

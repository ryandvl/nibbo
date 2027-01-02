import { type KeyboardEvent, useRef, useState } from "react";

import {
  KeyboardIcon,
  type LucideIcon,
  MoonIcon,
  PaletteIcon,
  PencilIcon,
  SettingsIcon,
  SunIcon,
  XIcon,
} from "lucide-react";
import { twMerge } from "tailwind-merge";

import { useFiles, useTheme } from "@/contexts";
import { useShortcuts } from "@/hooks";
import { type TTheme, themes } from "@/lib";

import { SettingsRow } from "./settings-row";

type TCategory = "editor" | "theme";

interface ICategory {
  id: TCategory;
  label: string;
  icon: LucideIcon;
}

const categories: ICategory[] = [
  { id: "editor", label: "Editor", icon: PencilIcon },
  { id: "theme", label: "Theme", icon: PaletteIcon },
];

const themeIcons: Record<TTheme, LucideIcon> = { light: SunIcon, dark: MoonIcon };

const hints = [
  { keys: ["↑", "↓", "j", "k"], label: "Move" },
  { keys: ["←", "→", "h", "l"], label: "Categories" },
  { keys: ["Space", "Enter"], label: "Change" },
  { keys: ["Esc"], label: "Close" },
];

const arrowSteps = new Map([
  ["ArrowDown", 1],
  ["ArrowUp", -1],
  ["j", 1],
  ["k", -1],
]);

export function SettingsDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [category, setCategory] = useState<TCategory>("editor");

  const { vimEnabled, toggleVim } = useFiles();
  const { theme, selectTheme } = useTheme();

  function getTabs() {
    return [...(dialogRef.current?.querySelectorAll<HTMLElement>("[role=tab]") ?? [])];
  }

  function getRows() {
    return [...(dialogRef.current?.querySelectorAll<HTMLElement>("[data-settings-row]") ?? [])];
  }

  function openDialog() {
    dialogRef.current?.showModal();
    getRows()[0]?.focus();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    const { key, repeat } = event;

    const tabs = getTabs();
    const rows = getRows();
    const tabIndex = tabs.findIndex((tab) => tab === document.activeElement);
    const inTabs = tabIndex !== -1;

    if (repeat && key === "Enter") return event.preventDefault();

    if (inTabs && ["ArrowRight", "l", "Enter", " "].includes(key)) {
      event.preventDefault();
      rows[0]?.focus();

      return;
    }

    if (!inTabs && ["ArrowLeft", "h"].includes(key)) {
      event.preventDefault();
      tabs.find((tab) => tab.ariaSelected === "true")?.focus();

      return;
    }

    const step = arrowSteps.get(key);
    if (!step) return;

    event.preventDefault();

    if (inTabs) {
      const nextIndex = (tabIndex + step + tabs.length) % tabs.length;

      setCategory(categories[nextIndex].id);
      tabs[nextIndex].focus();

      return;
    }

    const rowIndex = rows.findIndex((row) => row === document.activeElement);

    rows[(rowIndex + step + rows.length) % rows.length]?.focus();
  }

  useShortcuts(new Map([["ctrl+,", openDialog]]));

  return (
    <>
      <button
        type="button"
        aria-label="Settings"
        title="Settings (Ctrl+,)"
        onClick={openDialog}
        onMouseDown={(event) => event.preventDefault()}
        className="grid size-9 place-items-center rounded-lg text-muted transition-colors duration-200 hover:bg-overlay/10"
      >
        <SettingsIcon size={18} aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Settings"
        onKeyDown={handleKeyDown}
        onClick={(event) => event.target === event.currentTarget && closeDialog()}
        className="m-auto h-110 max-h-[calc(100%-32px)] w-160 max-w-[calc(100%-32px)] overflow-hidden rounded-xl border border-night-700 bg-night-900 text-sm text-zinc-300 backdrop:bg-black/20"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between py-2 pr-2 pl-5">
            <span className="text-base font-semibold text-heading">Settings</span>

            <button
              type="button"
              aria-label="Close settings"
              title="Close (Esc)"
              onClick={closeDialog}
              className="grid size-9 place-items-center rounded-lg text-muted transition-colors duration-200 hover:bg-overlay/10 hover:text-heading"
            >
              <XIcon size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 border-y border-night-700">
            <div
              role="tablist"
              aria-label="Categories"
              aria-orientation="vertical"
              className="flex w-42 shrink-0 flex-col gap-0.5 overflow-y-auto border-r border-night-700 px-2 py-3"
            >
              {categories.map(({ id, label, icon: Icon }) => {
                const active = id === category;

                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setCategory(id)}
                    className={twMerge(
                      "flex h-9 shrink-0 items-center gap-2.5 rounded-lg px-2.5 font-medium text-muted transition-colors duration-200 hover:bg-overlay/5 focus:outline-2 focus:-outline-offset-2 focus:outline-ink-400",
                      active && "bg-ink-400/16 text-ink-400 hover:bg-ink-400/25",
                    )}
                  >
                    <Icon size={18} aria-hidden="true" />
                    {label}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              aria-label={categories.find(({ id }) => id === category)?.label}
              className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-3"
            >
              {category === "editor" && (
                <SettingsRow
                  type="switch"
                  label="Vim mode"
                  description="Edit with Vim keys."
                  icon={KeyboardIcon}
                  checked={vimEnabled}
                  onClick={toggleVim}
                />
              )}

              {category === "theme" &&
                themes.map((item) => (
                  <SettingsRow
                    key={item}
                    type="radio"
                    label={item[0].toUpperCase() + item.slice(1)}
                    icon={themeIcons[item]}
                    checked={item === theme}
                    onClick={() => selectTheme(item)}
                  />
                ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-x-3.5 gap-y-1 px-5 py-2 text-xs text-muted">
            {hints.map(({ keys, label }) => (
              <span key={label} className="flex items-center gap-1">
                {keys.map((key) => (
                  <kbd
                    key={key}
                    className="min-w-5 rounded border border-night-700 px-1 text-center font-mono text-zinc-300"
                  >
                    {key}
                  </kbd>
                ))}
                {label}
              </span>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}

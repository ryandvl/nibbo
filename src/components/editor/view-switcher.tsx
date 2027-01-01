import { type KeyboardEvent } from "react";

import { Columns2Icon, EyeIcon, type LucideIcon, PencilIcon } from "lucide-react";
import { twMerge } from "tailwind-merge";

import { type TViewMode } from "@/types";

interface IViewOption {
  mode: TViewMode;
  label: string;
  icon: LucideIcon;
  highlight: string;
}

const options: IViewOption[] = [
  { mode: "editor", label: "Editor only", icon: PencilIcon, highlight: "translate-x-0" },
  { mode: "split", label: "Split view", icon: Columns2Icon, highlight: "translate-x-full" },
  { mode: "preview", label: "Preview only", icon: EyeIcon, highlight: "translate-x-[200%]" },
];

const arrowSteps = new Map([
  ["ArrowRight", 1],
  ["ArrowDown", 1],
  ["ArrowLeft", -1],
  ["ArrowUp", -1],
]);

interface IViewSwitcherProps {
  value: TViewMode;
  onChange: (mode: TViewMode) => void;
}

export function ViewSwitcher({ value, onChange }: IViewSwitcherProps) {
  const activeIndex = options.findIndex(({ mode }) => mode === value);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = arrowSteps.get(event.key);
    if (!step) return;

    event.preventDefault();
    if (event.repeat) return;

    const nextIndex = (activeIndex + step + options.length) % options.length;

    onChange(options[nextIndex].mode);

    event.currentTarget.querySelectorAll("button")[nextIndex].focus();
  }

  return (
    <div
      role="radiogroup"
      aria-label="View mode"
      onKeyDown={handleKeyDown}
      className="relative flex h-9 shrink-0 rounded-lg border border-night-700"
    >
      <span
        aria-hidden="true"
        className={twMerge(
          "absolute inset-y-0 left-0 w-9 rounded-[7px] bg-ink-400/16 transition-transform duration-200 motion-reduce:transition-none",
          options[activeIndex].highlight,
        )}
      />

      {options.map(({ mode, label, icon: Icon }) => {
        const active = mode === value;

        return (
          <button
            key={mode}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={`${label} (Ctrl+Shift+M)`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(mode)}
            onMouseDown={(event) => event.preventDefault()}
            className={twMerge(
              "relative grid w-9 place-items-center rounded-[7px] text-muted transition-colors duration-200 focus-visible:-outline-offset-2",
              active ? "text-ink-400" : "hover:bg-overlay/10 hover:text-zinc-200",
            )}
          >
            <Icon size={18} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}

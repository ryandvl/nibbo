import { CheckIcon, type LucideIcon } from "lucide-react";
import { twMerge } from "tailwind-merge";

interface ISettingsRowProps {
  type: "switch" | "radio";
  label: string;
  description?: string;
  icon: LucideIcon;
  checked: boolean;
  onClick: () => void;
}

export function SettingsRow({
  type,
  label,
  description,
  icon: Icon,
  checked,
  onClick,
}: ISettingsRowProps) {
  const selected = type === "radio" && checked;

  return (
    <button
      type="button"
      role={type}
      aria-checked={checked}
      data-settings-row
      onClick={onClick}
      className={twMerge(
        "flex min-h-10 w-full items-center gap-3 rounded-lg p-2 text-left text-muted transition-colors duration-200 hover:bg-overlay/5 focus:outline-2 focus:-outline-offset-2 focus:outline-ink-400",
        selected && "bg-ink-400/16 text-ink-400 hover:bg-ink-400/25",
      )}
    >
      <Icon size={18} aria-hidden="true" className="shrink-0" />

      <span className="flex-1">
        <span className={twMerge("block font-medium text-heading", selected && "text-ink-400")}>
          {label}
        </span>
        {description && <span className="block text-[13px]">{description}</span>}
      </span>

      {type === "switch" && (
        <span
          aria-hidden="true"
          className={twMerge(
            "flex h-5 w-9 shrink-0 items-center rounded-full border-[1.5px] border-muted px-0.75 transition-colors duration-200",
            checked && "border-ink-400 bg-ink-400",
          )}
        >
          <span
            className={twMerge(
              "size-3 rounded-full bg-muted transition duration-200 motion-reduce:transition-none",
              checked && "translate-x-3.75 bg-night-900",
            )}
          />
        </span>
      )}

      {selected && <CheckIcon size={18} aria-hidden="true" className="shrink-0" />}
    </button>
  );
}

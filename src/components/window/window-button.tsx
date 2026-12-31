import { twMerge } from "tailwind-merge";

import { type LucideIcon } from "lucide-react";

interface IWindowButtonProps {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
  danger?: boolean;
}

export function WindowButton({ label, onClick, icon: Icon, danger }: IWindowButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={twMerge(
        "grid size-9 cursor-default place-items-center rounded-lg text-zinc-400 transition-colors duration-200 hover:bg-overlay/10 hover:text-heading",
        danger && "hover:bg-red-500/15 hover:text-red-400",
      )}
    >
      <Icon size={20} aria-hidden="true" />
    </button>
  );
}

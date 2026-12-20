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
        "grid h-full w-13 cursor-default place-items-center text-heading transition-colors duration-200",
        danger ? "text-white hover:bg-red-500" : "hover:bg-heading/10",
      )}
    >
      <Icon size={16} aria-hidden="true" />
    </button>
  );
}

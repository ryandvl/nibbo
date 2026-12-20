import { twMerge } from "tailwind-merge"

import { type LucideIcon } from "lucide-react"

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
        "grid place-items-center h-full w-13 text-heading transition-colors duration-200 cursor-default",
        danger ? "hover:bg-red-500 text-white" : "hover:bg-heading/10"
      )}
    >
      <Icon size={16} aria-hidden="true" />
    </button>
  )
}


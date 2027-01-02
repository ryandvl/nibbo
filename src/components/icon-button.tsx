import { type ComponentProps } from "react";

import { type LucideIcon } from "lucide-react";
import { twMerge } from "tailwind-merge";

interface IIconButtonProps extends ComponentProps<"button"> {
  label: string;
  icon: LucideIcon;
}

export function IconButton({ label, icon: Icon, className, ...props }: IIconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={twMerge(
        "grid size-9 place-items-center rounded-lg text-muted transition-colors duration-200 hover:bg-overlay/10 hover:text-heading",
        className,
      )}
      {...props}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
}

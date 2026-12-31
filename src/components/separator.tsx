import { twMerge } from "tailwind-merge";

interface ISeparatorProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function Separator({ orientation = "horizontal", className }: ISeparatorProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={twMerge(
        "shrink-0 rounded-full bg-overlay/15",
        orientation === "vertical" ? "h-5 w-px" : "h-px w-full",
        className,
      )}
    />
  );
}

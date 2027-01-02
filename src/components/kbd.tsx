import { type ComponentProps } from "react";

import { twMerge } from "tailwind-merge";

export function Kbd({ className, ...props }: ComponentProps<"kbd">) {
  return (
    <kbd
      className={twMerge(
        "min-w-5 rounded border border-night-700 px-1 text-center font-mono text-xs text-zinc-300",
        className,
      )}
      {...props}
    />
  );
}

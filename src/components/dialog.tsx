import { type ComponentProps } from "react";

import { twMerge } from "tailwind-merge";

import { closeDialog } from "@/lib";

export function Dialog({ className, ...props }: ComponentProps<"dialog">) {
  return (
    <dialog
      onClick={(event) => event.target === event.currentTarget && closeDialog(event.currentTarget)}
      onCancel={(event) => {
        event.preventDefault();
        closeDialog(event.currentTarget);
      }}
      className={twMerge(
        "m-auto max-h-[calc(100%-32px)] max-w-[calc(100%-32px)] overflow-hidden rounded-xl border border-night-700 bg-night-900 text-sm text-zinc-300 backdrop:bg-black/20",
        "transition-[opacity,scale] duration-200 ease-out motion-reduce:transition-none starting:open:scale-96 starting:open:opacity-0",
        "backdrop:transition-opacity backdrop:duration-200 motion-reduce:backdrop:transition-none starting:open:backdrop:opacity-0",
        "data-closing:scale-96 data-closing:opacity-0 data-closing:duration-150 data-closing:backdrop:opacity-0 data-closing:backdrop:duration-150",
        className,
      )}
      {...props}
    />
  );
}

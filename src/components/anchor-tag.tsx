import { type ComponentProps } from "react";

import { openUrl } from "@tauri-apps/plugin-opener";

export function AnchorTag({ href, children }: ComponentProps<"a">) {
  return (
    <a
      href={href}
      onClick={(event) => {
        event.preventDefault();

        if (href) openUrl(href);
      }}
    >
      {children}
    </a>
  );
}

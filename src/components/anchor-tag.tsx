import { type ComponentProps } from "react";

import { openUrl } from "@tauri-apps/plugin-opener";

export function AnchorTag({ id, href, children }: ComponentProps<"a">) {
  return (
    <a
      id={id}
      href={href}
      onClick={(event) => {
        if (href?.startsWith("#")) return;

        event.preventDefault();

        if (href) openUrl(href);
      }}
    >
      {children}
    </a>
  );
}

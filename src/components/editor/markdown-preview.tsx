import { memo } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { AnchorTag } from "../anchor-tag";
import { remarkEmptyHeadings } from "../../lib";

export const MarkdownPreview = memo(function MarkdownPreview({ content }: { content: string }) {
  return (
    <div className="relative min-w-0 flex-1 overflow-y-auto border-l border-white/5 p-6">
      <article className="prose max-w-none prose-invert">
        <Markdown
          remarkPlugins={[remarkGfm, remarkEmptyHeadings]}
          remarkRehypeOptions={{ footnoteLabelProperties: { className: ["sr-only"] } }}
          components={{
            a: AnchorTag,
          }}
        >
          {content}
        </Markdown>
      </article>
    </div>
  );
});

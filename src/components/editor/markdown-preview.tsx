import { type Ref, memo } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

import { AnchorTag } from "@/components/anchor-tag";
import { remarkEmptyHeadings } from "@/lib";

interface IMarkdownPreviewProps {
  content: string;
  ref?: Ref<HTMLDivElement>;
}

export const MarkdownPreview = memo(function MarkdownPreview({
  content,
  ref,
}: IMarkdownPreviewProps) {
  return (
    <div
      ref={ref}
      tabIndex={-1}
      className="relative min-w-0 flex-1 overflow-y-auto p-6 outline-none"
    >
      <article className="prose max-w-none dark:prose-invert">
        <Markdown
          remarkPlugins={[remarkGfm, remarkEmptyHeadings]}
          rehypePlugins={[rehypeHighlight]}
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

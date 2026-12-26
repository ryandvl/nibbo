interface IMarkdownNode {
  type: string;
  depth?: number;
  value?: string;
  children?: IMarkdownNode[];
}

export function remarkEmptyHeadings() {
  return function transform(node: IMarkdownNode) {
    if (node.type === "heading" && !node.children?.length) {
      node.type = "paragraph";
      node.children = [{ type: "text", value: "#".repeat(node.depth ?? 1) }];
      return;
    }

    node.children?.forEach(transform);
  };
}

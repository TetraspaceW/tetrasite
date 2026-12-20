import type { Nodes } from "mdast";
import { markdownToMdast } from "satteri";

const text = (n: Nodes): string => {
  if (n.type === "html") return "";
  else if (n.type === "blockquote") return n.children.map((child) => `> ${text(child)}`).join("\n");
  else if (n.type === "list")
    return n.children
      .map((item, i) => {
        const marker = n.ordered ? `${(n.start ?? 1) + i}.` : "•";
        // Indent continuation lines (e.g. nested lists) under the marker.
        return `${marker} ${text(item).replaceAll("\n", "\n  ")}`;
      })
      .join("\n");
  else if (n.type === "listItem") return n.children.map((child) => text(child)).join("\n");
  else if ("value" in n) return n.value.replace(/\s+/g, " ");
  else if ("children" in n) return n.children.map((child) => text(child)).join("");
  return "";
};

export function stripMarkdown(markdown: string): string {
  const tree = markdownToMdast(markdown, { features: { smartPunctuation: true } });
  return tree.children
    .filter((n) => n.type === "paragraph" || n.type === "blockquote" || n.type === "list")
    .map((n) => text(n))
    .join("\n\n");
}

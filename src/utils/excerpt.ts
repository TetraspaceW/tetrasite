import type { Nodes } from "mdast";
import { markdownToMdast } from "satteri";

const text = (n: Nodes): string => {
  if (n.type === "html") return "";
  else if (n.type === "blockquote") return n.children.map((child) => `> ${text(child)}`).join("\n");
  else if ("value" in n) return n.value.replace(/\s+/g, " ");
  else if ("children" in n) return n.children.map((child) => text(child)).join("");
  return "";
};

export function stripMarkdown(markdown: string): string {
  const tree = markdownToMdast(markdown, { features: { smartPunctuation: true } });
  return tree.children
    .filter((n) => n.type === "paragraph" || n.type === "blockquote")
    .map((n) => text(n))
    .join("\n\n");
}

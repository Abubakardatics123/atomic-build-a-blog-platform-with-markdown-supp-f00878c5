import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import type { TocItem } from "@/types/post";

export async function markdownToHtml(markdown: string): Promise<string> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, {
      behavior: "append",
      properties: { className: ["anchor-link"] },
      content: {
        type: "element",
        tagName: "span",
        properties: {},
        children: [{ type: "text", value: "#" }],
      },
    })
    .use(rehypeHighlight, { detect: true, ignoreMissing: true } as object)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);

  return result.toString();
}

export function extractToc(markdown: string): TocItem[] {
  const pattern = /^(#{1,4})\s+(.+)$/gm;
  const toc: TocItem[] = [];
  let match = pattern.exec(markdown);

  while (match !== null) {
    const level = match[1].length;
    const rawText = match[2];
    const text = rawText.replace(/[*_]/g, "").trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();

    toc.push({ id: id, text: text, level: level });
    match = pattern.exec(markdown);
  }

  return toc;
}

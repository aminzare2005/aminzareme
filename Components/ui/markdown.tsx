import { marked, Renderer } from "marked";
import { cn } from "@/lib/utils";

interface MarkdownProps {
  content: string;
  className?: string;
}

const renderer = new Renderer();
const defaultLinkRenderer = renderer.link.bind(renderer);
renderer.link = (token) => {
  const html = defaultLinkRenderer(token);
  if (token.href && /^https?:\/\//i.test(token.href)) {
    return html.replace(
      /^<a /,
      '<a target="_blank" rel="noopener noreferrer" '
    );
  }
  return html;
};

export function Markdown({ content, className }: MarkdownProps) {
  if (!content) return null;

  const html = marked.parse(content, {
    gfm: true,
    breaks: true,
    renderer,
  }) as string;

  return (
    <div
      className={cn("markdown-body", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export default Markdown;

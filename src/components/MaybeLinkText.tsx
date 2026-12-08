import type { MaybeLink } from "@/content/types";
import { cn } from "@/lib/utils";

interface Props {
  link: MaybeLink;
  /** Text to show instead of `link.label`. */
  children?: React.ReactNode;
  className?: string;
}

/**
 * Renders a link, or, when its URL has not been supplied yet, a visibly
 * marked placeholder that is not clickable.
 */
export function MaybeLinkText({ link, children, className }: Props) {
  const content = children ?? link.label;

  if (!link.href) {
    return (
      <span
        className={cn("placeholder-link", className)}
        title={`${link.label}: link not yet added`}
      >
        {content}
        <span className="sr-only"> (link not yet available)</span>
      </span>
    );
  }

  return (
    <a href={link.href} className={cn("link", className)}>
      {content}
    </a>
  );
}

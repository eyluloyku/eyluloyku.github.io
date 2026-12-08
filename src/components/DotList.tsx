import { Fragment } from "react";
import { cn } from "@/lib/utils";

/**
 * An inline list of short items separated by middots. Items never break
 * internally; lines wrap between items, after the separator.
 */
export function DotList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("dot-list", className)}>
      {items.map((item, i) => (
        <Fragment key={item}>
          {i > 0 && " "}
          <li>{item}</li>
        </Fragment>
      ))}
    </ul>
  );
}

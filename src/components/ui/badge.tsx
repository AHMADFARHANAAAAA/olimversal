import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

/** Small warm pill used for section eyebrows. */
export function Badge({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-clay/25 bg-clay/10 px-3 py-1 text-xs font-semibold tracking-wide text-clay-ink",
        className
      )}
      {...props}
    />
  );
}

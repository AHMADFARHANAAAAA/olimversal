import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

/** Small pill label used for section eyebrows and "featured" tags. */
export function Badge({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-semibold tracking-wide text-brand",
        className
      )}
      {...props}
    />
  );
}

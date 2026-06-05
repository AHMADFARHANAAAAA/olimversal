import { cn } from "@/lib/utils";
import { site } from "@/data/site";

/** EduOS wordmark with a gradient atom-style glyph. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 shadow-lg shadow-blue-500/30">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-white"
          fill="none"
          aria-hidden
        >
          <circle cx="12" cy="12" r="2.4" fill="currentColor" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.4"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.4"
            stroke="currentColor"
            strokeWidth="1.6"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.4"
            stroke="currentColor"
            strokeWidth="1.6"
            transform="rotate(120 12 12)"
          />
        </svg>
      </span>
      <span className="font-display text-lg font-extrabold tracking-tight">
        {site.name}
      </span>
    </span>
  );
}

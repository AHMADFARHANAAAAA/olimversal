import { cn } from "@/lib/utils";
import { site } from "@/data/site";

/** Olimversal wordmark with a friendly laurel-wreath mark. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-clay">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
          <g
            fill="none"
            stroke="#faf5ec"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M12 5.2c-3.5 0-5.6 2.6-5.6 6 0 2.7 1.7 4.9 4 5.8" />
            <path d="M12 5.2c3.5 0 5.6 2.6 5.6 6 0 2.7-1.7 4.9-4 5.8" />
            <path d="M7.2 9.2 5.7 8.4M6.8 11.6l-1.6-.3M7.4 13.9l-1.5.4" />
            <path d="M16.8 9.2l1.5-.8M17.2 11.6l1.6-.3M16.6 13.9l1.5.4" />
          </g>
          <circle cx="12" cy="11" r="2.1" fill="#e0a53c" />
        </svg>
      </span>
      <span className="font-display text-xl font-semibold tracking-tight">
        {site.name}
      </span>
    </span>
  );
}

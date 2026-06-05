"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Medal } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/social-icons";
import { mentors } from "@/data/content";
import { tone } from "@/lib/tone";

export function Mentors() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: el.clientWidth * 0.8 * dir, behavior: "smooth" });
  };

  return (
    <Section id="mentor">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          align="left"
          eyebrow="Mentor"
          title={
            <>
              Ditemani <span className="highlight">para medalis</span>
            </>
          }
          description="Belajar strategi langsung dari mereka yang pernah berdiri di podium nasional dan internasional — dan senang berbagi."
        />
        <div className="hidden gap-2 sm:flex">
          <button
            type="button"
            aria-label="Mentor sebelumnya"
            onClick={() => scroll(-1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-foreground/15 bg-surface text-foreground transition-colors hover:text-clay-ink"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Mentor berikutnya"
            onClick={() => scroll(1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-foreground/15 bg-surface text-foreground transition-colors hover:text-clay-ink"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {mentors.map((mentor) => (
          <article
            key={mentor.name}
            className="w-[280px] shrink-0 snap-start rounded-3xl border border-border bg-surface p-6 transition-transform duration-200 hover:-translate-y-1 sm:w-[320px]"
          >
            <div className="flex items-center gap-4">
              <div
                className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl font-display text-xl font-semibold ${tone[mentor.tone].solid}`}
              >
                {mentor.initials}
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold">
                  {mentor.name}
                </h3>
                <p className="text-sm text-muted">{mentor.field}</p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-sm font-medium">
              <Medal className="h-4 w-4 text-ochre" />
              {mentor.achievement}
            </div>
            <p className="mt-1.5 text-sm text-muted">{mentor.university}</p>

            <div className="mt-5 flex gap-2 border-t border-border pt-4 text-muted">
              {[InstagramIcon, LinkedinIcon, GithubIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={`${mentor.name} sosial media`}
                  className="grid h-9 w-9 place-items-center rounded-full bg-surface-2 transition-colors hover:text-clay-ink"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

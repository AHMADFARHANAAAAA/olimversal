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

export function Mentors() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8 * dir;
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <Section id="mentor">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          align="left"
          eyebrow="Mentor"
          title={
            <>
              Dibimbing langsung oleh{" "}
              <span className="text-gradient">para medalis</span>
            </>
          }
          description="Belajar strategi menaklukkan soal sulit langsung dari mereka yang pernah berdiri di podium nasional dan internasional."
        />
        <div className="hidden gap-2 sm:flex">
          <button
            type="button"
            aria-label="Mentor sebelumnya"
            onClick={() => scroll(-1)}
            className="grid h-11 w-11 place-items-center rounded-full glass text-foreground transition-colors hover:text-brand"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Mentor berikutnya"
            onClick={() => scroll(1)}
            className="grid h-11 w-11 place-items-center rounded-full glass text-foreground transition-colors hover:text-brand"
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
            className="group relative w-[280px] shrink-0 snap-start overflow-hidden rounded-3xl p-px sm:w-[320px]"
          >
            <div className="glass h-full rounded-3xl p-6 transition-transform duration-300 group-hover:-translate-y-1.5">
              <div className="flex items-center gap-4">
                <div
                  className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${mentor.accent} font-display text-xl font-bold text-white shadow-lg`}
                >
                  {mentor.initials}
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    {mentor.name}
                  </h3>
                  <p className="text-sm text-brand">{mentor.field}</p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 text-sm font-medium">
                <Medal className="h-4 w-4 text-amber-400" />
                {mentor.achievement}
              </div>
              <p className="mt-1.5 text-sm text-muted">{mentor.university}</p>

              <div className="mt-5 flex gap-2 border-t border-border pt-4 text-muted">
                {[InstagramIcon, LinkedinIcon, GithubIcon].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label={`${mentor.name} sosial media`}
                    className="grid h-9 w-9 place-items-center rounded-full bg-foreground/5 transition-colors hover:text-brand"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

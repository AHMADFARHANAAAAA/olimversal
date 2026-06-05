"use client";

import { Quote } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { testimonials } from "@/data/content";

/** Two opposite-direction marquee rows of glassmorphism testimonial cards. */
export function Testimonials() {
  const half = Math.ceil(testimonials.length / 2);
  const rowA = testimonials.slice(0, half);
  const rowB = testimonials.slice(half).concat(testimonials.slice(0, 1));

  return (
    <Section id="testimoni">
      <SectionHeading
        eyebrow="Testimoni"
        title={
          <>
            Cerita mereka yang sudah{" "}
            <span className="text-gradient">berprestasi</span>
          </>
        }
        description="Ribuan siswa telah mempercayakan persiapan olimpiadenya pada EduOS. Inilah sebagian kisah mereka."
      />

      <div className="relative space-y-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <MarqueeRow items={rowA} duration={46} />
        <MarqueeRow items={rowB} duration={56} reverse />
      </div>
    </Section>
  );
}

function MarqueeRow({
  items,
  duration,
  reverse = false,
}: {
  items: typeof testimonials;
  duration: number;
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="group flex overflow-hidden">
      <div
        className="animate-marquee flex shrink-0 gap-5 pr-5 group-hover:[animation-play-state:paused]"
        style={{
          ["--marquee-duration" as string]: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {doubled.map((t, i) => (
          <Card key={`${t.name}-${i}`} t={t} />
        ))}
      </div>
    </div>
  );
}

function Card({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="glass flex w-[320px] shrink-0 flex-col rounded-3xl p-6 sm:w-[400px]">
      <Quote className="h-7 w-7 text-brand/50" />
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground/85">
        “{t.quote}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-sm font-bold text-white">
          {t.initials}
        </span>
        <div>
          <p className="text-sm font-semibold">{t.name}</p>
          <p className="text-xs text-muted">{t.school}</p>
        </div>
        <span className="ml-auto rounded-full bg-brand/10 px-2.5 py-1 text-[11px] font-semibold text-brand">
          {t.result}
        </span>
      </figcaption>
    </figure>
  );
}

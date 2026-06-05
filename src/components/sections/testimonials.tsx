import { Star } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { testimonials } from "@/data/content";

export function Testimonials() {
  return (
    <Section id="testimoni">
      <SectionHeading
        eyebrow="Testimoni"
        title={
          <>
            Cerita mereka yang sudah{" "}
            <span className="highlight-sage highlight">merasakannya</span>
          </>
        }
        description="Ribuan siswa mempercayakan persiapan olimpiadenya pada Olimversal. Ini sebagian kisah mereka."
      />

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} index={i % 3}>
            <figure className="rounded-3xl border border-border bg-surface p-6">
              <div className="flex gap-0.5 text-ochre">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-3 text-[15px] leading-relaxed text-foreground/85">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-clay/12 font-semibold text-clay-ink">
                  {t.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{t.name}</p>
                  <p className="truncate text-xs text-muted">{t.school}</p>
                </div>
                <span className="ml-auto shrink-0 rounded-full bg-sage/15 px-2.5 py-1 text-[11px] font-semibold text-sage-ink">
                  {t.result}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

import { Check, Clock, CalendarDays } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { programs } from "@/data/content";

export function Programs() {
  return (
    <Section id="program">
      <SectionHeading
        eyebrow="Program"
        title={
          <>
            Pilih jalur yang <span className="highlight">pas untukmu</span>
          </>
        }
        description="Dari pemula yang membangun fondasi hingga calon medalis nasional. Semua harga sudah termasuk akses rekaman."
      />

      <div className="grid gap-5 lg:grid-cols-4">
        {programs.map((program, i) => (
          <Reveal key={program.name} index={i}>
            <div
              className={cn(
                "relative flex h-full flex-col rounded-3xl border p-6 transition-transform duration-200 hover:-translate-y-1",
                program.featured
                  ? "border-clay/40 bg-clay/[0.06] shadow-[0_24px_50px_-30px_rgba(194,96,60,0.6)]"
                  : "border-border bg-surface"
              )}
            >
              {program.featured && (
                <span className="absolute -top-3 left-6 inline-flex items-center rounded-full bg-clay px-3 py-1 text-xs font-bold text-[#fffdf8]">
                  Paling dipilih
                </span>
              )}

              <h3 className="font-display text-xl font-semibold">
                {program.name}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {program.description}
              </p>

              <div className="mt-5 flex items-end gap-1">
                <span className="font-display text-3xl font-semibold text-clay-ink">
                  {program.price}
                </span>
                <span className="pb-1 text-sm text-muted">
                  {program.period}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted">
                <span className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-1">
                  <Clock className="h-3.5 w-3.5" /> {program.duration}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-1">
                  <CalendarDays className="h-3.5 w-3.5" /> {program.schedule}
                </span>
              </div>

              <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                {program.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-sage/20 text-sage-ink">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                variant={program.featured ? "primary" : "outline"}
                className="mt-6 w-full"
              >
                <a href="#contact">{program.cta}</a>
              </Button>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

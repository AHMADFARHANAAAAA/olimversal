import { Check, Clock, CalendarDays, Sparkles } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { programs } from "@/data/content";

export function Programs() {
  return (
    <Section id="program" className="relative">
      <SectionHeading
        eyebrow="Program Unggulan"
        title={
          <>
            Pilih jalur menuju <span className="text-gradient">medali</span>
          </>
        }
        description="Program fleksibel untuk setiap tingkatan — dari pemula yang membangun fondasi hingga calon medalis nasional."
      />

      <div className="grid gap-6 lg:grid-cols-4">
        {programs.map((program, i) => (
          <Reveal key={program.name} index={i}>
            <div
              className={cn(
                "group relative flex h-full flex-col rounded-3xl p-px transition-transform duration-300 hover:-translate-y-2",
                program.featured
                  ? "bg-gradient-to-b from-sky-400 to-blue-600 shadow-2xl shadow-blue-500/30"
                  : "bg-border"
              )}
            >
              {program.featured && (
                <span className="absolute -top-3 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-3 py-1 text-xs font-bold text-white shadow-lg">
                  <Sparkles className="h-3.5 w-3.5" /> Paling Populer
                </span>
              )}

              <div
                className={cn(
                  "relative flex h-full flex-col rounded-[23px] p-6",
                  program.featured ? "bg-card" : "bg-card"
                )}
              >
                {/* Glow on hover */}
                <div className="pointer-events-none absolute inset-0 rounded-[23px] bg-gradient-to-b from-brand/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative">
                  <h3 className="font-display text-lg font-bold">
                    {program.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {program.description}
                  </p>

                  <div className="mt-5 flex items-end gap-1">
                    <span className="font-display text-3xl font-extrabold text-gradient">
                      {program.price}
                    </span>
                    <span className="pb-1 text-sm text-muted">
                      {program.period}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted">
                    <span className="inline-flex items-center gap-1 rounded-full bg-foreground/5 px-2.5 py-1">
                      <Clock className="h-3.5 w-3.5" /> {program.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-foreground/5 px-2.5 py-1">
                      <CalendarDays className="h-3.5 w-3.5" />{" "}
                      {program.schedule}
                    </span>
                  </div>

                  <ul className="mt-5 flex flex-col gap-2.5">
                    {program.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        <span className="text-foreground/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  asChild
                  variant={program.featured ? "primary" : "secondary"}
                  className="relative mt-6 w-full"
                >
                  <a href="#contact">{program.cta}</a>
                </Button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

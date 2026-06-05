import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { FieldIcon } from "@/components/icon";
import { fields } from "@/data/content";
import { tone } from "@/lib/tone";

export function Fields() {
  return (
    <Section id="bidang">
      <SectionHeading
        eyebrow="Bidang Olimpiade"
        title={
          <>
            Pilih bidang yang <span className="highlight-sage highlight">kamu suka</span>
          </>
        }
        description="Delapan bidang dengan kurikulum mendalam dari dasar hingga tingkat kompetisi, masing-masing dibimbing mentor spesialis."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {fields.map((field, i) => (
          <Reveal key={field.name} index={i}>
            <a
              href="#program"
              className="group flex h-full flex-col rounded-3xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-clay/40 hover:shadow-[0_18px_40px_-24px_rgba(42,36,25,0.4)]"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl ${tone[field.tone].icon}`}
                >
                  <FieldIcon name={field.icon} className="h-6 w-6" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">
                {field.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {field.desc}
              </p>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

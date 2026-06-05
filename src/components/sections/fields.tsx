import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { FieldIcon } from "@/components/icon";
import { fields } from "@/data/content";

export function Fields() {
  return (
    <Section id="bidang">
      <SectionHeading
        eyebrow="Bidang Olimpiade"
        title={
          <>
            Delapan bidang, satu{" "}
            <span className="text-gradient">standar juara</span>
          </>
        }
        description="Pilih bidang sesuai minatmu. Setiap bidang dibimbing mentor spesialis dengan kurikulum mendalam dari dasar hingga tingkat kompetisi."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {fields.map((field, i) => (
          <Reveal key={field.name} index={i}>
            <div className="group relative h-full overflow-hidden rounded-2xl p-px transition-transform duration-300 hover:-translate-y-1.5">
              {/* Gradient border on hover */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${field.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />
              <div className="relative h-full rounded-[15px] bg-card p-6">
                <div
                  className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${field.gradient} text-white shadow-lg`}
                >
                  <FieldIcon name={field.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">
                  {field.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {field.desc}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

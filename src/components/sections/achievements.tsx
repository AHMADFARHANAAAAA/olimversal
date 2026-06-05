import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Counter } from "@/components/counter";
import { achievements } from "@/data/content";

export function Achievements() {
  return (
    <Section id="prestasi">
      <div className="bg-dots relative overflow-hidden rounded-[2rem] border border-border bg-sage/[0.08] px-6 py-14 sm:px-12">
        <SectionHeading
          eyebrow="Prestasi Siswa"
          title={
            <>
              Hasil nyata, <span className="highlight">satu per satu</span>
            </>
          }
          description="Dari ruang belajar daring hingga panggung internasional — inilah pencapaian keluarga besar Olimversal."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, i) => (
            <Reveal key={item.label} index={i}>
              <div className="rounded-3xl border border-border bg-surface px-6 py-7 text-center">
                <p className="font-display text-4xl font-semibold text-clay-ink sm:text-5xl">
                  <Counter to={item.value} suffix={item.suffix} />
                </p>
                <p className="mt-2 text-sm text-muted">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

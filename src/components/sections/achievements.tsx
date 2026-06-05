import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Counter } from "@/components/counter";
import { achievements } from "@/data/content";

export function Achievements() {
  return (
    <Section id="prestasi" className="relative overflow-hidden">
      {/* Glow backdrop */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden
      >
        <div className="absolute left-1/2 top-1/2 h-72 w-[42rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <SectionHeading
        eyebrow="Prestasi Siswa"
        title={
          <>
            Angka yang berbicara tentang{" "}
            <span className="text-gradient">hasil nyata</span>
          </>
        }
        description="Dari ruang kelas daring hingga panggung internasional — inilah pencapaian keluarga besar EduOS."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((item, i) => (
          <Reveal key={item.label} index={i}>
            <div className="glass relative overflow-hidden rounded-3xl p-7 text-center">
              <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-brand to-transparent" />
              <p className="font-display text-4xl font-extrabold text-gradient sm:text-5xl">
                <Counter to={item.value} suffix={item.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted">{item.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

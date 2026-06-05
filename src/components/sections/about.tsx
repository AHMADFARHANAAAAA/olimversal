import { Award, GraduationCap, Globe, Trophy } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { timeline } from "@/data/content";

const highlights = [
  {
    icon: Trophy,
    title: "OSN & KSN",
    desc: "Kurikulum selaras silabus resmi olimpiade nasional.",
  },
  {
    icon: Globe,
    title: "Olimpiade Internasional",
    desc: "Pembinaan menuju IMO, IPhO, IChO, IOI, dan lainnya.",
  },
  {
    icon: GraduationCap,
    title: "Mentor Juara",
    desc: "Dibimbing langsung oleh peraih medali nasional & dunia.",
  },
  {
    icon: Award,
    title: "Terbukti",
    desc: "Ratusan medali diraih siswa dari seluruh Indonesia.",
  },
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="Tentang EduOS"
        title={
          <>
            Ekosistem belajar olimpiade yang{" "}
            <span className="text-gradient">terbukti & terstruktur</span>
          </>
        }
        description="EduOS adalah platform pelatihan olimpiade sains online yang membantu siswa Indonesia mempersiapkan kompetisi OSN, KSN, hingga olimpiade internasional — dengan metode yang adaptif dan berorientasi hasil."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item, i) => (
          <Reveal key={item.title} index={i}>
            <div className="glass h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand/10 text-brand">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Timeline */}
      <div className="mt-20">
        <Reveal className="mb-10 text-center">
          <h3 className="font-display text-2xl font-bold sm:text-3xl">
            Perjalanan Kami
          </h3>
        </Reveal>

        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-border sm:left-1/2 sm:-translate-x-1/2" />
          <div className="flex flex-col gap-8">
            {timeline.map((item, i) => (
              <Reveal key={item.year} index={i}>
                <div
                  className={`relative flex flex-col gap-3 pl-12 sm:w-1/2 sm:pl-0 ${
                    i % 2 === 0
                      ? "sm:self-start sm:pr-12 sm:text-right"
                      : "sm:self-end sm:pl-12"
                  }`}
                >
                  <span
                    className={`absolute left-4 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 ring-4 ring-background sm:left-auto ${
                      i % 2 === 0 ? "sm:-right-1.5 sm:left-auto" : "sm:-left-1.5"
                    }`}
                  />
                  <div className="glass rounded-2xl p-5">
                    <span className="font-display text-sm font-bold text-brand">
                      {item.year}
                    </span>
                    <h4 className="mt-1 font-display text-lg font-semibold">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

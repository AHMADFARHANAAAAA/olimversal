import { Award, GraduationCap, Globe, Trophy } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { timeline } from "@/data/content";

const highlights = [
  {
    icon: Trophy,
    title: "OSN & KSN",
    desc: "Kurikulum selaras silabus resmi olimpiade nasional.",
    tone: "bg-clay/12 text-clay-ink",
  },
  {
    icon: Globe,
    title: "Olimpiade Internasional",
    desc: "Pembinaan menuju IMO, IPhO, IChO, IOI, dan lainnya.",
    tone: "bg-sage/15 text-sage-ink",
  },
  {
    icon: GraduationCap,
    title: "Mentor Juara",
    desc: "Dibimbing langsung oleh peraih medali nasional & dunia.",
    tone: "bg-ochre/18 text-[#9a6a14] dark:text-ochre",
  },
  {
    icon: Award,
    title: "Terbukti",
    desc: "Ratusan medali diraih siswa dari seluruh Indonesia.",
    tone: "bg-clay/12 text-clay-ink",
  },
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="Tentang Olimversal"
        title={
          <>
            Teman belajar yang <span className="highlight">tumbuh bersamamu</span>
          </>
        }
        description="Olimversal lahir dari komunitas alumni olimpiade. Kami percaya persiapan terbaik datang dari bimbingan yang dekat, sabar, dan menyenangkan — bukan sekadar tumpukan soal."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item, i) => (
          <Reveal key={item.title} index={i}>
            <div className="h-full rounded-3xl border border-border bg-surface p-6">
              <div
                className={`grid h-12 w-12 place-items-center rounded-2xl ${item.tone}`}
              >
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
        <Reveal className="mb-10">
          <h3 className="font-display text-2xl font-semibold sm:text-3xl">
            Perjalanan kami
          </h3>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {timeline.map((item, i) => (
            <Reveal key={item.year} index={i}>
              <div className="relative h-full rounded-3xl border border-border bg-surface-2/50 p-6">
                <span className="font-display text-3xl font-semibold text-clay-ink/30">
                  {item.year}
                </span>
                <h4 className="mt-2 font-display text-lg font-semibold">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

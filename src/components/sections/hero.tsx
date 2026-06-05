"use client";

import { motion } from "framer-motion";
import {
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  Medal,
  Star,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroStats } from "@/data/content";

const points = [
  "Mentor peraih medali OSN & internasional",
  "Kelas interaktif + rekaman bisa diulang",
  "Bank soal & try out dengan pembahasan",
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 sm:pt-36">
      {/* Soft warm shapes (no heavy blur/aurora) */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -right-24 -top-10 h-72 w-72 rounded-full bg-sage/10" />
        <div className="absolute -left-20 top-40 h-64 w-64 rounded-full bg-clay/10" />
        <div className="bg-dots absolute inset-x-0 bottom-0 h-40 opacity-40" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Copy */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-clay/25 bg-clay/10 px-3 py-1 text-xs font-semibold text-clay-ink"
            >
              <Star className="h-3.5 w-3.5 fill-current" />
              Pelatihan olimpiade sains untuk siswa Indonesia
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"
            >
              Raih medali olimpiade,{" "}
              <span className="highlight">nikmati prosesnya</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              Olimversal membimbing persiapan OSN/KSN-mu dengan cara yang hangat
              dan terarah — ditemani mentor yang pernah berdiri di podium.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-6 flex flex-col gap-2.5"
            >
              {points.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-sm">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-sage" />
                  <span className="text-foreground/85">{p}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Button asChild size="lg">
                <a href="#contact">Coba kelas gratis</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#program">Lihat program</a>
              </Button>
            </motion.div>
          </div>

          {/* Friendly class-card composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="card-soft p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sage/15 text-sage-ink">
                  <BookOpenCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-base font-semibold">
                    Kelas Olimpiade Matematika
                  </p>
                  <p className="text-xs text-muted">Bab: Teori Bilangan · 12 sesi</p>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs text-muted">
                  <span>Progres kamu</span>
                  <span className="font-semibold text-foreground">72%</span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-surface-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "72%" }}
                    transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                    className="h-full rounded-full bg-clay"
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                {[
                  { n: "1.284", l: "soal" },
                  { n: "21 hari", l: "streak" },
                  { n: "94,5", l: "skor TO" },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="rounded-2xl border border-border bg-surface-2/60 px-2 py-3"
                  >
                    <p className="font-display text-lg font-semibold">{s.n}</p>
                    <p className="text-[11px] text-muted">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating mini cards */}
            <motion.div
              className="animate-float absolute -left-5 -top-5 hidden sm:block"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="card-soft flex items-center gap-2 px-3.5 py-2.5">
                <Medal className="h-5 w-5 text-ochre" />
                <span className="text-sm font-semibold">+3 medali bulan ini</span>
              </div>
            </motion.div>

            <motion.div
              className="animate-float absolute -bottom-5 -right-4 hidden sm:block"
              style={{ animationDelay: "1.2s" }}
            >
              <div className="card-soft flex items-center gap-2 px-3.5 py-2.5">
                <CalendarDays className="h-5 w-5 text-sage" />
                <span className="text-sm font-semibold">Live tiap Sabtu</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <div className="mt-16 grid grid-cols-2 gap-4 border-t border-border pt-10 sm:grid-cols-4">
          {heroStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className="text-center sm:text-left"
            >
              <p className="font-display text-3xl font-semibold text-clay-ink">
                {stat.value}
              </p>
              <p className="mt-0.5 text-sm text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 pb-4 text-sm text-muted">
          <Users className="h-4 w-4" />
          Dipercaya ribuan siswa dari 34 provinsi
        </div>
      </div>
    </section>
  );
}

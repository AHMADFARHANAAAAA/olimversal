"use client";

import { motion } from "framer-motion";
import {
  Atom,
  FlaskConical,
  Sigma,
  Sparkles,
  Telescope,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { heroStats } from "@/data/content";

const floatItems = [
  { Icon: Sigma, className: "left-[6%] top-[24%]", delay: 0 },
  { Icon: Atom, className: "right-[8%] top-[18%]", delay: 1.2 },
  { Icon: FlaskConical, className: "left-[12%] bottom-[18%]", delay: 0.6 },
  { Icon: Telescope, className: "right-[10%] bottom-[22%]", delay: 1.8 },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      {/* Animated aurora background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="animate-aurora absolute -top-32 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-sky-500/30 blur-[120px]" />
        <div className="animate-aurora absolute right-[5%] top-1/3 h-[28rem] w-[28rem] rounded-full bg-indigo-500/20 blur-[110px] [animation-delay:3s]" />
        <div className="animate-aurora absolute bottom-0 left-[10%] h-[26rem] w-[26rem] rounded-full bg-cyan-400/20 blur-[110px] [animation-delay:6s]" />
      </div>

      {/* Floating science glyphs */}
      {floatItems.map(({ Icon, className, delay }, i) => (
        <div
          key={i}
          className={`animate-float pointer-events-none absolute hidden md:block ${className}`}
          style={{ animationDelay: `${delay}s` }}
          aria-hidden
        >
          <div className="glass grid h-14 w-14 place-items-center rounded-2xl text-brand">
            <Icon className="h-6 w-6" />
          </div>
        </div>
      ))}

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge>
              <Sparkles className="h-3.5 w-3.5" />
              Pelatihan Olimpiade Sains #1 di Indonesia
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl"
          >
            Platform Pelatihan Olimpiade Sains untuk{" "}
            <span className="text-gradient">Juara Nasional</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Persiapkan diri menghadapi OSN/KSN bersama mentor peraih medali
            nasional dan internasional. Belajar terstruktur, adaptif, dan
            terbukti mencetak juara.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button asChild size="lg">
              <a href="#program">Mulai Belajar</a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="#bidang">Lihat Program</a>
            </Button>
          </motion.div>
        </div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="glass overflow-hidden rounded-3xl p-2 shadow-2xl shadow-blue-950/20">
            <div className="rounded-[20px] bg-card/80 p-5 sm:p-7">
              {/* Fake window chrome */}
              <div className="mb-6 flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-400/70" />
                <span className="h-3 w-3 rounded-full bg-amber-400/70" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
                <span className="ml-3 text-xs font-medium text-muted">
                  dashboard.eduos.id
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="glass rounded-2xl p-5 sm:col-span-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">Progres Belajar</p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                      <TrendingUp className="h-3.5 w-3.5" /> +18%
                    </span>
                  </div>
                  <div className="mt-5 flex items-end gap-2">
                    {[42, 58, 50, 72, 66, 88, 95].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{
                          duration: 0.8,
                          delay: 0.5 + i * 0.08,
                          ease: "easeOut",
                        }}
                        className="w-full rounded-t-md bg-gradient-to-t from-sky-500/40 to-blue-500"
                        style={{ minHeight: 8 }}
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-muted">
                    7 minggu menuju simulasi OSN
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="glass rounded-2xl p-5">
                    <p className="text-xs text-muted">Skor Try Out</p>
                    <p className="mt-1 font-display text-3xl font-bold text-gradient">
                      94,5
                    </p>
                    <p className="mt-1 text-xs text-emerald-400">
                      Peringkat 3 nasional
                    </p>
                  </div>
                  <div className="glass rounded-2xl p-5">
                    <p className="text-xs text-muted">Soal Diselesaikan</p>
                    <p className="mt-1 font-display text-3xl font-bold">1.284</p>
                    <p className="mt-1 text-xs text-muted">Streak 21 hari 🔥</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Statistics cards */}
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
          {heroStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="glass rounded-2xl p-5 text-center"
            >
              <p className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

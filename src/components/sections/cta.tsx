"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

/** Deterministic-ish particle positions (avoid Math.random for SSR stability). */
const particles = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 53) % 100,
  top: (i * 37) % 100,
  size: 4 + (i % 4) * 2,
  delay: (i % 6) * 0.5,
  duration: 6 + (i % 5),
}));

export function CTA() {
  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-border p-px">
        <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* Animated background */}
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="bg-grid absolute inset-0 opacity-20" />
            <div className="animate-aurora absolute -left-20 top-0 h-72 w-72 rounded-full bg-cyan-300/30 blur-[90px]" />
            <div className="animate-aurora absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-indigo-300/30 blur-[90px] [animation-delay:4s]" />
            {particles.map((p, i) => (
              <motion.span
                key={i}
                className="absolute rounded-full bg-white/40"
                style={{
                  left: `${p.left}%`,
                  top: `${p.top}%`,
                  width: p.size,
                  height: p.size,
                }}
                animate={{ y: [0, -24, 0], opacity: [0.2, 0.7, 0.2] }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Mulai Perjalanan Menjadi Juara Olimpiade
            </h2>
            <p className="mt-5 text-base leading-relaxed text-blue-100 sm:text-lg">
              Bergabunglah dengan ribuan siswa yang telah mempercayakan
              persiapan olimpiadenya pada EduOS. Konsultasi awal sepenuhnya
              gratis.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-white text-blue-700 shadow-xl shadow-blue-950/30 hover:bg-blue-50"
              >
                <a href={site.whatsappLink} target="_blank" rel="noreferrer">
                  Daftar Sekarang <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <a href={site.whatsappLink} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" /> Konsultasi Gratis
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

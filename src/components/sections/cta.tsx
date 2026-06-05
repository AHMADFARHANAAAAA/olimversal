import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

export function CTA() {
  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="bg-dots relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-clay px-6 py-16 text-center sm:px-12 sm:py-20">
        {/* Soft warm shapes */}
        <div
          className="pointer-events-none absolute inset-0 opacity-90"
          aria-hidden
        >
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#fffdf8]/10" />
          <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-[#3a2208]/10" />
        </div>

        <div className="relative mx-auto max-w-2xl text-[#fff7ee]">
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-5xl">
            Mulai perjalanan menjadi juara olimpiade
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#fff7ee]/85 sm:text-lg">
            Bergabunglah dengan ribuan siswa yang sudah mempercayakan
            persiapannya pada Olimversal. Konsultasi awal sepenuhnya gratis.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-[#fffdf8] text-clay-ink hover:bg-[#fff7ee]"
            >
              <a href={site.whatsappLink} target="_blank" rel="noreferrer">
                Daftar sekarang <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              className="border border-[#fffdf8]/35 bg-transparent text-[#fffdf8] hover:bg-[#fffdf8]/10"
            >
              <a href={site.whatsappLink} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" /> Konsultasi gratis
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

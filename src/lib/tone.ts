import type { FieldTone } from "@/data/content";

/**
 * Warm tone → static Tailwind classes. Kept as full literal strings so the
 * Tailwind JIT can see them (no dynamic class construction).
 */
export const tone: Record<
  FieldTone,
  { chip: string; icon: string; solid: string; dot: string }
> = {
  clay: {
    chip: "bg-clay/12 text-clay-ink",
    icon: "bg-clay/12 text-clay-ink",
    solid: "bg-clay text-[#fffdf8]",
    dot: "bg-clay",
  },
  sage: {
    chip: "bg-sage/15 text-sage-ink",
    icon: "bg-sage/15 text-sage-ink",
    solid: "bg-sage text-[#fffdf8]",
    dot: "bg-sage",
  },
  ochre: {
    chip: "bg-ochre/18 text-[#9a6a14] dark:text-ochre",
    icon: "bg-ochre/18 text-[#9a6a14] dark:text-ochre",
    solid: "bg-ochre text-[#3a2a08]",
    dot: "bg-ochre",
  },
};

/** Global site metadata and shared contact info. */
export const site = {
  name: "Olimversal",
  tagline: "Belajar Olimpiade Jadi Menyenangkan",
  description:
    "Olimversal membimbing siswa Indonesia menghadapi OSN/KSN bersama mentor peraih medali — belajar yang hangat, terarah, dan menyenangkan.",
  url: "https://eduversal.net/olimversal",
  email: "halo@olimversal.id",
  whatsapp: "+62 812-3456-7890",
  whatsappLink: "https://wa.me/6281234567890",
  socials: {
    instagram: "https://instagram.com/olimversal",
    youtube: "https://youtube.com/@olimversal",
    twitter: "https://twitter.com/olimversal",
    linkedin: "https://linkedin.com/company/olimversal",
  },
} as const;

export const navLinks = [
  { label: "Beranda", href: "#home" },
  { label: "Program", href: "#program" },
  { label: "Bidang", href: "#bidang" },
  { label: "Mentor", href: "#mentor" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#contact" },
] as const;

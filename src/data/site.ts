/** Global site metadata and shared contact info. */
export const site = {
  name: "EduOS",
  tagline: "Olympiad Training Platform",
  description:
    "Platform pelatihan Olimpiade Sains Nasional (OSN/KSN) bersama mentor peraih medali nasional dan internasional.",
  url: "https://eduversal.net/eduos",
  email: "halo@eduos.id",
  whatsapp: "+62 812-3456-7890",
  whatsappLink: "https://wa.me/6281234567890",
  socials: {
    instagram: "https://instagram.com/eduos",
    youtube: "https://youtube.com/@eduos",
    twitter: "https://twitter.com/eduos",
    linkedin: "https://linkedin.com/company/eduos",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Program", href: "#program" },
  { label: "Bidang Olimpiade", href: "#bidang" },
  { label: "Mentor", href: "#mentor" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

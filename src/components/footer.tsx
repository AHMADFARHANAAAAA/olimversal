import { Mail, MessageCircle } from "lucide-react";
import { Logo } from "@/components/logo";
import {
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon,
} from "@/components/social-icons";
import { site, navLinks } from "@/data/site";
import { fields } from "@/data/content";

const socials = [
  { Icon: InstagramIcon, href: site.socials.instagram, label: "Instagram" },
  { Icon: YoutubeIcon, href: site.socials.youtube, label: "YouTube" },
  { Icon: TwitterIcon, href: site.socials.twitter, label: "Twitter" },
  { Icon: LinkedinIcon, href: site.socials.linkedin, label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {site.description}
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-foreground/15 bg-surface text-foreground/70 transition-colors hover:text-clay-ink"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-sm font-bold">Navigasi</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-clay-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Fields */}
          <div>
            <h3 className="font-display text-sm font-bold">Bidang</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {fields.slice(0, 6).map((field) => (
                <li key={field.name}>
                  <a
                    href="#bidang"
                    className="text-sm text-muted transition-colors hover:text-clay-ink"
                  >
                    {field.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold">Kontak</h3>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-clay-ink"
                >
                  <Mail className="h-4 w-4 shrink-0" /> {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-clay-ink"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" /> {site.whatsapp}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Seluruh hak cipta
            dilindungi.
          </p>
          <div className="flex gap-5">
            <a href="#" className="transition-colors hover:text-clay-ink">
              Kebijakan Privasi
            </a>
            <a href="#" className="transition-colors hover:text-clay-ink">
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

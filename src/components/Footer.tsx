
import Link from "next/link";
import { Phone } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { siteConfig } from "@/data/site";

const footerLinks = [
  ["Our Story", "/our-story"],
  ["The Menu", "/menu"],
  ["Gallery", "/gallery"],
  ["Events", "/events"],
  ["Visit Us", "/visit"],
  ["Contact", "/contact"],
] as const;

export default function Footer() {
  return (
    <footer className="bg-[#10382E] px-6 py-14 text-[#F3EBDD] md:px-12">
      <div className="mx-auto grid max-w-[1350px] gap-10 border-b border-white/15 pb-10 md:grid-cols-[1.2fr_.8fr_1fr]">

        <div>
          <Link href="/" className="inline-flex flex-col">
            <span className="font-serif text-5xl tracking-[0.12em]">
              MUSE
            </span>
            <span className="mt-2 text-[8px] tracking-[0.42em]">
              CAFÉ & ART
            </span>
          </Link>

          <p className="mt-6 max-w-xs font-serif text-xl italic text-[#C3C7A8]">
            {siteConfig.tagline}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="grid grid-cols-2 gap-x-5 gap-y-3"
        >
          {footerLinks.map(([name, href]) => (
            <Link
              key={name}
              href={href}
              className="text-xs text-white/65 transition hover:text-white"
            >
              {name}
            </Link>
          ))}
        </nav>

        <div className="md:text-right">
          <p className="text-[9px] uppercase tracking-[0.22em] text-[#C3C7A8]">
            Palakkad, Kerala
          </p>

          <p className="mt-4 text-xs leading-7 text-white/65">
            {siteConfig.address}
          </p>

          <div className="mt-5 flex gap-4 md:justify-end">

            <a
              href="https://www.instagram.com/musecafe.art/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit MUSE on Instagram"
              className="flex h-10 w-10 items-center justify-center border border-white/20 transition hover:border-[#D2B779] hover:text-[#D2B779]"
            >
              <InstagramIcon size={19} />
            </a>

            <a
              href={`tel:${siteConfig.phone}`}
              aria-label="Call MUSE"
              className="flex h-10 w-10 items-center justify-center border border-white/20 transition hover:border-[#D2B779] hover:text-[#D2B779]"
            >
              <Phone size={17} />
            </a>

          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1350px] flex-col justify-between gap-3 pt-8 text-[9px] tracking-[0.15em] text-white/40 md:flex-row">
        <p>© 2026 MUSE CAFÉ & ART</p>
        <p>ART · COFFEE · CUISINE</p>
      </div>
    </footer>
  );
}

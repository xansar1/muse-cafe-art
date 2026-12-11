"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "/" },
  { name: "Our Story", href: "/our-story" },
  { name: "The Menu", href: "/menu" },
  { name: "Gallery", href: "/gallery" },
  { name: "Events", href: "/events" },
  { name: "Visit Us", href: "/visit" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#07130F]/95 shadow-[0_10px_40px_rgba(0,0,0,.24)] backdrop-blur-xl"
            : "bg-[#07130F]/78 backdrop-blur-lg"
      }`}
    >
      <div className="mx-auto flex h-[82px] max-w-[1500px] items-center justify-between px-5 md:h-[92px] md:px-10">
        <Link href="/" aria-label="MUSE home" className="relative z-[60] flex flex-col leading-none text-[#FAF8F2]">
          <span className="font-serif text-[27px] tracking-[0.12em]">MUSE</span>
          <span className="mt-1 text-[7px] tracking-[0.38em]">CAFÉ & ART</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 xl:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="muse-nav-link text-[10px] uppercase tracking-[0.14em] text-white"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <Link
          href="/visit"
          className="nav-cta hidden items-center gap-3 border border-[#D2B779]/70 px-5 py-3 text-[10px] uppercase tracking-[0.16em] text-[#FAF8F2] transition hover:bg-[#D2B779] hover:text-[#102018] lg:flex"
        >
          Find Your Way <ArrowUpRight size={14} />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          className="relative z-[60] flex h-11 w-11 items-center justify-center text-[#FAF8F2] xl:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-[#10382E] px-8 pb-10 pt-24 xl:hidden"
          >
            {links.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * index }}
              >
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex border-b border-white/12 py-4 font-serif text-[clamp(28px,8vw,42px)] text-[#F3EBDD]"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}


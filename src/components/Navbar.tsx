"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#07130F]/95 shadow-[0_10px_40px_rgba(0,0,0,.24)] backdrop-blur-xl"
          : "bg-[#07130F]/78 backdrop-blur-lg"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1500px] items-center justify-between px-5 sm:px-6 md:h-[92px] md:px-10">
        <Link
          href="/"
          aria-label="MUSE home"
          className="relative z-[60] flex flex-col leading-none text-[#FAF8F2]"
        >
          <span
            className="flex h-[72px] w-[96px] items-center justify-center overflow-hidden rounded-[20px] border p-2 md:h-[80px] md:w-[108px]"
            style={{
              backgroundColor: "#F3EBDD",
              borderColor: "rgba(210, 183, 121, 0.75)",
              boxShadow: "0 8px 26px rgba(0, 0, 0, 0.38), 0 0 0 4px rgba(243, 235, 221, 0.08)",
            }}
          >
            <Image
              src="/images/muse-floral-monogram.webp"
              alt="MUSE Café & Art floral monogram"
              width={360}
              height={293}
              priority
              className="h-full w-full object-contain"
            />
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 xl:flex"
        >
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="muse-nav-link whitespace-nowrap text-[10px] uppercase tracking-[0.13em] text-white"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <Link
          href="/visit"
          className="nav-cta hidden items-center gap-3 border border-[#D2B779]/70 px-5 py-3 text-[10px] uppercase tracking-[0.16em] text-[#FAF8F2] transition hover:bg-[#D2B779] hover:text-[#102018] xl:flex"
        >
          Find Your Way <ArrowUpRight size={14} />
        </Link>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="muse-mobile-navigation"
          className="relative z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-[#D2B779]/35 text-[#FAF8F2] transition hover:border-[#D2B779] hover:bg-white/5 xl:hidden"
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[45] cursor-default bg-[#020806]/70 backdrop-blur-[3px] xl:hidden"
            />

            <motion.nav
              id="muse-mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 330, damping: 34 }}
              className="fixed right-0 top-[74px] z-[55] flex h-[calc(100dvh-74px)] w-[min(88vw,420px)] flex-col overflow-y-auto border-l border-[#D2B779]/25 bg-[#0B1B14] px-7 pb-8 pt-8 shadow-[-24px_0_70px_rgba(0,0,0,.35)] sm:px-9 md:top-[92px] md:h-[calc(100dvh-92px)] xl:hidden"
            >
              <div className="mb-7 flex items-center justify-between border-b border-[#D2B779]/25 pb-5">
                <div>
                  <p className="text-[8px] uppercase tracking-[.28em] text-[#D2B779]">
                    EXPLORE
                  </p>
                  <p className="mt-2 font-serif text-2xl text-[#F3EBDD]">
                    Discover MUSE
                  </p>
                </div>
                <span className="font-serif text-3xl tracking-[.12em] text-[#D2B779]/70">
                  M
                </span>
              </div>

              <div className="flex-1">
                {links.map((link, index) => {
                  const active =
                    pathname === link.href ||
                    (link.href !== "/" && pathname.startsWith(link.href));

                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.035 * index, duration: 0.25 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`group flex min-h-[58px] items-center justify-between border-b border-white/10 py-3 transition-colors ${
                          active
                            ? "text-[#E8D8B1]"
                            : "text-[#F3EBDD] hover:text-[#E8D8B1]"
                        }`}
                      >
                        <span className="flex items-center gap-4">
                          <span className="w-5 text-[9px] tracking-[.12em] text-[#C3A86D]">
                            0{index + 1}
                          </span>
                          <span className="font-serif text-[26px] leading-tight">
                            {link.name}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={17}
                          className="text-[#C3A86D] opacity-65 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8 border-t border-[#D2B779]/25 pt-6">
                <p className="text-[9px] uppercase tracking-[.2em] text-white/45">
                  PALAKKAD · KERALA
                </p>
                <Link
                  href="/visit"
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-3 bg-[#D2B779] px-5 py-3 text-[10px] font-medium uppercase tracking-[.18em] text-[#102018] transition hover:bg-[#E8D8B1]"
                >
                  Find Your Way <ArrowUpRight size={15} />
                </Link>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

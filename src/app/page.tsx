
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Coffee,
  MapPin,
} from "lucide-react";

import GalleryGrid from "@/components/GalleryGrid";
import PendantLights from "@/components/PendantLights";
import SectionHeading from "@/components/SectionHeading";

import { galleryImages } from "@/data/gallery";
import { menuItems } from "@/data/menu";
import { siteConfig } from "@/data/site";

const experiences = [
  {
    name: "Art",
    detail: "A setting for fresh perspectives.",
    visual: "art",
  },
  {
    name: "Coffee",
    detail: "A ritual worth slowing down for.",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1000&q=88",
  },
  {
    name: "Cuisine",
    detail: "Thoughtful flavour, beautifully served.",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1000&q=88",
  },
  {
    name: "Creative space",
    detail: "Room to gather, share and imagine.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000&q=88",
  },
];

const menuImages = [
  "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1100&q=88",
  "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=1100&q=88",
  "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=1100&q=88",
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#F3EBDD] text-[#292B26]">

      {/* HERO SECTION */}
      <section className="hero-stage relative isolate flex min-h-[760px] h-[100svh] max-h-[1100px] items-center overflow-hidden bg-[#10382E] text-[#F3EBDD]">

        <div className="hero-backdrop absolute inset-0" />
        <div className="hero-vignette absolute inset-0" />
        <div className="hero-spotlight" />

        <div aria-hidden="true" className="hero-particles">
          <span />
          <span />
          <span />
          <span />
        </div>

        <PendantLights />

        <div className="relative z-10 mx-auto grid w-full max-w-[1500px] items-center gap-8 px-6 pb-12 pt-28 md:px-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-0 lg:pb-16 lg:pt-28">

          <div className="hero-copy relative z-20 max-w-[680px]">

            <p className="hero-enter hero-enter-1 mb-7 flex items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-[#E1C98F]">
              <span className="h-px w-9 bg-[#D2B779]" />
              A CREATIVE SPACE IN PALAKKAD
            </p>

            <h1 className="hero-wordmark hero-title-reveal text-[clamp(82px,14vw,176px)] leading-[.76] tracking-[-0.09em] text-[#FAF8F2]">
              MUSE
            </h1>

            <p className="hero-enter hero-enter-2 mt-8 font-serif text-[clamp(28px,4vw,48px)] italic leading-tight text-[#E8D8B1]">
              Where Art Meets Taste.
            </p>

            <p className="hero-enter hero-enter-3 mt-5 max-w-md text-sm leading-7 text-white/75">
              Art, coffee and expressive dining come together in a space made
              for lingering, connecting and seeing the everyday differently.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">

              <div className="hero-enter hero-enter-4">
                <Link
                  href="/menu"
                  className="muse-button muse-button-gold inline-flex items-center gap-4 px-7 py-4 text-[9px] uppercase tracking-[0.19em]"
                >
                  Explore the menu <ArrowUpRight size={15} />
                </Link>
              </div>

              <div className="hero-enter hero-enter-5">
                <Link
                  href="/our-story"
                  className="muse-button muse-button-outline inline-flex items-center gap-4 px-7 py-4 text-[9px] uppercase tracking-[0.19em]"
                >
                  Discover MUSE <ArrowRight size={15} />
                </Link>
              </div>

            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="hero-art hero-art-reveal relative mx-auto mt-3 flex w-full max-w-[680px] items-center gap-4 lg:mt-12 lg:ml-auto lg:gap-6">

            <div className="relative min-w-0 flex-1">

              <div
                className="relative aspect-[.88] overflow-hidden border border-[#D2B779]/65 bg-[#10382E] shadow-[0_25px_80px_rgba(0,0,0,0.35)]"
                style={{
                  borderRadius: "43% 43% 9% 9% / 27% 27% 9% 9%",
                }}
              >

                <img
                  src="/images/muse-entrance-pencil.png"
                  alt="MUSE Café and Art entrance with its original green M logo"
                  className="absolute inset-0 h-full w-full object-cover object-[40%_center]"
                  style={{
                    filter: "brightness(0.82) saturate(0.9)",
                  }}
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#10382E]/10 via-transparent to-[#10382E]/40" />

                <div
                  className="pointer-events-none absolute inset-3 border border-[#D2B779]/35"
                  style={{
                    borderRadius: "43% 43% 8% 8% / 27% 27% 8% 8%",
                  }}
                />

                <div className="absolute bottom-6 left-5 right-5 z-10 flex items-end justify-between text-[7px] uppercase tracking-[.18em] text-[#F3EBDD] md:bottom-8 md:left-7 md:right-7 md:text-[8px]">
                  <span>ART · COFFEE · CUISINE</span>
                  <span>PALAKKAD</span>
                </div>

              </div>
            </div>

            {/* EDITORIAL DETAILS */}
            <aside className="hidden w-[62px] shrink-0 flex-col items-center gap-5 text-[#D2B779] md:flex">

              <span className="text-[11px] tracking-[.2em]">01</span>

              <span className="h-12 w-px bg-[#D2B779]/60" />

              <span
                className="text-[9px] uppercase tracking-[.24em]"
                style={{ writingMode: "vertical-rl" }}
              >
                THE MUSE EXPERIENCE
              </span>

              <svg
                viewBox="0 0 64 90"
                fill="none"
                className="mt-3 h-[76px] w-[54px]"
                aria-hidden="true"
              >
                <path
                  d="M8 78C27 61 39 38 52 9M19 63C9 53 7 44 8 35C19 39 25 48 19 63ZM31 44C29 30 33 21 43 15C48 27 43 37 31 44ZM40 27C38 16 42 9 51 5C56 16 50 24 40 27Z"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
                <path
                  d="M12 73C23 61 32 49 40 34"
                  stroke="currentColor"
                  strokeWidth="0.8"
                />
              </svg>

              <span className="text-center text-[8px] leading-[2] tracking-[.2em]">
                ART
                <br />
                COFFEE
                <br />
                CUISINE
              </span>

              <span className="h-px w-8 bg-[#D2B779]/70" />

            </aside>
          </div>
        </div>

        <Link
          href="#discover"
          className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-[8px] uppercase tracking-[.22em] text-white/70"
        >
          Scroll to discover
          <ArrowDown size={14} className="hero-scroll-arrow" />
        </Link>

      </section>

      {/* SECTION 01 - DISCOVER MUSE */}
      <section
        id="discover"
        className="home-section home-section-editorial relative px-6 py-24 md:px-12 md:py-36"
      >
        <div className="mx-auto grid max-w-[1320px] items-center gap-14 md:grid-cols-2 md:gap-24">

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75 }}
          >
            <SectionHeading
              number="01"
              eyebrow="DISCOVER MUSE"
              title={
                <>
                  A place to
                  <br />
                  find your <em>muse.</em>
                </>
              }
            />

            <p className="mt-8 max-w-lg text-sm leading-8 text-[#C2C5B9]">
              MUSE brings contemporary art, thoughtful coffee and expressive
              dining into one considered experience. Come for a quiet moment,
              a shared table or simply a new point of view.
            </p>

            <Link
              href="/our-story"
              className="muse-text-link mt-9 inline-flex items-center gap-4 pb-2 text-[9px] uppercase tracking-[.2em]"
            >
              The MUSE story <ArrowRight size={14} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
            className="editorial-image-wrap relative"
          >
            <img
              src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1400&q=90"
              alt="Warmly lit contemporary café interior"
              className="editorial-image h-[440px] w-full object-cover md:h-[600px]"
            />

            <div className="editorial-image-wash" />

            <div className="editorial-image-note">
              <span className="font-serif text-3xl italic">
                A moment, made yours.
              </span>
              <span className="mt-2 text-[8px] uppercase tracking-[.2em]">
                MUSE · PALAKKAD
              </span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 02 - EXPERIENCE */}
      <section className="home-section home-section-experience px-6 py-24 md:px-12 md:py-32">

        <div className="mx-auto max-w-[1320px]">

          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <SectionHeading
              number="02"
              eyebrow="THE EXPERIENCE"
              title={
                <>
                  Four ways to
                  <br />
                  <em>feel inspired.</em>
                </>
              }
            />

            <p className="max-w-sm text-sm leading-7 text-[#B4B9AE]">
              Distinct worlds, gathered under one roof. Find the one that feels
              like yours.
            </p>

          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

            {experiences.map((item, index) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                className="experience-card group relative min-h-[360px] overflow-hidden"
              >

                {item.visual === "art" ? (
                  <div
                    className="experience-art-visual absolute inset-0"
                    aria-hidden="true"
                  >
                    <div className="experience-art-glow" />

                    <svg
                      viewBox="0 0 420 520"
                      className="experience-art-svg"
                      fill="none"
                    >
                      <path d="M210 78 C154 145 145 190 169 240 C188 280 232 290 251 332 C275 385 240 426 210 452" />
                      <path d="M210 78 C266 145 275 190 251 240 C232 280 188 290 169 332 C145 385 180 426 210 452" />
                      <path d="M210 115 C180 164 181 203 210 235 C239 203 240 164 210 115Z" />
                      <path d="M118 365 C158 337 181 334 210 352 C239 334 262 337 302 365" />
                      <path d="M125 398 C163 376 184 376 210 390 C236 376 257 376 295 398" />
                      <circle cx="210" cy="265" r="126" />
                      <circle cx="210" cy="265" r="145" />
                    </svg>

                    <span className="experience-art-word">ART</span>
                    <span className="experience-art-caption">
                      A STUDY IN FORM & EXPRESSION
                    </span>
                  </div>
                ) : (
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}

                <div className="experience-card-shade absolute inset-0" />

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="text-[8px] tracking-[.2em] text-[#E1C98F]">
                    0{index + 1}
                  </span>

                  <h3 className="mt-3 font-serif text-3xl">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-xs text-white/75">
                    {item.detail}
                  </p>
                </div>

                <span className="experience-card-line absolute bottom-0 left-0 h-px w-full" />

              </motion.article>
            ))}

          </div>
        </div>
      </section>

      {/* SECTION 03 - SIGNATURE MENU */}
      <section className="home-section home-section-menu px-6 py-24 md:px-12 md:py-36">

        <div className="mx-auto max-w-[1320px]">

          <div className="mb-12 flex flex-col justify-between gap-7 md:flex-row md:items-end">

            <SectionHeading
              number="03"
              eyebrow="SIGNATURE SELECTION"
              title={
                <>
                  An invitation
                  <br />
                  to <em>savour.</em>
                </>
              }
            />

            <p className="max-w-sm text-sm leading-7 text-[#B4B9AE]">
              A first taste of the menu. Visit us to explore more of the MUSE
              selection.
            </p>

          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {menuItems.slice(0, 3).map((item, index) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                className="menu-feature group"
              >

                <div className="menu-feature-image relative h-[340px] overflow-hidden md:h-[430px]">

                  <img
                    src={menuImages[index]}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 bg-[#0A1511]/85 px-3 py-2 text-[8px] uppercase tracking-[.17em] text-[#E8D8B1] backdrop-blur-md">
                    {item.category}
                  </span>

                </div>

                <div className="flex items-start justify-between gap-4 border-b border-[#D2B779]/25 py-5">

                  <div>
                    <h3 className="font-serif text-2xl text-[#F3EBDD]">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-[#AEB6AA]">
                      {item.description}
                    </p>
                  </div>

                  <span className="pt-1 text-sm text-[#E1C98F]">
                    {item.price}
                  </span>

                </div>

              </motion.article>
            ))}

          </div>

          <div className="mt-10">
            <Link
              href="/menu"
              className="muse-button muse-button-outline inline-flex items-center gap-4 px-7 py-4 text-[9px] uppercase tracking-[.2em]"
            >
              View the full menu <ArrowUpRight size={15} />
            </Link>
          </div>

        </div>
      </section>

      {/* SECTION 04 - GALLERY */}
      <section className="home-section home-section-gallery px-6 py-24 md:px-12 md:py-36">

        <div className="mx-auto max-w-[1320px]">

          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <SectionHeading
              number="04"
              eyebrow="A CLOSER LOOK"
              title={
                <>
                  MUSE, in
                  <br />
                  <em>moments.</em>
                </>
              }
            />

            <Link
              href="/gallery"
              className="muse-text-link inline-flex items-center gap-4 pb-2 text-[9px] uppercase tracking-[.2em]"
            >
              Enter the gallery <ArrowUpRight size={14} />
            </Link>

          </div>

          <GalleryGrid images={galleryImages.slice(0, 6)} filter={false} />

        </div>
      </section>

      {/* SECTION 05 - EVENTS */}
      <section className="home-section home-section-events relative overflow-hidden px-6 py-24 md:px-12 md:py-32">

        <div className="events-image absolute inset-y-0 right-0 hidden w-[56%] bg-cover bg-center md:block" />
        <div className="events-image-shade absolute inset-0 hidden md:block" />

        <div className="relative z-10 mx-auto max-w-[1320px]">

          <div className="max-w-xl">

            <SectionHeading
              number="05"
              eyebrow="GATHER AT MUSE"
              title={
                <>
                  Ideas are
                  <br />
                  <em>better shared.</em>
                </>
              }
            />

            <p className="mt-8 max-w-md text-sm leading-8 text-[#C2C5B9]">
              From art-led experiences to intimate creative gatherings, MUSE
              makes space for people to meet around the things they love.
            </p>

            <Link
              href="/events"
              className="muse-button muse-button-outline mt-9 inline-flex items-center gap-4 px-7 py-4 text-[9px] uppercase tracking-[.2em]"
            >
              Discover events <ArrowUpRight size={15} />
            </Link>

            <p className="mt-5 text-[9px] uppercase tracking-[.15em] text-[#9EA99D]">
              Upcoming events will be announced here.
            </p>

          </div>
        </div>
      </section>

      {/* SECTION 06 - VISIT MUSE */}
      <section className="home-section home-section-visit px-6 py-24 md:px-12 md:py-36">

        <div className="mx-auto grid max-w-[1200px] gap-14 md:grid-cols-2 md:items-center">

          <div>

            <SectionHeading
              number="06"
              eyebrow="VISIT MUSE"
              title={
                <>
                  Your table
                  <br />
                  <em>awaits.</em>
                </>
              }
            />

            <p className="mt-8 max-w-md text-sm leading-8 text-[#C2C5B9]">
              Step into a world of art, coffee and memorable moments in
              Palakkad.
            </p>

            <Link
              href="/visit"
              className="muse-button muse-button-gold mt-9 inline-flex items-center gap-4 px-7 py-4 text-[9px] uppercase tracking-[.2em]"
            >
              Plan your visit <ArrowUpRight size={15} />
            </Link>

          </div>

          <div className="visit-details">

            <div className="flex gap-5">
              <MapPin size={20} className="mt-1 shrink-0 text-[#D2B779]" />
              <div>
                <h3 className="font-serif text-2xl text-[#F3EBDD]">
                  Find MUSE
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#B4B9AE]">
                  {siteConfig.address}
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <Clock size={20} className="mt-1 shrink-0 text-[#D2B779]" />
              <div>
                <h3 className="font-serif text-2xl text-[#F3EBDD]">
                  Opening hours
                </h3>
                <p className="mt-3 text-sm text-[#B4B9AE]">
                  {siteConfig.hours}
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <Coffee size={20} className="mt-1 shrink-0 text-[#D2B779]" />
              <div>
                <h3 className="font-serif text-2xl text-[#F3EBDD]">
                  Say hello
                </h3>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="mt-3 block text-sm text-[#B4B9AE] hover:text-[#E1C98F]"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}


"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Search,
  X,
  UtensilsCrossed,
} from "lucide-react";

import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { menuCategories, menuItems } from "@/data/menu";

export default function MenuPage() {
  const [active, setActive] = useState<
    (typeof menuCategories)[number]
  >("Appetizers");

  const [search, setSearch] = useState("");

  const items = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = item.category === active;

      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        (item.description ?? "")
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [active, search]);

  return (
    <main className="overflow-hidden bg-[#F3EBDD] text-[#292B26]">

      {/* HERO */}
      <PageHero
        eyebrow="THE MUSE MENU"
        title="Flavours,"
        italic="thoughtfully composed."
        description="A collection of carefully prepared dishes, crafted coffee and refreshing experiences."
        image="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1800&q=88"
      />

      {/* MENU INTRO */}
      <section className="relative px-6 py-24 md:px-12 md:py-32">

        <div className="mx-auto max-w-[1320px]">

          <div className="grid items-end gap-10 md:grid-cols-2">

            <div>
              <SectionHeading
                number="01"
                eyebrow="A TASTE OF MUSE"
                title={
                  <>
                    Made to be
                    <br />
                    <em>remembered.</em>
                  </>
                }
              />
            </div>

            <div className="max-w-md md:justify-self-end">
              <p className="text-sm leading-8 text-[#706F62]">
                Every dish tells a story. Explore a selection of
                thoughtfully prepared food and beverages, bringing
                together flavour, creativity and the pleasure of
                sharing a table.
              </p>

              <div className="mt-7 flex items-center gap-3 text-[9px] uppercase tracking-[.2em] text-[#78866B]">
                <span className="h-px w-9 bg-[#B5A47B]" />
                THE ART OF GOOD TASTE
              </div>
            </div>

          </div>

          {/* DECORATIVE DIVIDER */}
          <div className="my-16 flex items-center gap-5">
            <div className="h-px flex-1 bg-[#174C3C]/20" />
            <span className="font-serif text-2xl italic text-[#78866B]">
              M
            </span>
            <div className="h-px flex-1 bg-[#174C3C]/20" />
          </div>

          {/* CATEGORY + SEARCH */}
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

            <div>
              <span className="text-[9px] uppercase tracking-[.25em] text-[#78866B]">
                EXPLORE THE COLLECTION
              </span>

              <h2 className="mt-3 font-serif text-4xl text-[#174C3C] md:text-5xl">
                The menu
                <span className="italic text-[#9A8C69]">.</span>
              </h2>
            </div>

            <div className="relative w-full lg:max-w-[320px]">
              <Search
                size={16}
                className="absolute left-0 top-1/2 -translate-y-1/2 text-[#78866B]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Find something delicious..."
                aria-label="Search menu items"
                className="w-full border-b border-[#174C3C]/30 bg-transparent py-4 pl-7 pr-9 text-sm text-[#174C3C] outline-none placeholder:text-[#9B9587] focus:border-[#174C3C]"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-[#78866B]"
                >
                  <X size={16} />
                </button>
              )}
            </div>

          </div>

          {/* CATEGORY NAVIGATION */}
          <nav
            aria-label="Menu categories"
            className="flex gap-2 overflow-x-auto border-y border-[#174C3C]/15 py-4"
          >
            {menuCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                className={`relative shrink-0 px-5 py-3 text-[9px] uppercase tracking-[.16em] transition-all duration-300 ${
                  active === category
                    ? "bg-[#174C3C] text-[#F3EBDD]"
                    : "text-[#706F62] hover:bg-[#174C3C]/5 hover:text-[#174C3C]"
                }`}
              >
                {category}

                {active === category && (
                  <motion.span
                    layoutId="menu-active-indicator"
                    className="absolute inset-x-0 -bottom-1 h-[2px] bg-[#C9AD70]"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* SELECTED CATEGORY */}
          <AnimatePresence mode="wait">

            <motion.div
              key={active + search}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-14"
            >

              <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#174C3C]/20 pb-6">

                <div>
                  <span className="text-[9px] uppercase tracking-[.22em] text-[#9A8C69]">
                    SELECTED COLLECTION
                  </span>

                  <h2 className="mt-3 font-serif text-4xl text-[#174C3C] md:text-5xl">
                    {active}
                  </h2>
                </div>

                <span className="text-[9px] uppercase tracking-[.18em] text-[#78866B]">
                  {items.length} {items.length === 1 ? "ITEM" : "ITEMS"}
                </span>

              </div>

              {/* MENU ITEMS */}
              {items.length > 0 ? (

                <div className="grid gap-x-16 md:grid-cols-2">

                  {items.map((item, index) => (

                    <motion.article
                      key={item.name}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.035,
                      }}
                      className="group flex items-start justify-between gap-5 border-b border-[#174C3C]/15 py-7 transition-colors hover:border-[#B5A47B]"
                    >

                      <div className="flex gap-4">

                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B5A47B] transition-transform group-hover:scale-150" />

                        <div>
                          <h3 className="font-serif text-xl text-[#174C3C] transition-colors group-hover:text-[#9A8050] md:text-2xl">
                            {item.name}
                          </h3>

                          {item.description && (
                            <p className="mt-2 max-w-sm text-xs leading-6 text-[#817B6E]">
                              {item.description}
                            </p>
                          )}
                        </div>

                      </div>

                      <span className="shrink-0 pt-1 text-sm font-medium tracking-wide text-[#174C3C]">
                        {item.price}
                      </span>

                    </motion.article>

                  ))}

                </div>

              ) : (

                <div className="flex min-h-[250px] flex-col items-center justify-center border border-dashed border-[#174C3C]/25 px-6 text-center">

                  <UtensilsCrossed
                    size={28}
                    strokeWidth={1}
                    className="text-[#9A8C69]"
                  />

                  <h3 className="mt-5 font-serif text-2xl text-[#174C3C]">
                    Nothing found
                  </h3>

                  <p className="mt-3 max-w-sm text-xs leading-6 text-[#817B6E]">
                    We couldn't find an item matching your search
                    in this category.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="mt-6 border-b border-[#174C3C] pb-1 text-[9px] uppercase tracking-[.18em] text-[#174C3C]"
                  >
                    Clear search
                  </button>

                </div>

              )}

            </motion.div>

          </AnimatePresence>

          {/* MENU NOTE */}
          <div className="mt-16 border-t border-[#174C3C]/20 pt-7">

            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

              <p className="max-w-lg text-[10px] leading-6 text-[#817B6E]">
                Menu items, prices and availability may change.
                Please confirm the latest details with the café.
              </p>

              <Link
                href="/visit"
                className="inline-flex items-center gap-3 text-[9px] uppercase tracking-[.2em] text-[#174C3C] transition-colors hover:text-[#9A8050]"
              >
                Plan your visit
                <ArrowUpRight size={15} />
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* BOTTOM CTA */}
      <section className="relative overflow-hidden bg-[#10382E] px-6 py-24 text-center text-[#F3EBDD] md:py-32">

        <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border border-[#D2B779]/10" />

        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-[#D2B779]/10" />

        <div className="relative z-10 mx-auto max-w-2xl">

          <span className="text-[9px] uppercase tracking-[.3em] text-[#D2B779]">
            MORE THAN A MEAL
          </span>

          <h2 className="mt-6 font-serif text-5xl leading-tight md:text-7xl">
            Come for the
            <br />
            <em className="text-[#E8D8B1]">experience.</em>
          </h2>

          <p className="mx-auto mt-7 max-w-md text-sm leading-7 text-white/65">
            Find your favourite corner, discover something new
            and make a moment of it at MUSE.
          </p>

          <Link
            href="/visit"
            className="muse-button muse-button-gold mt-9 inline-flex items-center gap-4 px-8 py-4 text-[9px] uppercase tracking-[.2em]"
          >
            Visit MUSE
            <ArrowUpRight size={15} />
          </Link>

        </div>

      </section>

    </main>
  );
}

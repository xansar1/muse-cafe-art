
import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  Coffee,
  TreePine,
  Utensils,
  Store,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Visit Us",
  description:
    "Find MUSE Café & Art in Palakkad, Kerala. Plan your visit and explore the location.",
};

function IllustratedMap() {
  return (
    <div className="relative h-[520px] overflow-hidden border border-[#174C3C]/15 bg-[#E8DFC9] text-[#174C3C]">
      {/* Map background texture */}
      <div className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(#78866B 0.8px, transparent 0.8px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Green park areas */}
      <div className="absolute -left-12 top-8 h-52 w-64 rotate-[-22deg] rounded-[45%] bg-[#B8C6A1]/70" />
      <div className="absolute -right-16 bottom-0 h-64 w-72 rotate-[24deg] rounded-[45%] bg-[#B8C6A1]/70" />
      <div className="absolute right-20 top-12 h-24 w-36 rounded-full bg-[#C7D0AC]/80" />

      {/* Main roads */}
      <div className="absolute left-[-15%] top-[48%] h-[62px] w-[135%] rotate-[-24deg] border-y-[5px] border-[#D0BFA0] bg-[#F8F2E5]" />
      <div className="absolute left-[43%] top-[-20%] h-[145%] w-[58px] rotate-[28deg] border-x-[5px] border-[#D0BFA0] bg-[#F8F2E5]" />
      <div className="absolute left-[-10%] top-[77%] h-[30px] w-[120%] rotate-[10deg] border-y-[3px] border-[#D0BFA0] bg-[#F8F2E5]" />
      <div className="absolute left-[8%] top-[12%] h-[25px] w-[65%] rotate-[18deg] border-y-[3px] border-[#D0BFA0] bg-[#F8F2E5]" />

      {/* Small streets */}
      <div className="absolute left-[17%] top-[20%] h-[250px] w-[13px] rotate-[55deg] rounded-full bg-[#F8F2E5]" />
      <div className="absolute right-[12%] top-[20%] h-[280px] w-[13px] rotate-[-45deg] rounded-full bg-[#F8F2E5]" />
      <div className="absolute bottom-[12%] left-[25%] h-[200px] w-[12px] rotate-[-60deg] rounded-full bg-[#F8F2E5]" />

      {/* Street labels */}
      <span className="absolute left-[7%] top-[40%] rotate-[-24deg] text-[9px] tracking-[.18em] text-[#78866B]">
        100 FEET ROAD
      </span>
      <span className="absolute right-[10%] top-[55%] rotate-[28deg] text-[9px] tracking-[.15em] text-[#78866B]">
        PUTHUR ROAD
      </span>
      <span className="absolute bottom-[15%] left-[12%] rotate-[10deg] text-[8px] tracking-[.15em] text-[#78866B]">
        PALAKKAD
      </span>

      {/* Buildings */}
      <div className="absolute left-[12%] top-[15%] flex h-16 w-24 rotate-[-5deg] items-center justify-center rounded-lg border border-[#B8AA8E] bg-[#F6EBD7] shadow-sm">
        <Store size={22} strokeWidth={1.2} />
      </div>

      <div className="absolute right-[13%] top-[17%] flex h-20 w-24 rotate-[5deg] items-center justify-center rounded-lg border border-[#B8AA8E] bg-[#F6EBD7] shadow-sm">
        <Utensils size={22} strokeWidth={1.2} />
      </div>

      <div className="absolute bottom-[18%] right-[12%] flex h-16 w-24 rotate-[-5deg] items-center justify-center rounded-lg border border-[#B8AA8E] bg-[#F6EBD7] shadow-sm">
        <Coffee size={23} strokeWidth={1.2} />
      </div>

      {/* Trees */}
      {[
        "left-[8%] top-[65%]",
        "left-[25%] top-[12%]",
        "right-[25%] top-[75%]",
        "right-[8%] top-[38%]",
        "left-[47%] top-[13%]",
        "left-[15%] bottom-[12%]",
      ].map((position, index) => (
        <div
          key={index}
          className={`absolute ${position} flex h-9 w-9 items-center justify-center rounded-full bg-[#78916C] text-[#F3EBDD] shadow-md`}
        >
          <TreePine size={19} strokeWidth={1.4} />
        </div>
      ))}

      {/* MUSE location marker */}
      <div className="absolute left-[50%] top-[48%] z-20 -translate-x-1/2 -translate-y-1/2">
        <div className="relative flex flex-col items-center">

          {/* MUSE Café label */}
          <div
            className="mb-3 min-w-[190px] border-2 border-[#174C3C] bg-[#FFFDF5] px-7 py-5 text-center shadow-[0_10px_30px_rgba(16,56,46,0.28)]"
            style={{ opacity: 1, filter: "none" }}
          >
            <div
              className="font-serif text-4xl font-bold tracking-[0.1em]"
              style={{ color: "#10382E", WebkitTextFillColor: "#10382E" }}
            >
              MUSE
            </div>

            <div
              className="mt-1 text-[11px] font-bold uppercase tracking-[0.25em]"
              style={{ color: "#174C3C", WebkitTextFillColor: "#174C3C" }}
            >
              CAFÉ & ART
            </div>

            <div
              className="mt-2 text-[9px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: "#78866B", WebkitTextFillColor: "#78866B" }}
            >
              PALAKKAD
            </div>
          </div>

          {/* Location pin */}
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-[5px] border-[#F3EBDD] bg-[#174C3C] text-[#F3EBDD] shadow-xl">
            <MapPin size={23} />
          </div>

          <div className="h-3 w-3 rotate-45 bg-[#174C3C]" />

          <span className="mt-2 whitespace-nowrap border border-[#C3B77F]/40 bg-[#10382E] px-4 py-2 text-[9px] font-semibold uppercase tracking-[.2em] text-[#FFFDF5]">
            MUSE · YOU ARE HERE
          </span>

        </div>
      </div>


      {/* Map legend */}
      <div className="absolute bottom-5 left-5 border border-[#174C3C]/15 bg-[#F8F2E5]/95 px-4 py-3 shadow-md">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#174C3C]" />
          <span className="text-[8px] uppercase tracking-[.16em]">
            MUSE Café & Art
          </span>
        </div>
        <p className="mt-1 text-[8px] text-[#78866B]">
          Palakkad, Kerala
        </p>
      </div>

      <div className="absolute right-5 top-5 border border-[#174C3C]/15 bg-[#F8F2E5]/90 px-3 py-2 text-[8px] uppercase tracking-[.2em]">
        Illustrated location
      </div>
    </div>
  );
}

export default function VisitPage() {
  return (
    <main className="min-h-screen bg-[#0D2019] text-[#F3EBDD]">
      <section className="px-6 pb-24 pt-20 md:px-12 md:pb-32 md:pt-28">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-[9px] uppercase tracking-[.28em] text-[#C3B77F]">
                01 — FIND YOUR WAY
              </p>
              <h1 className="font-serif text-6xl leading-[.95] md:text-8xl">
                Come find
                <br />
                <em className="text-[#D8CDBB]">your MUSE.</em>
              </h1>
            </div>
            <p className="max-w-sm text-sm leading-7 text-white/60">
              A little escape in the heart of Palakkad.
              Find us, step inside and stay a little longer.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
            {/* Contact information */}
            <div className="flex flex-col justify-center">
              <div className="space-y-9">
                <div className="flex gap-5">
                  <MapPin className="mt-1 shrink-0 text-[#C3B77F]" size={21} />
                  <div>
                    <h2 className="font-serif text-xl">Find us here</h2>
                    <p className="mt-3 text-sm leading-7 text-white/60">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <Clock className="mt-1 shrink-0 text-[#C3B77F]" size={21} />
                  <div>
                    <h2 className="font-serif text-xl">Opening hours</h2>
                    <p className="mt-3 text-sm text-white/60">
                      {siteConfig.hours}
                    </p>
                    {siteConfig.hoursNeedsVerification && (
                      <p className="mt-2 text-[8px] uppercase tracking-[.15em] text-[#C3B77F]">
                        Hours pending final verification
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex gap-5">
                  <Phone className="mt-1 shrink-0 text-[#C3B77F]" size={21} />
                  <div>
                    <h2 className="font-serif text-xl">Call us</h2>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="mt-3 block text-sm text-white/60 transition hover:text-[#D8CDBB]"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex gap-5">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center text-xs font-bold text-[#C3B77F]">
                    ig
                  </span>
                  <div>
                    <h2 className="font-serif text-xl">Follow MUSE</h2>
                    <a
                      href={siteConfig.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 block text-sm text-white/60 transition hover:text-[#D8CDBB]"
                    >
                      Visit MUSE on Instagram
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-12 inline-flex w-fit items-center gap-5 border border-[#C3B77F]/50 px-7 py-4 text-[9px] uppercase tracking-[.2em] text-[#F3EBDD] transition hover:bg-[#C3B77F] hover:text-[#10382E]"
              >
                Get directions
                <ArrowUpRight size={15} />
              </a>
            </div>

            {/* Illustrated map */}
            <div>
              <IllustratedMap />
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/15 pt-5">
                <p className="text-[9px] uppercase tracking-[.2em] text-white/45">
                  MUSE Café & Art · Palakkad
                </p>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[9px] uppercase tracking-[.2em] text-[#C3B77F] hover:text-white"
                >
                  Open real map ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

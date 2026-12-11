
import type { Metadata } from "next";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with MUSE Café & Art, Palakkad. Send an enquiry or plan your next visit.",
};

export default function ContactPage() {
  return (
    <main className="bg-[#F3EBDD]">
      <PageHero
        eyebrow="CONTACT MUSE"
        title="Every connection"
        italic="begins somewhere."
        description="A table to share, a coffee to enjoy, or simply a conversation. We'd love to hear from you."
        image="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1800&q=88"
      />

      {/* INTRO */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-[1250px]">
          <div className="grid gap-16 lg:grid-cols-[.85fr_1.15fr]">

            {/* LEFT — CONTACT DETAILS */}
            <div>
              <SectionHeading
                number="01"
                eyebrow="GET IN TOUCH"
                title={
                  <>
                    Say hello,
                    <br />
                    <em>stay awhile.</em>
                  </>
                }
              />

              <p className="mt-8 max-w-md text-sm leading-8 text-[#706F62]">
                Whether you have a question about our menu, want to plan a
                gathering, or simply wish to connect, we're always happy
                to hear from you.
              </p>

              <div className="mt-12 space-y-8">

                {/* PHONE */}
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="group flex items-start gap-5 border-b border-[#174C3C]/15 pb-7"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#174C3C]/20 text-[#174C3C] transition group-hover:bg-[#174C3C] group-hover:text-[#F3EBDD]">
                    <Phone size={18} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[9px] uppercase tracking-[.22em] text-[#78866B]">
                      CALL US
                    </p>
                    <p className="mt-2 text-lg text-[#174C3C]">
                      {siteConfig.phoneDisplay}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={17}
                    className="text-[#78866B] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>

                {/* EMAIL */}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-start gap-5 border-b border-[#174C3C]/15 pb-7"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#174C3C]/20 text-[#174C3C] transition group-hover:bg-[#174C3C] group-hover:text-[#F3EBDD]">
                    <Mail size={18} strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] uppercase tracking-[.22em] text-[#78866B]">
                      WRITE TO US
                    </p>
                    <p className="mt-2 break-all text-base text-[#174C3C]">
                      {siteConfig.email}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-[#78866B] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>

                {/* ADDRESS */}
                <div className="flex items-start gap-5 border-b border-[#174C3C]/15 pb-7">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#174C3C]/20 text-[#174C3C]">
                    <MapPin size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-[.22em] text-[#78866B]">
                      FIND MUSE
                    </p>
                    <p className="mt-2 max-w-xs text-sm leading-7 text-[#706F62]">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>

                {/* HOURS */}
                <div className="flex items-start gap-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#174C3C]/20 text-[#174C3C]">
                    <Clock size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-[.22em] text-[#78866B]">
                      OPENING HOURS
                    </p>
                    <p className="mt-2 text-sm text-[#706F62]">
                      {siteConfig.hours}
                    </p>
                    {siteConfig.hoursNeedsVerification && (
                      <p className="mt-2 text-[8px] uppercase tracking-[.12em] text-[#9A8052]">
                        Hours pending confirmation
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* INSTAGRAM */}
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-12 inline-flex items-center gap-4 border border-[#174C3C]/30 px-6 py-4 text-[9px] uppercase tracking-[.2em] text-[#174C3C] transition hover:bg-[#174C3C] hover:text-[#F3EBDD]"
              >
                FOLLOW MUSE ON INSTAGRAM
                <ArrowUpRight size={15} />
              </a>
            </div>

            {/* RIGHT — FORM */}
            <div>
              <div className="mb-8 flex items-end justify-between border-b border-[#174C3C]/20 pb-6">
                <div>
                  <p className="text-[9px] uppercase tracking-[.24em] text-[#78866B]">
                    02 — YOUR MESSAGE
                  </p>
                  <h2 className="mt-3 font-serif text-4xl text-[#174C3C] md:text-5xl">
                    Let's talk.
                  </h2>
                </div>
                <span className="hidden text-[9px] uppercase tracking-[.18em] text-[#78866B] sm:block">
                  WE'RE LISTENING
                </span>
              </div>

              <div className="border border-[#174C3C]/15 bg-[#EAE1D2] p-5 md:p-9">
                <p className="mb-8 max-w-md text-sm leading-7 text-[#706F62]">
                  Send us a message and tell us what you have in mind.
                  We'll be glad to connect.
                </p>
                <ContactForm />
              </div>

              <div className="mt-8 flex items-center justify-between border-b border-[#174C3C]/15 pb-5">
                <p className="text-[9px] uppercase tracking-[.18em] text-[#78866B]">
                  MUSE CAFÉ & ART
                </p>
                <p className="font-serif text-sm italic text-[#174C3C]">
                  Where Art Meets Taste.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BOTTOM BRAND STRIP */}
      <section className="overflow-hidden bg-[#174C3C] px-6 py-16 text-center text-[#F3EBDD] md:py-20">
        <p className="text-[9px] uppercase tracking-[.3em] text-[#C3B77F]">
          A PLACE TO CONNECT
        </p>
        <h2 className="mt-5 font-serif text-4xl md:text-6xl">
          See you at <em>MUSE.</em>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-white/60">
          Good coffee, thoughtful food and moments worth remembering.
          We look forward to welcoming you.
        </p>
        <a
          href={siteConfig.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center gap-4 border border-[#C3B77F]/50 px-7 py-4 text-[9px] uppercase tracking-[.2em] transition hover:bg-[#C3B77F] hover:text-[#10382E]"
        >
          FIND YOUR WAY
          <ArrowUpRight size={15} />
        </a>
      </section>
    </main>
  );
}

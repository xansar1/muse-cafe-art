import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = { title: "Events", description: "Creative gatherings and experiences at MUSE Café & Art in Palakkad." };

export default function EventsPage() {
  return (
    <main className="bg-[#F3EBDD]">
      <PageHero eyebrow="EVENTS & EXPERIENCES" title="Come together," italic="create together." description="A growing programme of art-led, community-minded experiences." image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800&q=88" />
      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-[1250px]">
          <SectionHeading number="01" eyebrow="POSSIBLE EXPERIENCES" title={<>Made for<br /><em>curious company.</em></>} />
          <div className="mt-14 grid gap-6 md:grid-cols-3">{[
            ["Art Exhibitions","Curated visual displays that allow emerging and established ideas to meet over coffee."],
            ["Creative Gatherings","Artist talks, conversation circles and shared moments of making and discovery."],
            ["Café Experiences","Food, music and thoughtfully themed gatherings designed around hospitality."]
          ].map(([title,text], index)=><article key={title} className="border-t border-[#174C3C]/20 pt-6"><span className="text-[9px] uppercase tracking-[.2em] text-[#78866B]">Category 0{index+1}</span><h2 className="mt-12 text-3xl text-[#174C3C]">{title}</h2><p className="mt-5 text-sm leading-8 text-[#706F62]">{text}</p></article>)}</div>
          <div className="mt-12 border border-[#174C3C]/15 bg-[#EAE1D2] px-6 py-7"><p className="text-xs leading-7 text-[#706F62]"><strong className="text-[#174C3C]">Upcoming programme:</strong> No confirmed events, dates or artist details are published here yet.</p></div>
        </div>
      </section>
      <section className="bg-[#174C3C] px-6 py-24 text-center text-[#F3EBDD] md:px-12">
        <h2 className="mx-auto max-w-3xl text-5xl md:text-7xl">Have an idea<br /><em>for MUSE?</em></h2>
        <p className="mx-auto mt-6 max-w-md text-sm leading-8 text-white/65">Share an exhibition or gathering enquiry with the MUSE team.</p>
        <Link href="/contact" className="mt-9 inline-flex items-center gap-4 bg-[#F3EBDD] px-8 py-4 text-[9px] uppercase tracking-[.2em] text-[#174C3C]">Make an Enquiry<ArrowUpRight size={15} /></Link>
      </section>
    </main>
  );
}

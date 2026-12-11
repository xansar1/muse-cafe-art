
import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the philosophy behind MUSE Café & Art in Palakkad.",
};

const textureStyle = {
  backgroundColor: "#E7DDCB",
  backgroundImage: `
    radial-gradient(ellipse at 20% 20%, rgba(255,255,255,.65), transparent 55%),
    radial-gradient(ellipse at 80% 75%, rgba(145,125,91,.12), transparent 60%),
    repeating-linear-gradient(115deg, rgba(110,95,70,.025) 0px, transparent 2px, transparent 5px)
  `,
};

export default function OurStoryPage() {
  return (
    <main className="bg-[#F3EBDD]">

      <PageHero
        eyebrow="OUR STORY"
        title="A space for"
        italic="curious minds."
        description="MUSE brings art, hospitality and thoughtful design into one expressive experience."
        image="/images/muse-entrance.png"
      />

      {/* PHILOSOPHY */}
      <section className="px-6 py-28 md:px-12 md:py-40">
        <div className="mx-auto grid max-w-[1250px] items-center gap-16 md:grid-cols-[.9fr_1.1fr]">

          <div>
            <SectionHeading
              number="01"
              eyebrow="THE PHILOSOPHY"
              title={<>Culture at the<br /><em>centre.</em></>}
            />

            <p className="mt-8 text-sm leading-8 text-[#706F62]">
              MUSE is conceived as more than a café. It is a meeting place
              for visual culture and everyday pleasure—where the careful
              craft of coffee, cuisine and interiors belongs to the same
              creative conversation.
            </p>
          </div>

          <div
            className="relative h-[420px] w-full overflow-hidden border border-[#C7B99F]"
            style={textureStyle}
          >
            <div className="absolute inset-5 border border-[#A99A7B]/40" />
            <div className="absolute inset-0 flex items-center justify-center p-10 md:p-14">
              <Image
                src="/images/muse-floral-monogram.webp"
                alt="MUSE Café & Art floral monogram"
                width={620}
                height={504}
                className="h-full w-full object-contain drop-shadow-[0_12px_18px_rgba(23,76,60,.08)]"
              />
            </div>
            <div className="absolute bottom-8 left-8 text-[9px] tracking-[.25em] text-[#75664C]">
              MUSE · CULTURE · CREATIVITY
            </div>
          </div>

        </div>
      </section>

      {/* THREE PILLARS */}
      <section className="bg-[#174C3C] px-6 py-28 text-[#F3EBDD] md:px-12">
        <div className="mx-auto grid max-w-[1250px] gap-14 md:grid-cols-3">

          {[
            {
              number: "01",
              title: "Art",
              text: "Visual expression gives the space texture, character and a point of reflection.",
            },
            {
              number: "02",
              title: "Taste",
              text: "Coffee and cuisine turn a creative visit into a complete sensory experience.",
            },
            {
              number: "03",
              title: "Connection",
              text: "The most memorable moments happen when people gather, share and stay curious.",
            },
          ].map((item) => (
            <article
              key={item.number}
              className="border-t border-white/20 pt-6"
            >
              <span className="text-[9px] tracking-[.2em] text-[#C3C7A8]">
                {item.number}
              </span>
              <h2 className="mt-12 text-4xl">{item.title}</h2>
              <p className="mt-5 text-sm leading-8 text-white/65">
                {item.text}
              </p>
            </article>
          ))}

        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="px-6 py-28 md:px-12 md:py-40">
        <div className="mx-auto grid max-w-[1250px] items-center gap-16 md:grid-cols-2">

          <div
            className="relative h-[420px] w-full overflow-hidden border border-[#C7B99F]"
            style={textureStyle}
          >
            <div className="absolute inset-5 border border-[#A99A7B]/40" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-serif text-6xl italic text-[#174C3C]/65">
                A slower moment.
              </span>
            </div>
            <div className="absolute bottom-8 left-8 text-[9px] tracking-[.25em] text-[#75664C]">
              COFFEE · CONVERSATION · TIME
            </div>
          </div>

          <div>
            <SectionHeading
              number="02"
              eyebrow="THE EXPERIENCE"
              title={<>Every detail,<br /><em>an invitation.</em></>}
            />

            <p className="mt-8 max-w-md text-sm leading-8 text-[#706F62]">
              From a quiet coffee to a shared meal or a day spent among art,
              MUSE invites every guest to create a personal rhythm within
              the space.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}

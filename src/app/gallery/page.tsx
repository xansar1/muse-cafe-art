import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = { title: "Gallery", description: "A photographic view of the interiors, food, coffee and creative atmosphere at MUSE Café & Art." };

export default function GalleryPage() {
  return (
    <main className="bg-[#F3EBDD]">
      <PageHero eyebrow="GALLERY" title="Moments," italic="through our lens." description="Atmosphere, flavour and creative detail—gathered into a visual collection." image="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1800&q=88" />
      <section className="px-6 py-20 md:px-12 md:py-28"><div className="mx-auto max-w-[1250px]"><GalleryGrid /></div></section>
    </main>
  );
}

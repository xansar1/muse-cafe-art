"use client";

export default function PageHero({
  eyebrow,
  title,
  italic,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  description: string;
  image: string;
}) {
  return (
    <section className="page-hero relative flex min-h-[620px] items-end overflow-hidden bg-[#10382E] pt-32 text-[#F3EBDD] md:min-h-[720px]">
      <div
        className="page-hero-image absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className="page-hero-shade absolute inset-0" />
      <div className="relative z-10 mx-auto w-full max-w-[1350px] px-6 pb-16 md:px-12 md:pb-24">
        <div className="page-hero-copy">
          <p className="text-[9px] uppercase tracking-[0.32em] text-[#D2B779]">{eyebrow}</p>
          <h1 className="mt-6 max-w-4xl text-[clamp(58px,9vw,112px)] leading-[.92]">
            {title} {italic && <em className="block font-normal text-[#E8D8B1]">{italic}</em>}
          </h1>
          <p className="mt-7 max-w-lg text-sm leading-8 text-white/80">{description}</p>
        </div>
      </div>
    </section>
  );
}

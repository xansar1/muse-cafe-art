export default function SectionHeading({
  number,
  eyebrow,
  title,
  align = "left",
}: {
  number: string;
  eyebrow: string;
  title: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <div className={`section-eyebrow flex items-center gap-3 text-[9px] uppercase tracking-[0.25em] text-[#78866B] ${align === "center" ? "justify-center" : ""}`}>
        <span>{number}</span><span className="section-rule h-px w-8 bg-[#78866B]/50" /><span>{eyebrow}</span>
      </div>
      <h2 className="mt-7 text-5xl leading-[1.05] text-[#174C3C] md:text-7xl">{title}</h2>
    </div>
  );
}

const ITEMS = [
  "Bladeless LASIK",
  "Premium-IOL cataract",
  "Minimally invasive glaucoma",
  "Pediatric & myopia management",
  "Medical retina with OCT-A",
  "Scleral lens fitting",
  "Same-day exam reports",
  "Single-surgeon promise",
];

export function MarqueeStrip() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <section className="bg-[var(--color-ink)] text-[var(--color-bone)] py-5 overflow-hidden border-y border-[var(--color-rule)]">
      <div className="flex gap-12 animate-marquee whitespace-nowrap text-[0.85rem] tracking-[0.22em] uppercase">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-12">
            <span className="text-[var(--color-amber-soft)]">◆</span>
            <span>{item}</span>
          </span>
        ))}
      </div>
    </section>
  );
}

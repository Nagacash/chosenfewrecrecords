import { COLLABS } from "@/lib/content";

export function Collabs() {
  return (
    <section id="collabs" className="scroll-mt-20 px-5 pb-20 md:px-10 md:pb-28">
      <h2 className="mb-8 font-display text-3xl uppercase text-cream md:text-5xl">
        International features
      </h2>
      <ul className="border-b border-cream/10">
        {COLLABS.map((c) => (
          <li key={c.name} className="grid gap-1 border-t border-cream/10 py-6 md:grid-cols-[minmax(12rem,1.2fr)_1fr_1fr] md:items-baseline md:gap-8">
            <span className="font-display text-2xl uppercase text-cream md:text-3xl">{c.name}</span>
            <span className="text-sm text-muted">{c.origin}</span>
            <span className="text-cream/75 md:text-right">{c.track}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

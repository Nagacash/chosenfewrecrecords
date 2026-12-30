import { FlagGermany, FlagGuyane, FlagUSA } from "@/components/ui/Flags";

const NODES = [
  {
    code: "GY",
    place: "Guyane",
    line: "French Guiana · Caribbean lineage · Martinique · St. Lucia",
    Flag: FlagGuyane,
    flagTitle: "Guyane",
  },
  {
    code: "CHI",
    place: "Chicago",
    line: "US-American on his father's side — Midwest heat in the blood",
    Flag: FlagUSA,
    flagTitle: "United States",
  },
  {
    code: "HH",
    place: "Hamburg",
    line: "Home base · Chosenfewrecords · building from the underground",
    Flag: FlagGermany,
    flagTitle: "Germany",
  },
];

/** Guyane × Chicago × Hamburg with real flags. */
export function RootsMesh() {
  return (
    <section id="roots" className="scroll-mt-20 px-5 py-20 md:px-10 md:py-28">
      <h1 className="font-display text-[13vw] uppercase leading-[0.86] tracking-[-0.025em] text-cream [font-stretch:75%] md:text-[8.5vw]">
        Guyane, Chicago,
        <br />
        Hamburg
      </h1>
      <p className="mt-8 max-w-[40ch] text-xl leading-snug text-muted">
        Black diaspora. Independent forever.
      </p>

      <ul className="mt-16 border-b border-cream/10">
        {NODES.map((n) => (
          <li key={n.code} className="grid items-center gap-5 border-t border-cream/10 py-8 md:grid-cols-[7rem_1fr_1.2fr] md:gap-10">
            <n.Flag className="h-14 w-[5.25rem]" title={n.flagTitle} />
            <h2 className="font-display text-4xl uppercase text-cream md:text-6xl">{n.place}</h2>
            <p className="max-w-[46ch] leading-relaxed text-cream/75">{n.line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

import Image from "next/image";
import { FlagGuyane } from "@/components/ui/Flags";

/** From the vault: the 1995 sleeve with its record pulled halfway out */
export function VaultStrip() {
  return (
    <section className="border-t border-cream/10 bg-surface px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2 md:gap-20">
        <div className="group relative aspect-square w-[78%]">
          <div
            aria-hidden
            className="absolute inset-[3%] translate-x-[30%] rounded-full shadow-[0_30px_60px_rgba(8,6,4,0.55)] transition-transform duration-700 ease-out [background:radial-gradient(circle,#141210_0_1.5%,#FF6A00_1.8%_17%,transparent_17.5%),repeating-radial-gradient(circle,#0c0a09_0_2px,#1f1b17_3px_4px)] group-hover:translate-x-[38%] motion-reduce:transition-none"
          />
          <Image
            src="/2ruff.jpg"
            alt="2ruff, Ya Ready? vinyl sleeve, 1995"
            fill
            sizes="(max-width:768px) 78vw, 34vw"
            className="object-cover shadow-[0_30px_60px_rgba(8,6,4,0.55)]"
          />
        </div>

        <div>
          <p className="text-sm font-semibold text-muted">From the vault, 1995</p>
          <h2 className="mt-3 font-display text-5xl uppercase leading-[0.9] text-cream md:text-7xl">
            2ruff
            <br />
            Ya Ready?
          </h2>
          <p className="mt-5 text-muted">B-side on Metronome / Polydor</p>
          <p className="mt-10 max-w-[34ch] border-t border-cream/15 pt-6 text-xl leading-relaxed text-cream">
            Guyanese roots. American blood. German home. Black independent forever.
          </p>
          <FlagGuyane className="mt-6 block h-10 w-[60px]" title="Guyane" />
        </div>
      </div>
    </section>
  );
}

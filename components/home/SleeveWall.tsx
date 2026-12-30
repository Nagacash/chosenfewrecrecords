import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CATALOGUE } from "@/lib/catalogue";

/** Real sleeve art, one tile per cover. */
const SLEEVES = CATALOGUE.filter(
  (item, i, all) =>
    item.artwork_url.startsWith("/covers/") &&
    all.findIndex((o) => o.artwork_url === item.artwork_url) === i,
).slice(0, 12);

export async function SleeveWall() {
  const t = await getTranslations("Nav");

  return (
    <section className="border-t border-cream/10 px-5 py-20 md:px-10 md:py-28">
      <div className="mb-10 flex items-end justify-between gap-4">
        <h2 className="font-display text-4xl uppercase text-cream md:text-6xl">{t("catalogue")}</h2>
        <Link href="/releases" className="text-sm font-semibold text-cream underline decoration-cream/40 underline-offset-8 hover:decoration-accent">
          {t("releases")}
        </Link>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
        {SLEEVES.map((item) => (
          <li key={item.id}>
            <Link href="/releases" className="group block">
              <span className="relative block aspect-square overflow-hidden bg-surface">
                <Image src={item.artwork_url} alt="" fill sizes="(max-width:640px) 50vw, 16vw" className="object-cover transition-transform duration-slow ease-out group-hover:scale-105" />
              </span>
              <span className="mt-3 block text-sm font-semibold text-cream">{item.title}</span>
              <span className="block text-sm text-muted">{item.artist}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Discography } from "@/components/home/Discography";
import { ARTIST } from "@/lib/content";
import { DISCOGS_PROFILE } from "@/lib/discogs";
import { pickLocaleText } from "@/lib/locale";
import { SOCIAL } from "@/lib/social";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return {
    title: "Shortlord — Hamburg Hip-Hop & Caribbean Artist",
    description:
      "Shortlord is a Hamburg hip-hop and Caribbean artist with roots in French Guiana and Chicago lineage. Owner of Chosenfewrecords since 2006.",
    alternates: { canonical: `/${locale}/artists/shortlord` },
    openGraph: {
      title: "Shortlord — Chosenfewrecords",
      description:
        "Hamburg hip-hop × Caribbean. Owner of Chosenfewrecords. Guyane · Chicago · Hamburg.",
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function ShortlordPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations("Artist");
  const current = await getLocale();
  const bio = pickLocaleText(ARTIST.bio, current);

  return (
    <>
      <section className="relative flex min-h-[88dvh] flex-col justify-end overflow-hidden">
        <Image
          src="/shortlord-photo.jpg"
          alt="Shortlord"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        <div className="relative px-5 pb-10 md:px-10">
          <p className="text-base font-semibold text-cream">{ARTIST.role}</p>
          <h1 className="mt-2 font-display text-[18vw] font-black uppercase leading-[0.82] tracking-[-0.03em] text-cream [font-stretch:75%]">
            Shortlord
          </h1>
        </div>
      </section>

      <section className="grid gap-16 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:px-10 md:py-28">
        <div>
          <SectionLabel>{t("label")}</SectionLabel>
          <p className="max-w-[30ch] text-2xl leading-snug text-cream md:text-4xl md:leading-[1.2]">
            Shortlord is a Hamburg hip-hop and Caribbean artist — roots in
            French Guiana, Chicago on his father&apos;s side — and the owner of
            Chosenfewrecords since 2006.
          </p>
          <p className="mt-8 max-w-[60ch] leading-relaxed text-cream/75">{bio}</p>
          <p className="mt-5 max-w-[60ch] leading-relaxed text-muted">
            {DISCOGS_PROFILE}
          </p>
          <div className="mt-8 flex flex-wrap gap-6 text-sm font-semibold">
            <a href={SOCIAL.instagramShortlord} target="_blank" rel="noopener noreferrer" className="text-cream underline decoration-cream/40 underline-offset-8 hover:decoration-accent">
              Instagram @shortlord_hh
            </a>
            <a href={ARTIST.discogsUrl} target="_blank" rel="noopener noreferrer" className="text-cream underline decoration-cream/40 underline-offset-8 hover:decoration-accent">
              Discogs credits
            </a>
          </div>

          <dl className="mt-14 flex flex-wrap gap-x-14 gap-y-8 border-t border-cream/10 pt-8">
            {ARTIST.badges.map((b) => (
              <div key={b.txt} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-muted">{b.txt}</dt>
                <dd className="font-display text-4xl font-black text-cream">{b.num}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ol>
          {ARTIST.timeline.map((row) => (
            <li
              key={`${row.year}-${row.text.slice(0, 24)}`}
              className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-cream/10 py-4"
            >
              <span className="font-semibold tabular-nums text-cream">{row.year}</span>
              <span className="leading-relaxed text-muted">
                {row.text}
                {"badge" in row && row.badge ? (
                  <span className="ml-2 text-sm text-accent">{row.badge}</span>
                ) : null}
                {"href" in row && row.href ? (
                  <>
                    {" "}
                    <a href={row.href} target="_blank" rel="noopener noreferrer" className="text-cream underline decoration-cream/40 underline-offset-4 hover:decoration-accent">
                      {row.linkLabel}
                    </a>
                  </>
                ) : null}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-3 px-5 pb-20 md:grid-cols-[1.4fr_1fr] md:px-10">
        {[
          { src: "/photos/shortlord-3.jpg", alt: "Shortlord, close portrait", cls: "aspect-[4/3] md:aspect-auto md:min-h-[640px]" },
          { src: "/photos/shortlord-2.jpg", alt: "Shortlord in the city", cls: "aspect-[3/4]" },
        ].map((shot) => (
          <div key={shot.src} className={`relative overflow-hidden bg-surface ${shot.cls}`}>
            <Image src={shot.src} alt={shot.alt} fill className="object-cover object-top" sizes="(max-width:768px) 100vw, 55vw" />
          </div>
        ))}
      </section>

      <Discography />
    </>
  );
}

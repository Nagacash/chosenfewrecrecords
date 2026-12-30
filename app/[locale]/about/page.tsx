import type { Metadata } from "next";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { InstagramEmbed } from "@/components/ui/InstagramEmbed";
import { ABOUT } from "@/lib/content";
import { pickLocaleText } from "@/lib/locale";

const BUNDESLIGA_IG = "https://www.instagram.com/tv/CYZCXOBoGmg/";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "About" });
  const m = await getTranslations({ locale, namespace: "Meta" });
  return {
    title: t("faq1q").replace(/\?$/, ""),
    description: t("answer"),
    alternates: { canonical: `/${locale}/about` },
    openGraph: {
      title: `${m("brand")} — ${t("headline3")} ${t("headline4")}`,
      description: t("answer"),
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: m("ogAlt") }],
    },
  };
}

export default async function AboutPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations("About");
  const current = await getLocale();
  const body = pickLocaleText(ABOUT.body, current);

  const faqs = [
    { q: t("faq1q"), a: t("faq1a") },
    { q: t("faq2q"), a: t("faq2a") },
    { q: t("faq3q"), a: t("faq3a") },
  ];

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <section className="px-5 pb-20 pt-20 md:px-10 md:pt-28">
        <SectionLabel>{t("label")}</SectionLabel>
        <h1 className="font-display text-[13vw] uppercase leading-[0.86] tracking-[-0.025em] text-cream [font-stretch:75%] md:text-[8.5vw]">
          {t("headline1")} {t("headline2")}
          <br />
          {t("headline3")} {t("headline4")}
        </h1>
        <div className="mt-12 grid gap-10 border-t border-cream/10 pt-10 md:grid-cols-2 md:gap-16">
          <p className="max-w-[32ch] text-2xl leading-snug text-cream md:text-3xl">{t("answer")}</p>
          <p className="max-w-[60ch] leading-relaxed text-cream/70">{body}</p>
        </div>
      </section>

      <div className="relative aspect-[4/3] w-full md:aspect-[21/9]">
        <Image src="/shortlord-photo.jpg" alt="Shortlord" fill sizes="100vw" className="object-cover object-[center_30%]" />
      </div>

      <section className="px-5 py-20 md:px-10 md:py-28">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {ABOUT.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-sm text-muted">{s.label}</dt>
              <dd className="font-display text-5xl text-cream md:text-6xl">{s.num}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-16 border-b border-cream/10">
          {ABOUT.accolades.map((a) => (
            <div key={a.label} className="grid gap-3 border-t border-cream/10 py-7 md:grid-cols-[18rem_1fr] md:gap-10">
              <h2 className="text-lg font-semibold text-cream">{a.label}</h2>
              <p className="max-w-[65ch] leading-relaxed text-muted">
                {a.body}
                {"href" in a && a.href ? (
                  <>
                    {" "}
                    <a href={a.href} target="_blank" rel="noopener noreferrer" className="text-cream underline decoration-cream/40 underline-offset-4 hover:decoration-accent">
                      {a.linkLabel}
                    </a>
                  </>
                ) : null}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-12 bg-surface px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[1fr_minmax(280px,420px)] lg:items-center">
        <div>
          <p className="text-sm font-semibold text-muted">Official DFL, @bundesliga, 2022</p>
          <h2 className="mt-3 font-display text-4xl uppercase leading-[0.9] text-cream md:text-7xl">
            You Are The
            <br />
            Bundesliga
          </h2>
          <p className="mt-6 max-w-[48ch] leading-relaxed text-cream/75">
            Shortlord on the verified Bundesliga Instagram — 6,500+ likes, 180M+
            fans in reach. From Hamburg underground to the league&apos;s official
            feed.
          </p>
          <a href={BUNDESLIGA_IG} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full bg-cream px-7 text-sm font-semibold text-background transition-transform active:scale-[0.98] mt-8">
            Watch on Instagram
          </a>
        </div>
        <InstagramEmbed permalink={BUNDESLIGA_IG} caption="Bundesliga Instagram — Shortlord campaign clip" />
      </section>

      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-10 md:grid-cols-[18rem_1fr]">
          <h2 id="faq-heading" className="font-display text-3xl uppercase text-cream">
            {t("faqTitle")}
          </h2>
          <div aria-labelledby="faq-heading">
            {faqs.map((f) => (
              <details key={f.q} className="group border-t border-cream/10 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-cream [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-muted transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-[65ch] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-wrap gap-8 border-t border-cream/10 pt-8 text-lg font-semibold">
          <Link href="/roots" className="text-cream underline decoration-cream/40 underline-offset-4 hover:decoration-accent">Roots</Link>
          <Link href="/features" className="text-cream underline decoration-cream/40 underline-offset-4 hover:decoration-accent">Features</Link>
          <Link href="/demo" className="text-cream underline decoration-cream/40 underline-offset-4 hover:decoration-accent">Demo</Link>
        </div>
      </section>
    </div>
  );
}

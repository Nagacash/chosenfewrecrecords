import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PARTNERS } from "@/lib/content";
import { SOCIAL } from "@/lib/social";
import { BrandMark } from "@/components/ui/BrandMark";
import { FlagGuyane } from "@/components/ui/Flags";

const PAGES = [
  { href: "/releases", key: "releases" },
  { href: "/artists/shortlord", key: "artist" },
  { href: "/videos", key: "videos" },
  { href: "/blog", key: "blog" },
  { href: "/about", key: "label" },
  { href: "/features", key: "features" },
  { href: "/roots", key: "roots" },
  { href: "/demo", key: "demo" },
] as const;

const SOCIALS = [
  { href: SOCIAL.instagram, label: "Instagram" },
  { href: SOCIAL.instagramShortlord, label: "Instagram Shortlord" },
  { href: SOCIAL.spotifyArtist, label: "Spotify" },
  { href: SOCIAL.youtube, label: "YouTube" },
];

const link = "text-[15px] text-muted transition-colors duration-fast hover:text-cream";

export async function Footer() {
  const t = await getTranslations("Footer");
  const nav = await getTranslations("Nav");
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t border-cream/10 bg-background px-5 pt-20 md:px-10">
      <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <BrandMark size="footer" href="/" />
          <p className="mt-5 max-w-[30ch] text-lg leading-relaxed text-cream">{t("tagline")}</p>
          <a href="mailto:maurice@nagacodex.cloud" className="mt-4 inline-block text-[15px] text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-accent">
            maurice@nagacodex.cloud
          </a>
          <p className="mt-6 flex items-center gap-3 text-sm text-muted">
            <FlagGuyane className="block h-6 w-9" title="Guyane" />
            Guyane, Chicago, Hamburg
          </p>
        </div>

        <nav aria-label={t("navigate")}>
          <p className="mb-5 text-sm font-semibold text-cream">{t("navigate")}</p>
          <ul className="space-y-3">
            {PAGES.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={link}>
                  {nav(p.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-5 text-sm font-semibold text-cream">{t("connect")}</p>
          <ul className="space-y-3">
            {SOCIALS.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div id="partners" className="scroll-mt-24">
          <p className="mb-5 text-sm font-semibold text-cream">{t("partners")}</p>
          <ul className="space-y-4">
            {PARTNERS.map((p) => (
              <li key={p.url}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className={link}>
                  {p.name}
                </a>
                <p className="mt-1 text-sm leading-snug text-muted/80">{p.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-20 flex flex-col gap-3 border-t border-cream/10 py-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p>{t("copy", { year })}</p>
        <div className="flex gap-6 sm:pr-32">
          <Link href="/impressum" className="hover:text-cream">
            {t("impressum")}
          </Link>
          <Link href="/datenschutz" className="hover:text-cream">
            {t("datenschutz")}
          </Link>
        </div>
      </div>

      <p
        aria-hidden
        className="select-none whitespace-nowrap pb-4 text-center font-display text-[16.5vw] font-black uppercase leading-[0.8] tracking-[-0.03em] text-cream/[0.07] [font-stretch:75%]"
      >
        Chosen Few
      </p>
    </footer>
  );
}

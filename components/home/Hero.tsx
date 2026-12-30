import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function Hero() {
  const t = await getTranslations("Hero");

  return (
    <section className="relative flex min-h-[calc(100dvh-3rem)] flex-col justify-end overflow-hidden bg-background">
      <Image
        src="/shortlord-photo.jpg"
        alt="ShortLord"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_20%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/20" />

      {/* emblem only: the crop hides the lettering under it (the wordmark below says it) */}
      <div className="pointer-events-none absolute left-5 top-24 aspect-[1971/1981] w-32 overflow-hidden md:left-10 md:top-28 md:w-56">
        <Image
          src="/chosenfew_logo_white.png"
          alt=""
          width={1971}
          height={2481}
          unoptimized
          priority
          className="h-auto w-full"
        />
      </div>

      <div className="relative px-5 pb-8 md:px-10 md:pb-10">
        <div className="flex flex-col gap-6 pb-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[40ch] text-lg leading-relaxed text-cream md:text-xl">
            {t("sub")}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/releases"
              className="inline-flex min-h-12 items-center rounded-full bg-cream px-7 text-sm font-semibold text-background transition-colors duration-fast hover:bg-accent"
            >
              {t("ctaRelease")}
            </Link>
            <Link
              href="/videos"
              className="inline-flex min-h-12 items-center text-sm font-semibold text-cream underline decoration-cream/40 underline-offset-8 transition-colors duration-fast hover:decoration-accent"
            >
              {t("ctaVideos")}
            </Link>
          </div>
        </div>
        <h1 className="animate-fade-in border-t border-cream/25 pt-4 font-display text-[44px] font-black uppercase leading-[0.85] tracking-[-0.03em] text-cream [font-stretch:75%] md:whitespace-nowrap md:text-[calc((100vw-6rem)/6.9)]">
          {t("line1")} {t("line2")} {t("line3")}
        </h1>
      </div>
    </section>
  );
}

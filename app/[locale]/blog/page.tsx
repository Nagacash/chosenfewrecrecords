import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { POSTS } from "@/lib/blog";
import { pickLocaleText } from "@/lib/locale";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Blog" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: `/${locale}/blog` },
  };
}

export default async function BlogPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations("Blog");

  return (
    <section className="mx-auto max-w-3xl px-5 pb-20 pt-28 md:px-10">
      <h1 className="font-display text-4xl font-bold uppercase text-cream">
        {t("title")}
      </h1>
      <ul className="mt-10 divide-y divide-cream/10">
        {POSTS.map((post) => (
          <li key={post.slug} className="py-6">
            <time dateTime={post.date} className="font-mono text-[10px] tracking-[0.2em] text-muted">
              {new Date(post.date).toLocaleDateString(locale)}
            </time>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase">
              <Link href={`/blog/${post.slug}`} className="text-cream hover:text-accent">
                {pickLocaleText(post.title, locale)}
              </Link>
            </h2>
            <p className="mt-2 text-muted">{pickLocaleText(post.excerpt, locale)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { VideoCard } from "@/components/ui/VideoCard";
import { POSTS, getPost } from "@/lib/blog";
import { isAppLocale, pickLocaleText } from "@/lib/locale";
import { NEW_TRACKS, CURATED_VIDEOS } from "@/lib/youtube";

type Props = { params: { locale: string; slug: string } };

export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));

export function generateMetadata({ params: { locale, slug } }: Props): Metadata {
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: pickLocaleText(post.title, locale),
    description: pickLocaleText(post.excerpt, locale),
    alternates: { canonical: `/${locale}/blog/${slug}` },
  };
}

export default async function PostPage({ params: { locale, slug } }: Props) {
  setRequestLocale(locale);
  const post = getPost(slug);
  if (!post) notFound();
  const t = await getTranslations("Blog");
  const videos = [...NEW_TRACKS, ...CURATED_VIDEOS];

  return (
    <article className="mx-auto max-w-3xl px-5 pb-20 pt-28 md:px-10">
      <Link href="/blog" className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted hover:text-accent">
        ← {t("title")}
      </Link>
      <h1 className="mt-6 font-display text-4xl font-bold uppercase text-cream">
        {pickLocaleText(post.title, locale)}
      </h1>
      <time dateTime={post.date} className="mt-3 block font-mono text-[10px] tracking-[0.2em] text-muted">
        {new Date(post.date).toLocaleDateString(locale)}
      </time>
      {post.body[isAppLocale(locale) ? locale : "en"].map((paragraph) => (
        <p key={paragraph} className="mt-6 leading-relaxed text-muted">
          {paragraph}
        </p>
      ))}
      <div className="mt-10 grid gap-4">
        {post.videoIds.map((id) => (
          <VideoCard key={id} id={id} title={videos.find((v) => v.id === id)?.title ?? ""} />
        ))}
      </div>
    </article>
  );
}

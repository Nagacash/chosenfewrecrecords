import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const LINKS = [
  { href: "/artists/shortlord", key: "artist" as const },
  { href: "/videos", key: "videos" as const },
  { href: "/blog", key: "blog" as const },
  { href: "/about", key: "label" as const },
];

export async function HomeNext() {
  const t = await getTranslations("Nav");

  return (
    <section className="border-t border-cream/10 px-5 py-12 md:px-10">
      <ul>
        {LINKS.map((item) => (
          <li key={item.href} className="border-b border-cream/10 last:border-0">
            <Link href={item.href} className="block py-5 font-display text-4xl uppercase text-cream transition-colors duration-fast hover:text-accent md:text-6xl">
              {t(item.key)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

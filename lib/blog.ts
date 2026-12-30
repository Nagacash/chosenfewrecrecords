import type { AppLocale } from "@/lib/locale";

type Localized = Record<AppLocale, string>;

export type Post = {
  slug: string;
  date: string;
  title: Localized;
  excerpt: Localized;
  body: Record<AppLocale, string[]>;
  videoIds: string[];
};

/** Newest first. To publish, add an entry here. */
export const POSTS: Post[] = [
  {
    slug: "new-tracks-freestyle-faf-remix",
    date: "2026-12-30",
    title: {
      en: "Two new tracks: Freestyle and the FAF remix",
      de: "Zwei neue Tracks: Freestyle und der FAF-Remix",
      fr: "Deux nouveaux titres : Freestyle et le remix de FAF",
    },
    excerpt: {
      en: "ShortLord’s Freestyle video and his remix of BigXthaPlug & GloRilla’s FAF are online.",
      de: "ShortLords Freestyle-Video und sein Remix von FAF (BigXthaPlug & GloRilla) sind online.",
      fr: "Le clip Freestyle de ShortLord et son remix de FAF (BigXthaPlug & GloRilla) sont en ligne.",
    },
    body: {
      en: [
        "Two new tracks from the Chosenfewrecords camp. First, ShortLord’s Freestyle, with an official music video.",
        "Second, a remix of FAF by BigXthaPlug & GloRilla, produced by Shortlord. Press play below.",
      ],
      de: [
        "Zwei neue Tracks aus dem Chosenfewrecords-Camp. Zuerst ShortLords Freestyle, mit offiziellem Musikvideo.",
        "Außerdem ein Remix von FAF von BigXthaPlug & GloRilla, produziert von Shortlord. Unten reinhören.",
      ],
      fr: [
        "Deux nouveaux titres du camp Chosenfewrecords. D’abord le Freestyle de ShortLord, avec son clip officiel.",
        "Ensuite, un remix de FAF de BigXthaPlug & GloRilla, produit par Shortlord. À écouter ci-dessous.",
      ],
    },
    videoIds: ["yVzWom50nwA", "e9x6RQ9EJd0"],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

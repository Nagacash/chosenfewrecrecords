import { getTranslations } from "next-intl/server";
import { VideoCard } from "@/components/ui/VideoCard";
import { NEW_TRACKS } from "@/lib/youtube";

export async function NewTracks() {
  const t = await getTranslations("NewTracks");

  return (
    <section className="bg-background px-5 py-16 md:px-10">
      <h2 className="font-display text-3xl font-bold uppercase text-cream">
        {t("title")}
      </h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {NEW_TRACKS.map((track) => (
          <VideoCard key={track.id} {...track} />
        ))}
      </div>
    </section>
  );
}

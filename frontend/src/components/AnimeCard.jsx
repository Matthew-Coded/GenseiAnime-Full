import { Link } from "react-router-dom";

export default function AnimeCard({ anime }) {
  const title = anime.title || "Untitled";
  const img = anime.images?.jpg?.image_url || anime.image_url || "";
  const score = anime.score ?? "—";

  return (
    <Link
      to={`/anime/${anime.mal_id}`}
      className="group rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 transition"
    >
      <div className="relative aspect-[3/4]">
        {img ? (
          <img
            src={img}
            alt={title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-white/5" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-90" />

        <div className="absolute bottom-3 left-3 right-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs px-2 py-1 rounded-xl bg-white/10 border border-white/10 text-white/80">
              Score: {score}
            </span>
          </div>
        </div>
      </div>

      <div className="p-3">
        <h3 className="text-sm font-semibold line-clamp-2 group-hover:text-white">
          {title}
        </h3>
        <p className="mt-1 text-xs text-white/60 line-clamp-1">
          {anime.year || anime.aired?.prop?.from?.year || ""}
        </p>
      </div>
    </Link>
  );
}

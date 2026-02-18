import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { jikanService } from "../services/jikanService";
import { useAuth } from "../auth/AuthContext";
import { watchlistService } from "../services/watchlistService";

export default function AnimeDetails() {
  const { mal_id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const idNum = useMemo(() => Number(mal_id), [mal_id]);

  useEffect(() => {
    let ignore = false;

    (async () => {
      setLoading(true);
      setError("");
      try {
        const data = await jikanService.anime(idNum);
        if (!ignore) setAnime(data);
      } catch (e) {
        if (!ignore) setError(e.message || "Failed to load anime details.");
      } finally {
        if (!ignore) setLoading(false);
      }
    })();

    return () => {
      ignore = true;
    };
  }, [idNum]);

  async function handleAddToWatchlist() {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (!anime) return;

    setSaving(true);
    setError("");

    try {
      await watchlistService.create({
        mal_id: anime.mal_id,
        title: anime.title,
        image_url: anime.images?.jpg?.image_url || "",
        score: anime.score ?? null,
        status: "plan_to_watch",
      });

      navigate("/watchlist");
    } catch (e) {
      setError(e.message || "Failed to add to watchlist.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="pt-24 px-6 max-w-6xl mx-auto text-white/70">
        Loading anime details…
      </div>
    );
  }

  if (error && !anime) {
    return (
      <div className="pt-24 px-6 max-w-6xl mx-auto">
        <p className="text-red-300">{error}</p>
        <Link to="/genres" className="text-white/70 hover:text-white">
          ← Back to Browse
        </Link>
      </div>
    );
  }

  const img = anime?.images?.jpg?.large_image_url || anime?.images?.jpg?.image_url;
  const genres = anime?.genres?.map((g) => g.name) || [];
  const trailer = anime?.trailer?.url;

  return (
    <div className="pt-24 px-6 max-w-6xl mx-auto text-white">
      <Link to="/genres" className="text-white/70 hover:text-white">
        ← Back
      </Link>

      <div className="mt-6 grid lg:grid-cols-12 gap-8">
        {/* Poster */}
        <div className="lg:col-span-4">
          <div className="rounded-3xl overflow-hidden bg-white/5 border border-white/10">
            {img ? (
              <img src={img} alt={anime.title} className="w-full h-full object-cover" />
            ) : (
              <div className="aspect-[3/4] bg-white/5" />
            )}
          </div>

          <button
            onClick={handleAddToWatchlist}
            disabled={saving}
            className="mt-4 w-full px-5 py-3 rounded-2xl bg-blue-500 hover:bg-blue-600 disabled:opacity-60 transition font-semibold"
          >
            {saving ? "Adding…" : "Add to Watchlist"}
          </button>

          {trailer && (
            <a
              href={trailer}
              target="_blank"
              rel="noreferrer"
              className="mt-3 block text-center w-full px-5 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition font-semibold text-white/80"
            >
              Watch Trailer
            </a>
          )}

          {error && (
            <div className="mt-3 rounded-2xl border border-red-500/20 bg-red-500/10 p-3 text-red-200 text-sm">
              {error}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="lg:col-span-8">
          <h1 className="text-3xl sm:text-4xl font-semibold">{anime.title}</h1>
          {anime.title_english && (
            <p className="mt-1 text-white/60">{anime.title_english}</p>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            <Badge label={`Score: ${anime.score ?? "—"}`} />
            <Badge label={`Episodes: ${anime.episodes ?? "—"}`} />
            <Badge label={`Status: ${anime.status ?? "—"}`} />
            <Badge label={`Year: ${anime.year ?? anime.aired?.prop?.from?.year ?? "—"}`} />
          </div>

          {genres.length > 0 && (
            <div className="mt-5">
              <h2 className="text-lg font-semibold">Genres</h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {genres.map((g) => (
                  <span
                    key={g}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-white/70"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>
          )}

          {anime.synopsis && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold">Synopsis</h2>
              <p className="mt-2 text-white/70 leading-relaxed">{anime.synopsis}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Badge({ label }) {
  return (
    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-white/70">
      {label}
    </span>
  );
}

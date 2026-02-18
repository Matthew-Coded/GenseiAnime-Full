import { useEffect, useMemo, useState } from "react";
import { jikanService } from "../services/jikanService";
import AnimeCard from "../components/AnimeCard";
import PageShell from "../components/PageShell";

export default function Genres() {
  const [mode, setMode] = useState("top");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const title = useMemo(() => {
    if (mode === "top") return "Top Anime";
    if (mode === "new") return "New (Airing) Anime";
    if (mode === "season") return "This Season";
    return "Search Anime";
  }, [mode]);

  async function loadTop() {
    setLoading(true);
    setError("");
    try {
      const list = await jikanService.top();
      setItems(list);
    } catch (e) {
      setError(e.message || "Failed to load top anime.");
    } finally {
      setLoading(false);
    }
  }

  async function loadNew() {
    setLoading(true);
    setError("");
    try {
      const list = await jikanService.topAiring(); // top?filter=airing
      setItems(list);
    } catch (e) {
      setError(e.message || "Failed to load new anime.");
    } finally {
      setLoading(false);
    }
  }

  async function loadThisSeason() {
    setLoading(true);
    setError("");
    try {
      const list = await jikanService.seasonNow(); // /season/now
      setItems(list);
    } catch (e) {
      setError(e.message || "Failed to load this season.");
    } finally {
      setLoading(false);
    }
  }

  async function search() {
    setLoading(true);
    setError("");
    try {
      const list = await jikanService.search(query);
      setItems(list);
    } catch (e) {
      setError(e.message || "Search failed.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTop();
  }, []);

  function onSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setMode("search");
    search();
  }

  return (
    <PageShell>
      <div className="pt-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-semibold">{title}</h1>
            <p className="mt-2 text-white/60">
              Browse top anime or search by title.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMode("top");
                setQuery("");
                loadTop();
              }}
              className={`px-4 py-2 rounded-2xl border transition ${
                mode === "top"
                  ? "bg-white/10 border-white/10"
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              Top
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("new");
                setQuery("");
                loadNew();
              }}
              className={`px-4 py-2 rounded-2xl border transition ${
                mode === "new"
                  ? "bg-white/10 border-white/10"
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              New
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("season");
                setQuery("");
                loadThisSeason();
              }}
              className={`px-4 py-2 rounded-2xl border transition ${
                mode === "season"
                  ? "bg-white/10 border-white/10"
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              This Season
            </button>

            <form onSubmit={onSubmit} className="flex gap-2">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search anime..."
                className="w-52 sm:w-72 rounded-2xl bg-white/5 border border-white/10 px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500/30"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-2xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 transition"
              >
                Search
              </button>
            </form>
          </div>
        </div>

        {error && <div className="mt-6 text-red-400">{error}</div>}
        {loading && <div className="mt-6 text-white/60">Loading...</div>}

        {!loading && !error && (
          <div className="mt-8 grid gap-4 sm:gap-5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((a) => (
              <AnimeCard key={a.mal_id} anime={a} />
            ))}
          </div>
        )}
      </div>
    </PageShell>
  );
}

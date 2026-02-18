import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { jikanService } from "../services/jikanService";

const TABS = ["Popular", "New", "This Season"];

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden pt-24 sm:pt-28">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.22),rgba(2,6,23,0)_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(99,102,241,0.14),rgba(2,6,23,0)_55%)]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/80">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              Welcome to Gensei Anime
            </div>

            <h1 className="mt-8 leading-[0.95]">
              <span className="block text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-white">
                New Anime
              </span>
              <span className="block text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-sky-400 mt-3">
                Specific Genre
              </span>
              <span className="block text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-white mt-3">
                Find on Gensei Anime
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-white/60 leading-relaxed">
              Find your next Anime here on Gensei Anime. Get ready to binge
              watch your next obsession and many more to come! Are you ready to
              go on your next adventure? Let&apos;s find out!
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                to="/genres"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-blue-500 hover:bg-blue-600 transition text-white font-semibold shadow-lg shadow-blue-500/20"
              >
                Start Watching Now!
                <span aria-hidden>→</span>
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition text-white font-semibold"
              >
                <span className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Play className="w-4 h-4" />
                </span>
                Login
              </Link>
            </div>
          </div>

          {/* Right: Interactive Preview */}
          <div className="lg:col-span-6">
            <PreviewWindow />
          </div>
        </div>

        <div id="features" className="pt-24" />
      </div>
    </section>
  );
}

function PreviewWindow() {
  const [active, setActive] = useState("Popular");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!active) return;

    let ignore = false;

    (async () => {
      setLoading(true);
      setError("");

      try {
        let list;

        if (active === "Popular") {
          list = await jikanService.top();
        } else if (active === "New") {
          list = await jikanService.topAiring();
        } else {
          list = await jikanService.seasonNow();
        }

        const top4 = Array.isArray(list) ? list.slice(0, 4) : [];
        if (!ignore) setItems(top4);
      } catch (e) {
        if (ignore) return;

        const msg = e?.message || "Failed to load preview.";
        setError(msg.includes("429") ? "Rate limit reached. Please wait a minute." : msg);
      } finally {
        if (!ignore) setLoading(false);
      }
    })();

    return () => {
      ignore = true;
    };
  }, [active]);


  return (
    <div className="relative">
      <div className="absolute -inset-6 bg-blue-500/10 blur-3xl rounded-[3rem]" />

      <div className="relative rounded-[2rem] bg-white/5 border border-white/10 shadow-2xl overflow-hidden">
        {/* Window bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-white/5">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-400/90" />
            <span className="w-3 h-3 rounded-full bg-yellow-300/90" />
            <span className="w-3 h-3 rounded-full bg-green-400/90" />
            <span className="ml-3 text-sm text-white/70">Gensei Anime</span>
          </div>
          <div className="text-white/60 text-sm">▾</div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          {/* Tabs */}
          <div className="flex items-center gap-3">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setActive(t)}
                className={[
                  "px-4 py-2 rounded-xl text-sm border transition select-none",
                  t === active
                    ? "bg-blue-500/25 border-blue-500/40 text-white"
                    : "bg-white/5 border-white/10 text-white/70 hover:text-white hover:bg-white/10",
                ].join(" ")}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Inner panel */}
          <div className="relative mt-5 rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4 min-h-[280px] sm:min-h-[300px]">
            {loading && (
              <div className="text-white/60 text-sm">Loading preview…</div>
            )}

            {error && (
              <div className="text-red-300 text-sm">
                {error}
                <div className="text-white/50 mt-2">
                  Tip: confirm backend is running at{" "}
                  <span className="text-white/70">127.0.0.1:5000</span>
                </div>
              </div>
            )}

            {!loading && !error && (
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {items.map((a) => (
                  <PreviewCard key={a.mal_id} anime={a} />
                ))}
              </div>
            )}

            {/* Badge */}
            <div className="absolute right-3 bottom-3 sm:right-5 sm:bottom-5">
              <div className="rounded-2xl bg-blue-500/20 border border-blue-500/30 px-5 py-4 backdrop-blur-md shadow-lg">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span className="text-blue-300">GA</span>
                  <span className="text-white/90">{active}</span>
                </div>
                <p className="mt-2 text-xs text-white/70">
                  Preview 4 picks from this category.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* end body */}
      </div>
    </div>
  );
}

function PreviewCard({ anime }) {
  const title = anime?.title || "Untitled";
  const img = anime?.images?.jpg?.image_url || anime?.image_url || "";
  const score = anime?.score ?? "—";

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

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

        <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2">
          <span className="text-[10px] px-2 py-1 rounded-xl bg-white/10 border border-white/10 text-white/80">
            {score}
          </span>
        </div>
      </div>

      <div className="p-2.5">
        <h3 className="text-xs font-semibold line-clamp-2 group-hover:text-white">
          {title}
        </h3>
      </div>
    </Link>
  );
}

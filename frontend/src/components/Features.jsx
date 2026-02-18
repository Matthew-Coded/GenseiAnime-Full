import { Link } from "react-router-dom";
import { Flame, Search, BookmarkPlus, ArrowRight } from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "Top Anime",
      description:
        "Pull the top list instantly and jump into the highest-rated shows right away.",
      icon: Flame,
      accent: "from-blue-500/20 to-transparent",
      cta: { label: "Browse Top", to: "/genres" },
      bullets: ["Fast top list", "Click for details", "Powered by Jikan"],
    },
    {
      title: "Search",
      description:
        "Looking for a specific anime? Search by title and open full details in one click.",
      icon: Search,
      accent: "from-sky-500/20 to-transparent",
      cta: { label: "Search Anime", to: "/genres" },
      bullets: ["Title search", "Clean results", "Open detail pages"],
    },
    {
      title: "Watchlist",
      description:
        "Save anime with status, rating, notes, and favorites — fully backed by your database.",
      icon: BookmarkPlus,
      accent: "from-indigo-500/20 to-transparent",
      cta: { label: "View Watchlist", to: "/watchlist" },
      bullets: ["Create / Update / Delete", "JWT protected", "Persistent data"],
    },
  ];

  return (
    <section className="relative py-16 sm:py-20 px-6 lg:px-8">
      {/* subtle background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-500/10 blur-3xl rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl font-semibold text-white">
            Everything you need
          </h2>
          <p className="mt-3 text-white/60 max-w-2xl mx-auto">
            Browse anime, search by title, and save your favorites — all in one clean UI.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid gap-5 sm:gap-6 lg:grid-cols-3">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ title, description, icon: Icon, accent, bullets, cta }) {
  return (
    <div className="relative rounded-3xl bg-white/5 border border-white/10 overflow-hidden">
      {/* accent gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${accent}`} />
      <div className="relative p-7 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-white/80" />
          </div>

          <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60">
            Gensei
          </span>
        </div>

        <h3 className="mt-6 text-xl font-semibold text-white">{title}</h3>
        <p className="mt-2 text-sm text-white/65 leading-relaxed">
          {description}
        </p>

        <ul className="mt-6 space-y-2 text-sm text-white/70">
          {bullets.map((b) => (
            <li key={b} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400/80" />
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-7">
          <Link
            to={cta.to}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition text-white/80"
          >
            {cta.label}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Heart, Save } from "lucide-react";
import { useAuth } from "../auth/AuthContext";
import { watchlistService } from "../services/watchlistService";

const STATUS_OPTIONS = [
  { value: "plan_to_watch", label: "Plan to Watch" },
  { value: "watching", label: "Watching" },
  { value: "completed", label: "Completed" },
  { value: "dropped", label: "Dropped" },
];

export default function Watchlist() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");
  const [drafts, setDrafts] = useState({});

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    let ignore = false;

    (async () => {
      setLoading(true);
      setError("");
      try {
        const list = await watchlistService.list();

        if (!ignore) {
          setItems(list);

          const map = {};
          for (const it of list) {
            map[it.id] = {
              status: it.status ?? "plan_to_watch",
              rating: it.rating ?? "",
              notes: it.notes ?? "",
              favorite: Boolean(it.favorite),
            };
          }
          setDrafts(map);
        }
      } catch (e) {
        if (!ignore) setError(e?.message || "Failed to load watchlist.");
      } finally {
        if (!ignore) setLoading(false);
      }
    })();

    return () => {
      ignore = true;
    };
  }, [isAuthenticated, navigate]);

  const isEmpty = useMemo(
    () => !loading && items.length === 0,
    [loading, items],
  );

  function updateDraft(id, patch) {
    setDrafts((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...patch },
    }));
  }

  async function handleSave(id) {
    setBusyId(id);
    setError("");
    try {
      const payload = drafts[id];

      const updatedItem = await watchlistService.update(id, payload);

      setItems((prev) => prev.map((it) => (it.id === id ? updatedItem : it)));
    } catch (e) {
      setError(e?.message || "Failed to save changes.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id) {
    const ok = window.confirm("Remove this anime from your watchlist?");
    if (!ok) return;

    setBusyId(id);
    setError("");
    try {
      await watchlistService.remove(id);
      setItems((prev) => prev.filter((it) => it.id !== id));
      setDrafts((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    } catch (e) {
      setError(e?.message || "Failed to delete item.");
    } finally {
      setBusyId(null);
    }
  }

  if (loading) {
    return (
      <div className="pt-24 px-6 max-w-7xl mx-auto text-white/60">
        Loading watchlist…
      </div>
    );
  }

  return (
    <div className="pt-24 px-6 max-w-7xl mx-auto text-white">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-semibold">Your Watchlist</h1>
          <p className="mt-2 text-white/60">
            Update status, rating, notes, and favorites. This is saved to your
            database.
          </p>
        </div>

        <Link
          to="/genres"
          className="hidden sm:inline-flex px-4 py-2 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition text-white/80"
        >
          Browse Anime
        </Link>
      </div>

      {error && (
        <div className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-red-200">
          {error}
        </div>
      )}

      {isEmpty && (
        <div className="mt-10 rounded-3xl bg-white/5 border border-white/10 p-8 text-white/70">
          <div className="text-xl font-semibold">Your watchlist is empty.</div>
          <div className="mt-2 text-white/60">
            Go to Browse and add your first anime.
          </div>
          <Link
            to="/genres"
            className="inline-flex mt-6 px-5 py-3 rounded-2xl bg-blue-500 hover:bg-blue-600 transition font-semibold"
          >
            Start Browsing →
          </Link>
        </div>
      )}

      {!isEmpty && (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <WatchlistCard
              key={it.id}
              item={it}
              draft={drafts[it.id]}
              busy={busyId === it.id}
              onDraftChange={(patch) => updateDraft(it.id, patch)}
              onSave={() => handleSave(it.id)}
              onDelete={() => handleDelete(it.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function WatchlistCard({ item, draft, busy, onDraftChange, onSave, onDelete }) {
  const img = item.image_url || item.image || item.poster_url || "";

  return (
    <div className="rounded-3xl bg-white/5 border border-white/10 overflow-hidden">
      <Link
        to={`/anime/${item.mal_id}`}
        className="relative aspect-[3/4] bg-white/5 block group cursor-pointer hover:scale-[1.02] transition"

      >
        {img ? (
          <img
            src={img}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />

        <div className="absolute top-3 right-3">
          <button
            type="button"
            onClick={() => onDraftChange({ favorite: !draft?.favorite })}
            className={[
              "p-2 rounded-2xl border transition",
              draft?.favorite
                ? "bg-pink-500/20 border-pink-500/30"
                : "bg-white/5 border-white/10 hover:bg-white/10",
            ].join(" ")}
            title="Favorite"
            disabled={busy}
          >
            <Heart className="w-4 h-4" />
          </button>
        </div>

        <div className="absolute bottom-3 left-3 right-3">
          <div className="text-sm font-semibold line-clamp-2">{item.title}</div>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="text-[11px] px-2 py-1 rounded-xl bg-white/10 border border-white/10 text-white/80">
              Score: {item.score ?? "—"}
            </span>
            <span className="text-[11px] px-2 py-1 rounded-xl bg-white/10 border border-white/10 text-white/80">
              MAL: {item.mal_id ?? "—"}
            </span>
          </div>
        </div>
      </Link>

      <div className="p-4">
        <label className="block text-xs text-white/60 mb-1">Status</label>
        <select
          value={draft?.status ?? "plan_to_watch"}
          onChange={(e) => onDraftChange({ status: e.target.value })}
          disabled={busy}
          className="w-full rounded-2xl bg-white/5 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500/30"
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-white/60 mb-1">Rating</label>
            <input
              value={draft?.rating ?? ""}
              onChange={(e) => onDraftChange({ rating: e.target.value })}
              disabled={busy}
              placeholder="0-10"
              className="w-full rounded-2xl bg-white/5 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500/30"
            />
          </div>

          <div className="flex items-end justify-end gap-2">
            <button
              type="button"
              onClick={onDelete}
              disabled={busy}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition text-white/80"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onSave}
              disabled={busy}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-2xl bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 transition text-white"
            >
              <Save className="w-4 h-4" />
              Save
            </button>
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-xs text-white/60 mb-1">Notes</label>
          <textarea
            value={draft?.notes ?? ""}
            onChange={(e) => onDraftChange({ notes: e.target.value })}
            disabled={busy}
            rows={3}
            placeholder="Write a quick note…"
            className="w-full rounded-2xl bg-white/5 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500/30 resize-none"
          />
        </div>
      </div>
    </div>
  );
}

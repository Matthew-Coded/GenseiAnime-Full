import { apiClient } from "./apiClient";



function normalizeWatchlistItem(raw) {
  if (!raw) return null;

  const a = raw.anime ?? {};

  return {
    id: raw.id,
    status: raw.status ?? "plan_to_watch",
    rating: raw.rating ?? "",
    notes: raw.notes ?? "",
    favorite: Boolean(raw.is_favorite ?? raw.favorite),

    created_at: raw.created_at,

    mal_id: a.mal_id ?? a.malId ?? raw.mal_id ?? raw.malId,
    title: a.title ?? raw.title ?? "Untitled",
    image_url:
      a.image_url ??
      a.imageUrl ??
      a.images?.jpg?.image_url ??
      raw.image_url ??
      raw.imageUrl ??
      "",
    score: a.score ?? raw.score ?? null,
  };
}

function normalizeList(res) {
  const payload = res?.data ?? res;
  const list = payload?.data ?? payload ?? [];
  return Array.isArray(list) ? list.map(normalizeWatchlistItem).filter(Boolean) : [];
}

function normalizeItem(res) {
  const payload = res?.data ?? res;
  const item = payload?.data ?? payload ?? null;
  return normalizeWatchlistItem(item);
}

export const watchlistService = {
  async list() {
    const res = await apiClient.get("/watchlist", { auth: true });
    return normalizeList(res);
  },

  async create(payload) {
    const res = await apiClient.post("/watchlist", payload, { auth: true });
    return normalizeItem(res);
  },

  async update(id, payload) {
    const fixedPayload = {
      ...payload,
      ...(payload.favorite !== undefined ? { is_favorite: payload.favorite } : {}),
    };
    delete fixedPayload.favorite;

    const res = await apiClient.put(`/watchlist/${id}`, fixedPayload, { auth: true });
    return normalizeItem(res);
  },

  async remove(id) {
    return apiClient.del(`/watchlist/${id}`, { auth: true });
  },
};

import { apiClient } from "./apiClient";

function normalizeList(res) {
  const payload = res?.data ?? res;
  return payload?.data ?? payload ?? [];
}

function normalizeItem(res) {
  const payload = res?.data ?? res;
  return payload?.data ?? payload ?? null;
}

export const jikanService = {
  async top() {
    const res = await apiClient.get("/jikan/top", { auth: false });
    return normalizeList(res);
  },

  async topAiring() {
    const res = await apiClient.get("/jikan/top?filter=airing", { auth: false });
    return normalizeList(res);
  },

  async seasonNow() {
    const res = await apiClient.get("/jikan/season/now", { auth: false });
    return normalizeList(res);
  },

  async search(query) {
    const qs = new URLSearchParams({ q: query });
    const res = await apiClient.get(`/jikan/search?${qs.toString()}`, { auth: false });
    return normalizeList(res);
  },

  async anime(malId) {
    const res = await apiClient.get(`/jikan/anime/${malId}`, { auth: false });
    return normalizeItem(res);
  },
};



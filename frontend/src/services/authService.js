import { apiClient } from "./apiClient";

export const authService = {
  register(payload) {
    return apiClient.post("/users", payload, { auth: false });
  },
  login(payload) {
    return apiClient.post("/users/login", payload, { auth: false });
  },
  profile() {
    return apiClient.get("/users/profile");
  },
};

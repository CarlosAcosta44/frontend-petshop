import api from "@/lib/api";
import { LoginCredentials, AuthTokens, User } from "@/types";

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthTokens> => {
    const { data } = await api.post<AuthTokens>("/auth/login/", credentials);
    return data;
  },

  me: async (): Promise<User> => {
    const { data } = await api.get<User>("/auth/me/");
    return data;
  },

  refresh: async (refresh: string): Promise<{ access: string }> => {
    const { data } = await api.post<{ access: string }>("/auth/refresh/", { refresh });
    return data;
  },

  logout: async (): Promise<void> => {
    await api.post("/auth/logout/");
  },
};

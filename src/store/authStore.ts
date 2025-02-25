// src/store/authStore.ts
import { create } from "zustand";

interface AuthState {
  user: any | null;
  accessToken: string | null;
  isLoggedIn: boolean;
  login: (user: any, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isLoggedIn: false,
  login: (user, token) => set({ user, accessToken: token, isLoggedIn: true }),
  logout: () => set({ user: null, accessToken: null, isLoggedIn: false }),
}));

import { create } from "zustand";
import * as authService from "../services/auth.service";
import type { LoginInput } from "../types/auth.types";

interface AuthStore {
  authenticated: boolean | null;
  login: (input: LoginInput) => Promise<void>;
  logout: () => Promise<void>;
  checkSession: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  authenticated: null,

  login: async (input) => {
    await authService.login(input);
    set({ authenticated: true });
  },

  logout: async () => {
    await authService.logout();
    set({ authenticated: false });
  },

  checkSession: async () => {
    const authenticated = await authService.checkSession();
    set({ authenticated });
  },
}));

"use client";

import { create } from "zustand";

type UiState = {
  darkMode: boolean;
  authenticated: boolean;
  activeView: string;
  setActiveView: (view: string) => void;
  toggleDarkMode: () => void;
  login: () => void;
  logout: () => void;
};

export const useUiStore = create<UiState>((set) => ({
  darkMode: false,
  authenticated: false,
  activeView: "Dashboard",
  setActiveView: (activeView) => set({ activeView }),
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
  login: () => set({ authenticated: true }),
  logout: () => set({ authenticated: false, activeView: "Dashboard" }),
}));

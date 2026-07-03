import { create } from "zustand";
import { mmkvStorage } from "@/src/core/storage";

export type ThemeMode = "light" | "dark" | "system";

const KEY = "theme.mode";
const MODES: ThemeMode[] = ["light", "dark", "system"];

function readStoredMode(): ThemeMode {
  const stored = mmkvStorage.getString(KEY);
  return stored && (MODES as string[]).includes(stored)
    ? (stored as ThemeMode)
    : "system";
}

interface ThemeState {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  mode: readStoredMode(),
  setMode: (mode) => {
    mmkvStorage.set(KEY, mode);
    set({ mode });
  },
}));

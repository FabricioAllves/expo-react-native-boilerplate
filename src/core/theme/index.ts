import {
  createBox,
  createText,
  useTheme as useRestyleTheme,
} from "@shopify/restyle";
import type { Theme } from "./base-theme";

export const Box = createBox<Theme>();
export const Text = createText<Theme>();
export const useTheme = () => useRestyleTheme<Theme>();

export type { Theme } from "./base-theme";
export { ThemeProvider } from "./ThemeProvider";
export { type ThemeMode, useThemeStore } from "./theme.store";

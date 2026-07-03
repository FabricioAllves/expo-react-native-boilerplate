import theme, { type Theme } from "./base-theme";
import { palette } from "./primitives";

export const darkTheme: Theme = {
  ...theme,
  colors: {
    ...theme.colors,
    mainBackground: palette.black as typeof theme.colors.mainBackground,
    cardBackground: palette.gray900 as typeof theme.colors.cardBackground,
    text: palette.gray50 as typeof theme.colors.text,
    textMuted: palette.gray400 as typeof theme.colors.textMuted,
    border: palette.gray800 as typeof theme.colors.border,
  },
};

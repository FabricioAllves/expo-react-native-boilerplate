import { createTheme } from "@shopify/restyle";
import { palette } from "./primitives";

const theme = createTheme({
  colors: {
    mainBackground: palette.gray50,
    cardBackground: palette.white,
    primary: palette.blue500,
    primaryContrast: palette.white,
    text: palette.gray900,
    textMuted: palette.gray500,
    border: palette.gray200,
    danger: palette.red500,
    success: palette.green500,
    warning: palette.yellow500,
  },
  spacing: { none: 0, xs: 4, s: 8, m: 16, l: 24, xl: 40 },
  borderRadii: { none: 0, s: 4, m: 8, l: 16, xl: 24, full: 9999 },
  breakpoints: {},
  textVariants: {
    defaults: { fontSize: 16, color: "text" },
    header: { fontSize: 28, fontWeight: "700", color: "text" },
    subheader: { fontSize: 20, fontWeight: "600", color: "text" },
    body: { fontSize: 16, color: "text" },
    caption: { fontSize: 13, color: "textMuted" },
    button: { fontSize: 16, fontWeight: "600", color: "primaryContrast" },
  },
});

export type Theme = typeof theme;
export default theme;

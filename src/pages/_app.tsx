import { AppProps } from "next/app";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { lightTheme, darkTheme } from "@/ctlayouts/CtThemePalette";
import "@/styles/globals.css";
import CtThemeLayout from "@/ctlayouts/CtThemeLayout";
import { useState } from "react";

export default function MyApp({ Component, pageProps }: AppProps) {
  const [theme, setTheme] = useState(darkTheme);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CtThemeLayout>
        <Component {...pageProps} theme={theme} setTheme={setTheme} />
      </CtThemeLayout>
    </ThemeProvider>
  );
}

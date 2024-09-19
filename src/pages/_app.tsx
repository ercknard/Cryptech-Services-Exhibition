import { AppProps } from "next/app";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { lightTheme, darkTheme } from "@/ctlayouts/CtThemePalette";
import "@/styles/globals.css";
import { useState } from "react";

export default function MyApp({ Component, pageProps }: AppProps) {
  const [theme, setTheme] = useState(darkTheme);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Component {...pageProps} theme={theme} setTheme={setTheme} />
    </ThemeProvider>
  );
}

import { AppProps } from "next/app";
import { ThemeProvider, CssBaseline, IconButton } from "@mui/material";
import { lightTheme, darkTheme } from "@/ctlayouts/CtThemePalette"; // Adjust the import path as needed
import { useState, useEffect } from "react";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import "@/styles/globals.css";

export default function MyApp({ Component, pageProps }: AppProps) {
  const [theme, setTheme] = useState(lightTheme);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const darkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setIsDarkMode(darkMode);
    setTheme(darkMode ? darkTheme : lightTheme);
  }, []);

  const handleThemeToggle = () => {
    const newTheme = isDarkMode ? lightTheme : darkTheme;
    setTheme(newTheme);
    setIsDarkMode(!isDarkMode);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <IconButton
        onClick={handleThemeToggle}
        sx={{ position: "fixed", top: 16, right: 16, zIndex: 1300 }} // Adjust the position as needed
        color="inherit"
      >
        {isDarkMode ? <Brightness7Icon /> : <Brightness4Icon />}
      </IconButton>
      <Component {...pageProps} />
    </ThemeProvider>
  );
}

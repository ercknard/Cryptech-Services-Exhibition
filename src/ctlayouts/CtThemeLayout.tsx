"use client";
import React, { ReactNode, useState, useEffect } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { darkTheme, lightTheme } from "@/ctlayouts/CtThemePalette";
import Navbar from "@/sections/Navbar";

interface LayoutProps {
  children: ReactNode;
}

const CtThemeLayout: React.FC<LayoutProps> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isThemeLoaded, setIsThemeLoaded] = useState<boolean>(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    setIsDarkMode(savedTheme === "dark");
    setIsThemeLoaded(true);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  if (!isThemeLoaded) {
    return null;
  }

  return (
    <ThemeProvider theme={isDarkMode ? darkTheme : lightTheme}>
      <CssBaseline />
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      {children}
    </ThemeProvider>
  );
};

export default CtThemeLayout;

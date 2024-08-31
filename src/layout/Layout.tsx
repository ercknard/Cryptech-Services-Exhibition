"use client";
import React, { ReactNode, useState, useEffect } from "react";
import { ThemeProvider, CssBaseline, IconButton } from "@mui/material";
import { darkTheme, lightTheme } from "@/layout/ThemePalette";
import Tooltip from "@mui/material/Tooltip";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import GradientBox from "./GradientBox";

interface LayoutProps {
  children: ReactNode;
}

const ThemeLayout: React.FC<LayoutProps> = ({ children }) => {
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
      <GradientBox
        className={`absolute right-4 top-4 p-2 rounded-lg z-20 ${
          isDarkMode ? "border-2 border-[#00b6ff]" : "border-2 border-[#00aafa]"
        }`}
      >
        {/* {isDarkMode ? "Dark " : "Light"} mode */}
        <Tooltip
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          arrow
        >
          <IconButton onClick={toggleTheme} color="primary">
            {isDarkMode ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
          </IconButton>
        </Tooltip>
      </GradientBox>
      {children}
    </ThemeProvider>
  );
};

export default ThemeLayout;

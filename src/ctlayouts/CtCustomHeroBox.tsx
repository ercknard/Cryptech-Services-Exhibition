"use client";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { BoxProps } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import HeroSwipper from "@/components/HeroSwipper";
import HeroSwipperLight from "@/components/HeroSwipperLight";

const CtCustomHeroBox = styled(Box)<BoxProps>(({ theme }) => ({
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(to bottom, #033269, transparent)" // Dark mode gradient
      : "linear-gradient(to bottom, #d9ecff, transparent)", // Light mode gradient
}));

const MyComponent = () => {
  const theme = useTheme(); // Access the theme

  return (
    <CtCustomHeroBox className="hidden lg:block">
      {theme.palette.mode === "dark" ? (
        <HeroSwipper /> // Render DarkModeComponent in dark mode
      ) : (
        <HeroSwipperLight /> // Render LightModeComponent in light mode
      )}
    </CtCustomHeroBox>
  );
};

export default MyComponent;

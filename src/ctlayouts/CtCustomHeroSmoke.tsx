"use client";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { BoxProps } from "@mui/material";

const CtCustomHeroSmoke = styled(Box)<BoxProps>(({ theme }) => ({
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(to bottom, #033269, transparent)" // Dark mode gradient
      : "linear-gradient(to bottom, #d9ecff, transparent)", // Light mode gradient
}));

export default CtCustomHeroSmoke;

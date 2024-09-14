"use client";
import { styled } from "@mui/material/styles";
import { Typography } from "@mui/material";

const CtCustomSectionTitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Squada One', sans-serif",
  fontWeight: 500,
  fontSize: 48,
  color: theme.palette.mode === "dark" ? "#cbe3ff" : "#01326a",
}));

export default CtCustomSectionTitle;

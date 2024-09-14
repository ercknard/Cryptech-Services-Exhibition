"use client";
import { styled } from "@mui/material/styles";
import { Typography } from "@mui/material";

const CtCustomLinks = styled(Typography)(({ theme }) => ({
  fontWeight: 500,
  fontSize: 16,
  letterSpacing: 0.5,
  color: theme.palette.mode === "dark" ? "#b2b3bd" : "#8B8D98",
}));

export default CtCustomLinks;

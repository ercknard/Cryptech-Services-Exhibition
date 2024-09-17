import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { BoxProps } from "@mui/material";

const CtCustomSplashBox = styled(Box)<BoxProps>(({ theme }) => ({
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(to top, #1f5aa350 10%, transparent)" // Dark mode background
      : "linear-gradient(to top, #b1d5ff50 10%, transparent)", // Light mode background

  "&:hover": {
    background:
      theme.palette.mode === "dark"
        ? "linear-gradient(to top, #0d3269 50%, transparent)"
        : "linear-gradient(to top, #d9ecff 50%, transparent)",
    transition: "background 1s ease !important",
  },
  // borderLeft: "5px",
  borderLeftStyle: "solid",
  borderLeftColor:
    theme.palette.mode === "dark"
      ? "#154a8c" // Dark mode gradient
      : "#b1d5ff", // Light mode,
  cursor: "pointer",
}));

export default CtCustomSplashBox;

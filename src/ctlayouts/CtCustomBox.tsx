import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { BoxProps } from "@mui/material";

const CtCustomBox = styled(Box)<BoxProps>(({ theme }) => ({
  background:
    theme.palette.mode === "dark"
      ? "#12192b" // Dark mode gradient
      : "#ffffff", // Light mode
  boxShadow:
    theme.palette.mode === "dark"
      ? "0px 4px 4px rgba(0, 0, 0, 0.5)" // Dark mode shadow
      : "0px 4px 4px rgba(0, 0, 0, 0.1)", // Light mode shadow
  // borderLeft: "4px",
  borderLeftStyle: "solid",
  borderLeftColor:
    theme.palette.mode === "dark"
      ? "#154a8c" // Dark mode gradient
      : "#b1d5ff", // Light mode,
}));

export default CtCustomBox;

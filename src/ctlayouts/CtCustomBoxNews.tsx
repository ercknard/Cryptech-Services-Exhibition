import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { BoxProps } from "@mui/material";

const CtCustomBoxNews = styled(Box)<BoxProps>(({ theme }) => ({
  background:
    theme.palette.mode === "dark"
      ? "#0f2a4e90" // Dark mode gradient
      : "#e8f3ff90", // Light mode
  boxShadow:
    theme.palette.mode === "dark"
      ? "0px 4px 4px rgba(0, 0, 0, 0.5)" // Dark mode shadow
      : "0px 4px 4px rgba(0, 0, 0, 0.1)", // Light mode shadow
  borderRadius: theme.shape.borderRadius,
  padding: theme.spacing(2),
}));

export default CtCustomBoxNews;

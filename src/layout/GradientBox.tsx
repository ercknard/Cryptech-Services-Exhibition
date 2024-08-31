import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { BoxProps } from "@mui/material";

const GradientBox = styled(Box)<BoxProps>(({ theme }) => ({
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(to right, #0f1214, #0d171e)" // Dark mode gradient
      : "linear-gradient(to right, #ffffff, #f0f0f0)", // Light mode
  boxShadow:
    theme.palette.mode === "dark"
      ? "0px 4px 4px rgba(0, 0, 0, 0.5)" // Dark mode shadow
      : "0px 4px 4px rgba(0, 0, 0, 0.1)", // Light mode shadow
  borderRadius: theme.shape.borderRadius,
}));

export default GradientBox;

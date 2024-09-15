import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { BoxProps } from "@mui/material";

const CtCustomSection = styled(Box)<BoxProps>(({ theme }) => ({
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(to right, #182d4a, #1e3e66)" // Dark mode gradient
      : "linear-gradient(to right, #e2eefd, #c6defd)", // Light mode
  boxShadow:
    theme.palette.mode === "dark"
      ? "0px 4px 4px rgba(0, 0, 0, 0.5)" // Dark mode shadow
      : "0px 4px 4px rgba(0, 0, 0, 0.1)", // Light mode shadow
}));

export default CtCustomSection;

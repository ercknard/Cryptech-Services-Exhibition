import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { BoxProps } from "@mui/material";

const CtCustomFooterBox = styled(Box)<BoxProps>(({ theme }) => ({
  background:
    theme.palette.mode === "dark"
      ? "#12192b" // Dark mode
      : "#fbfdff", // Light mode
}));

export default CtCustomFooterBox;

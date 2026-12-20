import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { BoxProps } from "@mui/material";

const CtCustomNavBox = styled(Box)<BoxProps>(({ theme }) => ({
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  zIndex: theme.zIndex.appBar + 1,
  borderBottom: `2px solid ${theme.palette.divider}`,

  transition: "background-color 0.3s ease",
  background:
    theme.palette.mode === "dark"
      ? "#12192b" // Dark mode
      : "#fbfdff", // Light mode
}));

export default CtCustomNavBox;

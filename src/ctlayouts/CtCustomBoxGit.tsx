import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { BoxProps } from "@mui/material";

const CtCustomBoxGit = styled(Box)<BoxProps>(({ theme }) => ({
  background:
    theme.palette.mode === "dark"
      ? "#0f2a4e75" // Dark mode gradient
      : "#e8f3ff75", // Light mode
  boxShadow:
    theme.palette.mode === "dark"
      ? "0px 4px 4px rgba(0, 0, 0, 0.5)" // Dark mode shadow
      : "0px 4px 4px rgba(0, 0, 0, 0.1)", // Light mode shadow
  borderRadius: theme.shape.borderRadius,
  borderLeft: "4px",
  borderLeftStyle: "solid",
  borderLeftColor:
    theme.palette.mode === "dark"
      ? "#154a8c" // Dark mode gradient
      : "#b1d5ff", // Light mode,
  padding: theme.spacing(2),

  transition: "background-color 0.3s ease", // Smooth transition for hover effect

  // Hover effect
  "&:hover": {
    background:
      theme.palette.mode === "dark"
        ? "#0d3269" // Dark mode hover background
        : "#d9ecff", // Light mode hover background
  },
}));

export default CtCustomBoxGit;

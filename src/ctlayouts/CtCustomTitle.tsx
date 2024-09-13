"use client";
import { styled } from "@mui/material/styles";
import { Typography } from "@mui/material";

const CtCustomTitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Squada One', sans-serif",
  fontSize: "5rem",
  fontWeight: 700,
  // background:
  //   theme.palette.mode === "dark"
  //     ? "linear-gradient(to right, #0181fb, #edeef0, #0181fb)"
  //     : "linear-gradient(to right, #00b8ff, #1c2540, #00b8ff)",
  // backgroundSize: "200% auto",
  // WebkitBackgroundClip: "text",
  // WebkitTextFillColor: "transparent",
  // textShadowColor: "3px 3px 10px rgba(0, 0, 255, 1)",
  // WebkitBoxReflect:
  //   "below -1rem linear-gradient(to bottom, rgba(0,0,0,0.0), rgba(0,0,0,0.01));",

  // Add animation
  // animation: "gradientAnimation 5s ease-in-out infinite",
  // "@keyframes gradientAnimation": {
  //   "0%": {
  //     backgroundPosition: "0% 50%",
  //   },
  //   "90%": {
  //     backgroundPosition: "100% 50%",
  //   },
  //   "100%": {
  //     backgroundPosition: "0% 50%",
  //   },
  // },
}));

export default CtCustomTitle;

import { createTheme } from "@mui/material/styles";

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
    },
    background: {
      default: "#ffffff",
      paper: "#f0f6fb",
    },
    text: {
      primary: "#1c2540",
      secondary: "#404960",
    },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#90caf9",
    },
    background: {
      default: "#0f1214",
      paper: "#0d171e",
    },
    text: {
      primary: "#edeef0",
      secondary: "#404960",
    },
  },
});

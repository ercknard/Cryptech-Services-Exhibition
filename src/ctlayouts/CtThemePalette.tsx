import { createTheme } from "@mui/material/styles";
import "@fontsource/squada-one";
import "@fontsource/squada-one/400.css";

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#01326a",
    },
    secondary: {
      main: "#d4e6fd",
    },
    background: {
      default: "#fbfdff",
      paper: "#e8f3ff",
    },
    text: {
      primary: "#01326a",
      secondary: "#404960",
    },
  },
  typography: {
    h6: {
      fontFamily: "'Squada One', sans-serif",
      fontSize: "4rem",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          "&::-webkit-scrollbar": {
            width: "5px",
          },
          "&::-webkit-scrollbar-track": {
            background: "#f0f6fb",
          },
          "&::-webkit-scrollbar-thumb": {
            background: "#01326a",
            borderRadius: "6px",
          },
          "&::-webkit-scrollbar-thumb:hover": {
            background: "#0b1a2e",
          },
        },
      },
    },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#cbe3ff",
    },
    secondary: {
      main: "#1b3658",
    },
    background: {
      default: "#12192b",
      paper: "#0e2a4e",
    },
    text: {
      primary: "#cbe3ff",
      secondary: "#404960",
    },
  },
  typography: {
    h6: {
      fontFamily: "'Squada One', sans-serif",
      fontSize: "4rem",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          "&::-webkit-scrollbar": {
            width: "5px",
          },
          "&::-webkit-scrollbar-track": {
            background: "#0b1426",
          },
          "&::-webkit-scrollbar-thumb": {
            background: "#cbe3ff",
            borderRadius: "6px",
          },
          "&::-webkit-scrollbar-thumb:hover": {
            background: "#aab8d8",
          },
        },
      },
    },
  },
});

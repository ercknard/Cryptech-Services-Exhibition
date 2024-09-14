import { createTheme } from "@mui/material/styles";
import "@fontsource/squada-one"; // Defaults to weight 400
import "@fontsource/squada-one/400.css"; // Specify weight

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
    },
    background: {
      default: "#fbfdff",
      paper: "#f0f6fb",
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
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#90caf9",
    },
    background: {
      default: "#12192b",
      paper: "#0b1426",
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
  //   components: {
  //     MuiCssBaseline: {
  //       styleOverrides: {
  //         body: {
  //           background: "linear-gradient(to bottom, #033269, #12192b)",
  //         },
  //       },
  //     },
  //   },
});

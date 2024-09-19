import { Box, Typography, Button, useTheme } from "@mui/material";
import { useRouter } from "next/router";
import CtCustomHeroSmoke from "@/ctlayouts/CtCustomHeroSmoke";

const Custom404 = () => {
  const router = useRouter();
  const theme = useTheme(); // Get the theme object

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        textAlign: "center",
        backgroundColor: theme.palette.background.default, // Already based on theme
        padding: 3,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <CtCustomHeroSmoke className="top-0 h-[50vh] w-full absolute z-10" />
      <Typography variant="h1" component="h1" sx={{ fontSize: "4rem", mb: 2 }}>
        404
      </Typography>
      <Typography variant="h6" component="p" sx={{ mb: 2 }}>
        Oops! The page you&apos;re looking for doesn&apos;t exist.
      </Typography>
      <Button
        variant="contained"
        color="primary"
        onClick={() => router.push("/")}
      >
        Go to Homepage
      </Button>
    </Box>
  );
};

export default Custom404;

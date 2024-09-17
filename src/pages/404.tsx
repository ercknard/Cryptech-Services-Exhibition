// pages/404.tsx
import { Box, Typography, Button } from "@mui/material";
import { useRouter } from "next/router";
import CtCustomHeroSmoke from "@/ctlayouts/CtCustomHeroSmoke";

const Custom404 = () => {
  const router = useRouter();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        textAlign: "center",
        backgroundColor: "#f5f5f5",
        padding: 3,
      }}
    >
      <CtCustomHeroSmoke className="h-[50vh] w-full absolute" />
      <Typography variant="h1" component="h1" sx={{ fontSize: "4rem", mb: 2 }}>
        404
      </Typography>
      <Typography variant="h6" component="p" sx={{ mb: 4 }}>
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

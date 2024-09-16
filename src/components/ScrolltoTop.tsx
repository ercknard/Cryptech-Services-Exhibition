import React, { useState, useEffect } from "react";
import { Button, Fab } from "@mui/material";
import { ArrowUpward } from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";

const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(false);
  const theme = useTheme();

  const toggleVisible = () => {
    if (window.scrollY > 300) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisible);
    return () => window.removeEventListener("scroll", toggleVisible);
  }, []);

  return (
    <Fab
      color="primary"
      aria-label="scroll back to top"
      style={{
        position: "fixed",
        bottom: theme.spacing(2),
        right: theme.spacing(2),
        display: visible ? "inline" : "none",
      }}
      onClick={scrollToTop}
    >
      <ArrowUpward />
    </Fab>
  );
};

export default ScrollToTopButton;

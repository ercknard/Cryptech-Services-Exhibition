"use client";

import { useTheme, alpha } from "@mui/material/styles";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import {
  ArrowForwardRounded,
  NorthEastRounded,
  KeyboardArrowDownRounded,
  TerminalRounded,
  LayersRounded,
  AccountTreeRounded,
} from "@mui/icons-material";
import Marquee from "react-fast-marquee";

import CtCustomHeroSmoke from "@/ctlayouts/CtCustomHeroSmoke";
import CtCustomTitle from "@/ctlayouts/CtCustomTitle";

export default function Hero() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const profileImage = isDark
    ? "/images/joshua-dark.jpg"
    : "/images/joshua-light.jpg";

  const technologies = [
    "PROJECT MANAGEMENT",
    "SOFTWARE DEVELOPMENT",
    "NEXT.JS",
    "REACT",
    "TYPESCRIPT",
    "SUPABASE",
    "UI / UX",
    "DIGITAL TRANSFORMATION",
  ];

  const highlights = [
    {
      icon: <AccountTreeRounded />,
      title: "Strategic Planning",
      description: "From vision to execution",
    },
    {
      icon: <LayersRounded />,
      title: "Project Delivery",
      description: "Building meaningful solutions",
    },
    {
      icon: <TerminalRounded />,
      title: "Technology",
      description: "Connecting ideas and innovation",
    },
  ];

  const accentGradient = `linear-gradient(110deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`;

  return (
    <Box
      component="section"
      id="home"
      sx={{
        position: "relative",
        minHeight: { xs: "auto", lg: "100vh" },
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
        pt: { xs: 14, md: 16, lg: 12 },
        pb: { xs: 8, md: 10 },
        isolation: "isolate",
      }}
    >
      {/* BACKGROUND GRID */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: -3,
          opacity: isDark ? 0.25 : 0.25,
          backgroundImage: `
            linear-gradient(${alpha(theme.palette.text.primary, 0.12)} 1px, transparent 1px),
            linear-gradient(90deg, ${alpha(theme.palette.text.primary, 0.12)} 1px, transparent 1px)
          `,
          backgroundSize: "55px 55px",
          maskImage: "linear-gradient(to bottom, black 0%, transparent 90%)",
          pointerEvents: "none",
        }}
      />

      {/* SMOKE BACKGROUND */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: -2,
          opacity: isDark ? 0.55 : 0.2,
          pointerEvents: "none",
        }}
      >
        <CtCustomHeroSmoke />
      </Box>

      {/* AMBIENT GLOW */}
      <Box
        sx={{
          position: "absolute",
          width: { xs: 300, md: 650 },
          height: { xs: 300, md: 650 },
          top: { xs: "5%", md: "-15%" },
          right: { xs: "-35%", md: "-12%" },
          borderRadius: "50%",
          background: alpha(theme.palette.primary.main, isDark ? 0.2 : 0.12),
          filter: "blur(140px)",
          zIndex: -2,
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 400,
          height: 400,
          bottom: "-15%",
          left: "-12%",
          borderRadius: "50%",
          background: alpha(theme.palette.secondary.main, 0.1),
          filter: "blur(130px)",
          zIndex: -2,
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 1,
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1.1fr 0.9fr",
            },
            alignItems: "center",
            gap: { xs: 7, md: 3, lg: 7 },
          }}
        >
          {/* LEFT CONTENT */}
          <Stack
            spacing={{ xs: 3, md: 3.5 }}
            sx={{
              order: { xs: 2, md: 1 },
              maxWidth: 750,
            }}
          >
            {/* TOP LABEL */}
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              data-aos="fade-up"
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  px: 1.8,
                  py: 0.8,
                  borderRadius: 50,
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                  backgroundColor: alpha(theme.palette.primary.main, 0.08),
                }}
              >
                <Box
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    backgroundColor: theme.palette.success.main,
                    boxShadow: `0 0 12px ${theme.palette.success.main}`,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: "0.68rem",
                    fontWeight: 800,
                    letterSpacing: 1.5,
                    color: theme.palette.primary.main,
                  }}
                >
                  TECHNOLOGY & LEADERSHIP
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontSize: "0.7rem",
                  color: theme.palette.text.secondary,
                  letterSpacing: 1,
                  display: { xs: "none", sm: "block" },
                }}
              >
                PORTFOLIO / 2026
              </Typography>
            </Stack>

            {/* NAME */}
            <Box
              data-aos="fade-up"
              data-aos-delay="100"
              data-aos-duration="700"
            >
              <Typography
                component="h1"
                sx={{
                  fontSize: {
                    xs: "3.2rem",
                    sm: "4.4rem",
                    md: "4.5rem",
                    lg: "6rem",
                    xl: "7rem",
                  },
                  fontWeight: 900,
                  lineHeight: 0.88,
                  letterSpacing: {
                    xs: "-3px",
                    md: "-5px",
                  },
                  textTransform: "uppercase",
                }}
              >
                JOSHUA P.
              </Typography>

              <Typography
                component="span"
                sx={{
                  display: "block",
                  fontSize: {
                    xs: "3.2rem",
                    sm: "4.4rem",
                    md: "4.5rem",
                    lg: "6rem",
                    xl: "7rem",
                  },
                  fontWeight: 900,
                  lineHeight: 1.05,
                  letterSpacing: {
                    xs: "-3px",
                    md: "-5px",
                  },
                  textTransform: "uppercase",
                }}
              >
                MANESE
                <span style={{ WebkitTextFillColor: "currentColor" }}>.</span>
              </Typography>
            </Box>

            {/* ROLE */}
            <Box
              data-aos="fade-up"
              data-aos-delay="200"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                width: "fit-content",
                py: 1,
              }}
            >
              <Box
                sx={{
                  width: 4,
                  height: 32,
                  borderRadius: 5,
                  background: accentGradient,
                  boxShadow: `0 0 15px ${alpha(theme.palette.primary.main, 0.5)}`,
                }}
              />

              <Box>
                <Typography
                  sx={{
                    fontSize: { xs: "0.75rem", md: "0.9rem" },
                    fontWeight: 900,
                    letterSpacing: { xs: 2, md: 3 },
                    textTransform: "uppercase",
                    background: accentGradient,
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Technology Project Manager
                </Typography>

                <Typography
                  sx={{
                    mt: 0.4,
                    fontSize: "0.62rem",
                    fontWeight: 600,
                    letterSpacing: 2,
                    color: theme.palette.text.secondary,
                    textTransform: "uppercase",
                  }}
                >
                  Strategy · Execution · Innovation
                </Typography>
              </Box>
            </Box>

            {/* DESCRIPTION */}
            <Typography
              sx={{
                maxWidth: 590,
                fontSize: { xs: "0.95rem", md: "1.08rem" },
                lineHeight: 1.9,
                color: theme.palette.text.secondary,
              }}
            >
              Bridging technology, people, and business goals to deliver
              meaningful digital solutions. Turning complex ideas into
              structured strategies, purposeful execution, and impactful
              technology.
            </Typography>

            {/* BUTTONS */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{
                pt: 1,
                alignItems: { xs: "stretch", sm: "center" },
              }}
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <Button
                component="a"
                href="#projects"
                variant="contained"
                endIcon={<ArrowForwardRounded />}
                sx={{
                  px: 3.5,
                  py: 1.6,
                  borderRadius: 1.5,
                  fontWeight: 800,
                  textTransform: "none",
                  backgroundColor: theme.palette.primary.main,
                  color: theme.palette.primary.contrastText,
                  boxShadow: `0 8px 25px ${alpha(theme.palette.primary.main, 0.2)}`,
                  "&:hover": {
                    backgroundColor: theme.palette.primary.dark,
                    transform: "translateY(-4px)",
                    boxShadow: `0 12px 35px ${alpha(theme.palette.primary.main, 0.3)}`,
                  },
                  transition: "all 0.25s ease",
                }}
              >
                Explore My Work
              </Button>

              <Button
                component="a"
                href="#contact"
                variant="outlined"
                endIcon={<NorthEastRounded />}
                sx={{
                  px: 3.5,
                  py: 1.6,
                  borderRadius: 1.5,
                  fontWeight: 800,
                  textTransform: "none",
                  color: theme.palette.text.primary,
                  borderColor: alpha(theme.palette.text.primary, 0.25),
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    backgroundColor: alpha(theme.palette.primary.main, 0.07),
                    transform: "translateY(-4px)",
                  },
                  transition: "all 0.25s ease",
                }}
              >
                Let&apos;s Connect
              </Button>
            </Stack>

            {/* HIGHLIGHTS */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(3, 1fr)",
                },
                gap: 2,
                pt: { xs: 2, md: 4 },
              }}
              data-aos="fade-up"
              data-aos-delay="500"
            >
              {highlights.map((item) => (
                <Stack
                  key={item.title}
                  direction="row"
                  spacing={1.3}
                  alignItems="center"
                >
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 1.5,
                      color: theme.palette.primary.main,
                      backgroundColor: alpha(theme.palette.primary.main, 0.1),
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                      "& svg": { fontSize: 19 },
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Box>
                    <Typography
                      sx={{
                        fontSize: "0.76rem",
                        fontWeight: 800,
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: "0.65rem",
                        color: theme.palette.text.secondary,
                      }}
                    >
                      {item.description}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Box>
          </Stack>

          {/* RIGHT PROFILE COMPOSITION */}
          <Box
            data-aos="fade-left"
            data-aos-duration="900"
            sx={{
              position: "relative",
              minHeight: { xs: 360, sm: 470, md: 560, lg: 650 },
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              order: { xs: 1, md: 2 },
            }}
          >
            {/* LARGE DECORATIVE RING */}
            <Box
              sx={{
                position: "absolute",
                width: { xs: 280, sm: 390, md: 470, lg: 550 },
                aspectRatio: "1",
                borderRadius: "50%",
                border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
                boxShadow: `0 0 100px ${alpha(theme.palette.primary.main, 0.08)}`,
              }}
            />

            {/* SECOND RING */}
            <Box
              sx={{
                position: "absolute",
                width: { xs: 240, sm: 340, md: 410, lg: 480 },
                aspectRatio: "1",
                borderRadius: "50%",
                border: `1px dashed ${alpha(theme.palette.text.primary, 0.18)}`,
              }}
            />

            {/* IMAGE GLOW */}
            <Box
              sx={{
                position: "absolute",
                width: "65%",
                height: "65%",
                borderRadius: "50%",
                background: alpha(theme.palette.primary.main, 0.2),
                filter: "blur(90px)",
              }}
            />

            {/* PORTRAIT FRAME */}
            <Box
              sx={{
                position: "relative",
                width: { xs: 240, sm: 320, md: 380, lg: 440 },
                height: { xs: 310, sm: 410, md: 490, lg: 560 },
                borderRadius: {
                  xs: "130px 130px 20px 20px",
                  md: "220px 220px 24px 24px",
                },
                overflow: "hidden",
                border: `1px solid ${alpha(theme.palette.primary.main, 0.35)}`,
                background: isDark
                  ? `linear-gradient(160deg, ${alpha(theme.palette.primary.main, 0.2)}, ${theme.palette.background.paper})`
                  : `linear-gradient(160deg, ${alpha(theme.palette.primary.light, 0.25)}, ${theme.palette.background.paper})`,
                boxShadow: `0 30px 100px ${alpha(theme.palette.common.black, isDark ? 0.4 : 0.15)}`,
              }}
            >
              <Box
                component="img"
                src={profileImage}
                alt="Joshua P. Manese"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center top",
                  display: "block",
                  transition: "opacity 0.3s ease",
                }}
              />

              {/* IMAGE OVERLAY */}
              <Box
                sx={{
                  position: "absolute",
                  inset: "55% 0 0",
                  background: `linear-gradient(transparent, ${alpha(theme.palette.background.default, 0.45)})`,
                  pointerEvents: "none",
                }}
              />
            </Box>

            {/* FLOATING STATUS CARD */}
            <Box
              sx={{
                position: "absolute",
                left: { xs: 0, md: -5 },
                bottom: { xs: 15, md: 55 },
                p: 2,
                minWidth: 180,
                borderRadius: 2,
                backgroundColor: alpha(theme.palette.background.paper, 0.85),
                backdropFilter: "blur(18px)",
                border: `2px solid ${alpha(theme.palette.divider, 0.8)}`,
                boxShadow: theme.shadows[8],
              }}
            >
              <Stack direction="row" spacing={1.2} alignItems="center">
                <Box
                  sx={{
                    width: 35,
                    height: 35,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 1.5,
                    color: theme.palette.primary.main,
                    backgroundColor: alpha(theme.palette.primary.main, 0.12),
                  }}
                >
                  <TerminalRounded />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontSize: "0.62rem",
                      color: theme.palette.text.secondary,
                      fontWeight: 700,
                      letterSpacing: 1,
                    }}
                  >
                    CURRENT FOCUS
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "0.82rem",
                      fontWeight: 900,
                    }}
                  >
                    Building What&apos;s Next.
                  </Typography>
                </Box>
              </Stack>
            </Box>

            {/* FLOATING DECORATIVE LABEL */}
            <Box
              sx={{
                position: "absolute",
                top: { xs: 15, md: 65 },
                right: { xs: 0, md: 5 },
                px: 2,
                py: 1,
                borderRadius: 1.5,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`,
                backgroundColor: alpha(theme.palette.background.paper, 0.8),
                backdropFilter: "blur(12px)",
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.65rem",
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  color: theme.palette.primary.main,
                }}
              >
                DIGITAL INNOVATION
              </Typography>
            </Box>

            {/* DECORATIVE CROSS */}
            <Typography
              sx={{
                position: "absolute",
                top: "18%",
                left: "8%",
                fontSize: "2rem",
                fontWeight: 300,
                color: theme.palette.primary.main,
                opacity: 0.6,
              }}
            >
              +
            </Typography>

            <Typography
              sx={{
                position: "absolute",
                bottom: "18%",
                right: "8%",
                fontSize: "2rem",
                fontWeight: 300,
                color: theme.palette.primary.main,
                opacity: 0.6,
              }}
            >
              +
            </Typography>
          </Box>
        </Box>
      </Container>

      {/* TECHNOLOGY MARQUEE */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          bgcolor: theme.palette.primary.main,
          color: theme.palette.getContrastText(theme.palette.primary.main),
          py: { xs: 1.4, md: 1.8 },
          transform: "skewY(-1.5deg)",
          transformOrigin: "left center",
          zIndex: 2,
          mt: { xs: 8, md: 30 },
          overflow: "hidden",
        }}
      >
        <Marquee speed={55} direction="left" gradient={false} pauseOnHover>
          {technologies.map((technology) => (
            <Box
              key={technology}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: 2.5, md: 3.5 },
                mx: { xs: 2.5, md: 3.5 },
                fontFamily: "'Squada One', sans-serif",
                fontSize: { xs: "1.3rem", md: "1.8rem" },
                fontWeight: 400,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                whiteSpace: "nowrap",
              }}
            >
              {technology}

              <Box
                component="span"
                sx={{
                  fontSize: { xs: "1.1rem", md: "1.5rem" },
                  opacity: 0.75,
                }}
              >
                ✳
              </Box>
            </Box>
          ))}
        </Marquee>
      </Box>

      {/* SCROLL INDICATOR */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          justifyContent: "center",
          mt: 3,
          position: "relative",
          zIndex: 1,
        }}
      >
        <Button
          component="a"
          href="#about"
          color="inherit"
          endIcon={<KeyboardArrowDownRounded />}
          sx={{
            color: theme.palette.text.secondary,
            fontSize: "0.75rem",
            letterSpacing: 1.5,
            textTransform: "uppercase",
            "&:hover": {
              color: theme.palette.primary.main,
            },
          }}
        >
          Scroll to explore
        </Button>
      </Box>
    </Box>
  );
}

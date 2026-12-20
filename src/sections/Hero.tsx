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
import { keyframes } from "@mui/system";

export default function Hero() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const accent = theme.palette.primary.main;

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

  const floatDown = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(8px);
  }
`;

  const arrowBounce = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(5px);
  }
`;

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

        // Futuristic neon border
        borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.45)}`,
        boxShadow: `
    0 1px 0 ${alpha(theme.palette.secondary.main, 0.25)},
    0 12px 40px ${alpha(theme.palette.primary.main, 0.12)}
  `,

        "&::after": {
          content: '""',
          position: "absolute",
          bottom: 0,
          left: "8%",
          width: "84%",
          height: "1px",
          background: `linear-gradient(
      90deg,
      transparent,
      ${theme.palette.primary.main},
      ${theme.palette.secondary.main},
      ${theme.palette.primary.main},
      transparent
    )`,
          boxShadow: `0 0 12px ${alpha(theme.palette.primary.main, 0.8)}`,
          zIndex: 5,
          pointerEvents: "none",
        },
      }}
    >
      {/* FUTURISTIC HUD / SVG BACKGROUND */}
      <Box
        component="svg"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "auto",
          paddingTop: "64px",
          zIndex: -3,
          opacity: isDark ? 0.8 : 0.4,
          pointerEvents: "none",
          overflow: "hidden",

          "& .hero-orbit": {
            transformOrigin: "800px 500px",
            animation: "heroOrbit 45s linear infinite",
          },

          "& .hero-orbit-reverse": {
            transformOrigin: "800px 500px",
            animation: "heroOrbitReverse 60s linear infinite",
          },

          "& .hero-pulse": {
            animation: "heroPulse 3s ease-in-out infinite",
          },

          "& .hero-scan": {
            animation: "heroScan 9s ease-in-out infinite",
          },

          "@keyframes heroOrbit": {
            "0%": { transform: "rotate(0deg)" },
            "100%": { transform: "rotate(360deg)" },
          },

          "@keyframes heroOrbitReverse": {
            "0%": { transform: "rotate(360deg)" },
            "100%": { transform: "rotate(0deg)" },
          },

          "@keyframes heroPulse": {
            "0%, 100%": { opacity: 0.25 },
            "50%": { opacity: 0.9 },
          },

          "@keyframes heroScan": {
            "0%, 100%": {
              transform: "translateY(-120px)",
              opacity: 0,
            },
            "20%, 80%": { opacity: 0.45 },
            "50%": {
              transform: "translateY(1000px)",
              opacity: 0,
            },
          },

          "@media (prefers-reduced-motion: reduce)": {
            "& .hero-orbit, & .hero-orbit-reverse, & .hero-pulse, & .hero-scan":
              {
                animation: "none",
              },
          },
        }}
      >
        <defs>
          {/* TECH GRID */}
          <pattern
            id="heroTechGrid"
            width="50"
            height="50"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 50 0 L 0 0 0 50"
              fill="none"
              stroke={theme.palette.primary.main}
              strokeWidth="0.7"
              opacity="0.2"
            />
            <circle
              cx="0"
              cy="0"
              r="1.5"
              fill={theme.palette.primary.main}
              opacity="0.6"
            />
          </pattern>

          {/* RADIAL GLOW */}
          <radialGradient id="heroRadialGlow">
            <stop
              offset="0%"
              stopColor={theme.palette.primary.main}
              stopOpacity={isDark ? "0.2" : "0.13"}
            />
            <stop
              offset="55%"
              stopColor={theme.palette.secondary.main}
              stopOpacity="0.05"
            />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>

          {/* FADED LINE */}
          <linearGradient id="heroLineGradient">
            <stop
              offset="0%"
              stopColor={theme.palette.primary.main}
              stopOpacity="0"
            />
            <stop
              offset="50%"
              stopColor={theme.palette.primary.main}
              stopOpacity="0.8"
            />
            <stop
              offset="100%"
              stopColor={theme.palette.primary.main}
              stopOpacity="0"
            />
          </linearGradient>

          {/* SCANNING LIGHT */}
          <linearGradient id="heroScanGradient" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={theme.palette.primary.main}
              stopOpacity="0"
            />
            <stop
              offset="50%"
              stopColor={theme.palette.primary.main}
              stopOpacity="0.8"
            />
            <stop
              offset="100%"
              stopColor={theme.palette.primary.main}
              stopOpacity="0"
            />
          </linearGradient>

          {/* TOP TO BOTTOM FADE */}
          <linearGradient id="heroVerticalFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="35%" stopColor="white" stopOpacity="0.85" />
            <stop offset="65%" stopColor="white" stopOpacity="0.4" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>

          {/* FADE MASK */}
          <mask id="heroFadeMask">
            <rect
              x="0"
              y="0"
              width="1600"
              height="1000"
              fill="url(#heroVerticalFade)"
            />
          </mask>
        </defs>

        {/* ALL BACKGROUND ELEMENTS FADE TO TRANSPARENT */}
        <g mask="url(#heroFadeMask)">
          {/* GRID OVERLAY */}
          <rect width="1600" height="1000" fill="url(#heroTechGrid)" />

          {/* AMBIENT ENERGY */}
          <ellipse
            cx="1100"
            cy="400"
            rx="650"
            ry="450"
            fill="url(#heroRadialGlow)"
          />

          <ellipse
            cx="250"
            cy="750"
            rx="450"
            ry="350"
            fill="url(#heroRadialGlow)"
          />

          {/* ORBITAL SYSTEM */}
          <g
            className="hero-orbit"
            fill="none"
            stroke={theme.palette.primary.main}
          >
            <circle
              cx="800"
              cy="500"
              r="330"
              strokeWidth="0.8"
              opacity="0.15"
            />

            <circle
              cx="800"
              cy="500"
              r="350"
              strokeWidth="1"
              strokeDasharray="4 15"
              opacity="0.4"
            />

            <circle
              cx="800"
              cy="500"
              r="375"
              strokeWidth="1.2"
              strokeDasharray="80 30 5 30"
              opacity="0.3"
            />

            <circle cx="800" cy="125" r="4" fill={theme.palette.primary.main} />

            <circle
              cx="1175"
              cy="500"
              r="3"
              fill={theme.palette.primary.main}
            />

            <circle cx="425" cy="500" r="3" fill={theme.palette.primary.main} />
          </g>

          {/* SECONDARY ORBITAL SYSTEM */}
          <g
            className="hero-orbit-reverse"
            fill="none"
            stroke={theme.palette.secondary.main}
          >
            <circle
              cx="800"
              cy="500"
              r="410"
              strokeWidth="0.8"
              strokeDasharray="2 18"
              opacity="0.35"
            />

            <circle
              cx="800"
              cy="500"
              r="430"
              strokeWidth="0.8"
              strokeDasharray="100 40"
              opacity="0.2"
            />
          </g>

          {/* CIRCUIT PATHS */}
          <g
            fill="none"
            stroke="url(#heroLineGradient)"
            strokeWidth="1.2"
            opacity="0.65"
          >
            <path d="M0 180 H180 L230 230 H390 L450 170 H580" />
            <path d="M0 240 H120 L170 290 H300" />

            <path d="M1600 200 H1430 L1370 260 H1200 L1140 200 H1050" />
            <path d="M1600 300 H1480 L1430 350 H1310" />

            <path d="M0 780 H150 L210 720 H350 L400 770 H520" />
            <path d="M1600 750 H1450 L1390 690 H1240 L1180 750 H1080" />

            <path d="M700 0 V100 L750 150 V250" />
            <path d="M900 1000 V900 L850 850 V750" />
          </g>

          {/* CIRCUIT NODES */}
          <g fill={theme.palette.primary.main} className="hero-pulse">
            <circle cx="230" cy="230" r="3" />
            <circle cx="450" cy="170" r="3" />
            <circle cx="1370" cy="260" r="3" />
            <circle cx="1430" cy="350" r="3" />
            <circle cx="210" cy="720" r="3" />
            <circle cx="1390" cy="690" r="3" />
            <circle cx="750" cy="150" r="3" />
            <circle cx="850" cy="850" r="3" />
          </g>

          {/* CROSSHAIR TARGETS */}
          <g
            fill="none"
            stroke={theme.palette.primary.main}
            strokeWidth="1"
            opacity="0.45"
          >
            <circle cx="180" cy="420" r="24" />
            <circle cx="180" cy="420" r="12" />
            <path d="M180 385 V405 M180 435 V455 M145 420 H165 M195 420 H215" />

            <circle cx="1400" cy="560" r="28" />
            <circle cx="1400" cy="560" r="13" />
            <path d="M1400 520 V545 M1400 575 V600 M1360 560 H1385 M1415 560 H1440" />
          </g>

          {/* TECHNICAL DECORATIONS */}
          <g
            fill={theme.palette.primary.main}
            fontFamily="monospace"
            fontSize="10"
            letterSpacing="3"
            opacity="0.5"
          >
            <text x="80" y="390">
              SYS.01 / ACTIVE
            </text>

            <text x="1320" y="470">
              CORE / 2026
            </text>

            <text x="80" y="850">
              TECHNOLOGY_NODE
            </text>

            <text x="1320" y="830">
              CONNECTED_
            </text>
          </g>

          {/* CORNER MARKERS */}
          <g
            fill="none"
            stroke={theme.palette.primary.main}
            strokeWidth="2"
            opacity="0.55"
          >
            <path d="M35 35 H100 M35 35 V100" />
            <path d="M1565 35 H1500 M1565 35 V100" />
            <path d="M35 965 H100 M35 965 V900" />
            <path d="M1565 965 H1500 M1565 965 V900" />
          </g>
        </g>
      </Box>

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
              position: "relative",
              isolation: "isolate",
              py: { xs: 3, md: 4 },
              px: { xs: 2, md: 3 },

              "&::before": {
                content: '""',
                position: "absolute",
                zIndex: -1,
                inset: { xs: "-20px -15px", md: "-50px -50px" },
                pointerEvents: "none",
                background: `
        radial-gradient(
          ellipse at left center,
          ${alpha(theme.palette.background.default, isDark ? 0.94 : 0.92)} 0%,
          ${alpha(theme.palette.background.default, isDark ? 0.82 : 0.78)} 40%,
          ${alpha(theme.palette.background.default, isDark ? 0.45 : 0.4)} 68%,
          transparent 100%
        )
      `,
                filter: "blur(12px)",
              },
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
                  fontFamily: "'Squada One', sans-serif",
                  fontSize: {
                    xs: "3.2rem",
                    sm: "4.4rem",
                    md: "4.5rem",
                    lg: "5rem",
                    xl: "7rem",
                  },
                  fontWeight: 900,
                  lineHeight: 0.88,
                  textTransform: "uppercase",
                }}
              >
                JOSHUA PINEDA
              </Typography>

              <Typography
                component="span"
                sx={{
                  display: "block",
                  fontSize: {
                    fontFamily: "'Squada One', sans-serif",
                    xs: "3.2rem",
                    sm: "4.4rem",
                    md: "4.5rem",
                    lg: "5rem",
                    xl: "7rem",
                  },
                  fontWeight: 900,
                  lineHeight: 1.05,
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
          mt: { xs: 8, md: 12 },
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
          animation: `${floatDown} 2s ease-in-out infinite`,
        }}
      >
        <Button
          component="a"
          href="#about"
          color="inherit"
          endIcon={
            <KeyboardArrowDownRounded
              sx={{
                animation: `${arrowBounce} 1s ease-in-out infinite`,
              }}
            />
          }
          sx={{
            color: theme.palette.text.secondary,
            fontSize: "0.75rem",
            letterSpacing: 1.5,
            textTransform: "uppercase",
            transition: "color 0.3s ease",
            "&:hover": {
              color: theme.palette.primary.main,
              backgroundColor: "transparent",
            },
          }}
        >
          Scroll to explore
        </Button>
      </Box>
    </Box>
  );
}

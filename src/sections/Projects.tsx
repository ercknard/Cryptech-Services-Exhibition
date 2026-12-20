"use client";

import React from "react";
import { alpha, useTheme } from "@mui/material/styles";
import { Box, Container, Stack, Typography } from "@mui/material";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import Image from "next/image";

const projectData = [
  {
    number: "01",
    category: "MOBILE APPLICATION",
    href: "https://play.google.com/store/apps/details?id=com.metrimask_mobile",
    imageSrc: "/images/metrimask-splashart.png",
    title: "MetriMask Mobile",
    description: "A mobile wallet application for the Metrix ecosystem.",
    tag: "MOBILE / FINTECH",
  },
  {
    number: "02",
    category: "WEB APPLICATION",
    href: "https://metrix.place/",
    imageSrc: "/images/metrixplace-splashart.png",
    title: "metrix.place",
    description: "A community graffiti board built for creative expression.",
    tag: "WEB / COMMUNITY",
  },
  {
    number: "03",
    category: "DECENTRALIZED FINANCE",
    href: "https://metrixlgp.finance/",
    imageSrc: "/images/metrixlgp-splashart.png",
    title: "Metrix LGP",
    description: "A liquid governance protocol for the Metrix ecosystem.",
    tag: "WEB3 / DEFI",
  },
];

const Projects: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const accent = theme.palette.primary.main;

  return (
    <Box
      id="projects"
      component="section"
      sx={{
        position: "relative",
        py: { xs: 10, md: 16 },
        borderTop: `2px solid ${alpha(accent, 0.25)}`,
        overflow: "hidden",
        isolation: "isolate",
        background: isDark
          ? `linear-gradient(135deg, ${theme.palette.background.default} 0%, ${alpha(accent, 0.055)} 50%, ${theme.palette.background.default} 100%)`
          : `linear-gradient(135deg, ${theme.palette.background.default} 0%, ${alpha(accent, 0.035)} 50%, ${theme.palette.background.default} 100%)`,
      }}
    >
      {/* SVG BACKGROUND */}
      <Box
        component="svg"
        viewBox="0 0 1440 1000"
        preserveAspectRatio="xMidYMid slice"
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: -2,
          opacity: isDark ? 0.25 : 0.35,
          pointerEvents: "none",
        }}
      >
        <defs>
          <pattern
            id="project-grid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke={accent}
              strokeWidth="0.5"
              opacity="0.25"
            />
            <circle cx="0" cy="0" r="1.5" fill={accent} opacity="0.5" />
          </pattern>

          <radialGradient id="project-glow">
            <stop offset="0%" stopColor={accent} stopOpacity="0.2" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>

          <linearGradient id="project-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0" />
            <stop offset="50%" stopColor={accent} stopOpacity="0.8" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="1440" height="1000" fill="url(#project-grid)" />

        <circle cx="1150" cy="180" r="380" fill="url(#project-glow)" />
        <circle cx="150" cy="780" r="350" fill="url(#project-glow)" />

        {/* Circuit paths */}
        <g
          fill="none"
          stroke="url(#project-line)"
          strokeWidth="1.2"
          opacity="0.65"
        >
          <path d="M0 220 H180 L230 270 H400 L460 210 H650" />
          <path d="M1440 350 H1260 L1200 410 H1060 L1000 350 H900" />
          <path d="M0 750 H150 L220 680 H380" />
          <path d="M1440 800 H1320 L1260 740 H1100 L1040 800 H900" />
          <path d="M700 0 V120 L760 180 V280" />
          <path d="M820 1000 V880 L760 820 V720" />
        </g>

        {/* Circuit nodes */}
        <g fill={accent}>
          <circle cx="230" cy="270" r="3" />
          <circle cx="460" cy="210" r="3" />
          <circle cx="1200" cy="410" r="3" />
          <circle cx="1000" cy="350" r="3" />
          <circle cx="220" cy="680" r="3" />
          <circle cx="1260" cy="740" r="3" />
        </g>

        {/* Decorative rings */}
        <g fill="none" stroke={accent} strokeWidth="1" opacity="0.12">
          <circle cx="1250" cy="500" r="180" />
          <circle cx="1250" cy="500" r="205" />
          <circle cx="1250" cy="500" r="230" />
          <circle cx="180" cy="300" r="110" />
          <circle cx="180" cy="300" r="135" />
        </g>
      </Box>

      {/* Ambient glow */}
      <Box
        sx={{
          position: "absolute",
          top: "20%",
          right: "-15%",
          width: 450,
          height: 450,
          borderRadius: "50%",
          background: alpha(accent, 0.1),
          filter: "blur(120px)",
          zIndex: -1,
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg">
        {/* HEADER */}
        <Box
          sx={{
            mb: { xs: 6, md: 9 },
            position: "relative",
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            spacing={1.5}
            sx={{ mb: 3 }}
          >
            <Box
              sx={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                backgroundColor: accent,
                boxShadow: `0 0 15px ${accent}`,
              }}
            />

            <Typography
              sx={{
                fontSize: "0.7rem",
                fontWeight: 800,
                letterSpacing: "0.25em",
                color: accent,
              }}
            >
              SYSTEM / SELECTED WORKS
            </Typography>

            <Box
              sx={{
                width: { xs: 40, sm: 90 },
                height: "1px",
                background: `linear-gradient(90deg, ${accent}, transparent)`,
              }}
            />

            <Typography
              sx={{
                fontSize: "0.65rem",
                letterSpacing: "0.12em",
                color: "text.secondary",
              }}
            >
              2026
            </Typography>
          </Stack>

          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "flex-start", md: "flex-end" }}
            justifyContent="space-between"
            spacing={3}
          >
            <Box>
              <Typography
                component="h2"
                sx={{
                  fontFamily: "'Squada One', sans-serif",
                  fontSize: {
                    xs: "4rem",
                    sm: "5rem",
                    md: "6.5rem",
                  },
                  lineHeight: 0.85,
                  textTransform: "uppercase",
                  letterSpacing: "-0.025em",
                  color: "text.primary",
                }}
              >
                Digital
                <Box
                  component="span"
                  sx={{
                    color: accent,
                    ml: 2,
                    textShadow: `0 0 35px ${alpha(accent, 0.3)}`,
                  }}
                >
                  Universe.
                </Box>
              </Typography>

              <Typography
                sx={{
                  mt: 3,
                  fontSize: "0.7rem",
                  letterSpacing: "0.2em",
                  color: "text.secondary",
                  fontWeight: 700,
                }}
              >
                ENGINEERED IDEAS. DIGITAL EXPERIENCES.
              </Typography>
            </Box>

            <Typography
              sx={{
                maxWidth: 340,
                fontSize: "0.95rem",
                lineHeight: 1.9,
                color: "text.secondary",
              }}
            >
              A collection of digital products and platforms engineered around
              technology, creativity, and innovation.
            </Typography>
          </Stack>
        </Box>

        {/* PROJECT GRID */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(3, minmax(0, 1fr))",
            },
            gap: { xs: 3, md: 2.5 },
          }}
        >
          {projectData.map((project, index) => (
            <Box
              key={project.number}
              component="a"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              data-aos="fade-up"
              data-aos-delay={index * 120}
              aria-label={`Explore ${project.title}`}
              sx={{
                position: "relative",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                textDecoration: "none",
                color: "inherit",
                overflow: "hidden",
                background: isDark
                  ? alpha(theme.palette.background.paper, 0.55)
                  : alpha(theme.palette.background.paper, 0.85),
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                border: `1px solid ${alpha(accent, 0.2)}`,
                clipPath:
                  "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)",
                transition: "all 0.35s ease",

                "&:hover": {
                  transform: "translateY(-9px)",
                  borderColor: accent,
                  boxShadow: `0 15px 50px ${alpha(accent, 0.13)}`,
                },

                "&:hover .project-image": {
                  transform: "scale(1.07)",
                },

                "&:hover .project-scan": {
                  opacity: 1,
                  transform: "translateY(100%)",
                },

                "&:hover .project-title": {
                  color: accent,
                },

                "&:hover .project-arrow": {
                  transform: "translate(4px, -4px)",
                  color: accent,
                },

                "&:focus-visible": {
                  outline: `2px solid ${accent}`,
                  outlineOffset: 5,
                },
              }}
            >
              {/* CARD TOP BAR */}
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{
                  px: 2,
                  py: 1.5,
                  borderBottom: `1px solid ${alpha(accent, 0.15)}`,
                }}
              >
                <Stack direction="row" spacing={0.7}>
                  {[0, 1, 2].map((item) => (
                    <Box
                      key={item}
                      sx={{
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        backgroundColor: accent,
                        opacity: 0.35 + item * 0.25,
                      }}
                    />
                  ))}
                </Stack>

                <Typography
                  sx={{
                    fontSize: "0.58rem",
                    fontWeight: 800,
                    letterSpacing: "0.15em",
                    color: "text.secondary",
                  }}
                >
                  {project.tag}
                </Typography>
              </Stack>

              {/* IMAGE */}
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "4 / 3",
                  overflow: "hidden",
                  background: alpha(accent, 0.045),
                  borderBottom: `1px solid ${alpha(accent, 0.2)}`,
                }}
              >
                {/* Image */}
                <Image
                  src={project.imageSrc}
                  alt={`${project.title} project preview`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  className="project-image"
                  style={{
                    objectFit: "contain",
                    padding: "12px",
                    transition: "transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1)",
                  }}
                />

                {/* Image overlay */}
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    background: `linear-gradient(135deg, ${alpha(accent, 0.08)}, transparent 55%)`,
                  }}
                />

                {/* Scanline */}
                <Box
                  className="project-scan"
                  sx={{
                    position: "absolute",
                    top: "-100%",
                    left: 0,
                    width: "100%",
                    height: "100%",
                    opacity: 0,
                    pointerEvents: "none",
                    background: `linear-gradient(180deg, transparent, ${alpha(accent, 0.15)}, transparent)`,
                    transition: "transform 1s ease, opacity 0.3s ease",
                  }}
                />

                {/* Project index */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 14,
                    left: 14,
                    px: 1.5,
                    py: 0.8,
                    background: alpha("#000", 0.75),
                    border: `1px solid ${alpha(accent, 0.5)}`,
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "0.65rem",
                      fontWeight: 900,
                      letterSpacing: "0.12em",
                      color: "#fff",
                    }}
                  >
                    NO. {project.number}
                  </Typography>
                </Box>

                {/* Explore indicator */}
                <Box
                  sx={{
                    position: "absolute",
                    right: 14,
                    bottom: 14,
                    width: 42,
                    height: 42,
                    display: "grid",
                    placeItems: "center",
                    color: "#fff",
                    background: alpha(accent, 0.9),
                    boxShadow: `0 0 25px ${alpha(accent, 0.35)}`,
                  }}
                >
                  <ArrowOutwardRounded />
                </Box>

                {/* Corner decoration */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: 22,
                    height: 22,
                    borderTop: `2px solid ${accent}`,
                    borderRight: `2px solid ${accent}`,
                  }}
                />
              </Box>

              {/* CONTENT */}
              <Box
                sx={{
                  p: { xs: 2.5, md: 3 },
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                }}
              >
                <Typography
                  sx={{
                    mb: 1.5,
                    fontSize: "0.65rem",
                    fontWeight: 900,
                    letterSpacing: "0.16em",
                    color: accent,
                  }}
                >
                  {project.category}
                </Typography>

                <Typography
                  component="h3"
                  className="project-title"
                  sx={{
                    fontFamily: "'Squada One', sans-serif",
                    fontSize: { xs: "2.5rem", md: "2.7rem" },
                    lineHeight: 1,
                    textTransform: "uppercase",
                    overflowWrap: "anywhere",
                    color: "text.primary",
                    transition: "color 0.3s ease",
                  }}
                >
                  {project.title}
                </Typography>

                <Typography
                  sx={{
                    mt: 1.5,
                    mb: 3,
                    fontSize: "0.87rem",
                    lineHeight: 1.8,
                    color: "text.secondary",
                  }}
                >
                  {project.description}
                </Typography>

                <Box sx={{ mt: "auto" }}>
                  <Box
                    sx={{
                      height: "1px",
                      width: "100%",
                      background: `linear-gradient(90deg, ${alpha(accent, 0.7)}, ${alpha(accent, 0.03)})`,
                    }}
                  />

                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mt: 2 }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.65rem",
                        fontWeight: 900,
                        letterSpacing: "0.13em",
                        color: "text.secondary",
                      }}
                    >
                      ACCESS PROJECT
                    </Typography>

                    <ArrowOutwardRounded
                      className="project-arrow"
                      sx={{
                        fontSize: 19,
                        color: "text.secondary",
                        transition: "all 0.3s ease",
                      }}
                    />
                  </Stack>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        {/* FOOTER */}
        <Box
          sx={{
            mt: { xs: 7, md: 10 },
            pt: 3,
            borderTop: `1px solid ${alpha(accent, 0.25)}`,
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "flex-start", sm: "center" }}
            justifyContent="space-between"
            spacing={2}
          >
            <Box>
              <Typography
                sx={{
                  fontFamily: "'Squada One', sans-serif",
                  fontSize: { xs: "1.8rem", md: "2.3rem" },
                  textTransform: "uppercase",
                  color: "text.primary",
                }}
              >
                Ideas into reality.
              </Typography>

              <Typography
                sx={{
                  mt: 0.5,
                  fontSize: "0.65rem",
                  letterSpacing: "0.16em",
                  color: "text.secondary",
                }}
              >
                CREATIVITY MEETS TECHNOLOGY.
              </Typography>
            </Box>

            <Stack direction="row" alignItems="center" spacing={1}>
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  backgroundColor: accent,
                  boxShadow: `0 0 12px ${accent}`,
                }}
              />

              <Typography
                sx={{
                  fontSize: "0.65rem",
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  color: "text.secondary",
                }}
              >
                2026 / SELECTED PROJECTS
              </Typography>
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default Projects;

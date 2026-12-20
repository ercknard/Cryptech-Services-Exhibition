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
  },
  {
    number: "02",
    category: "WEB APPLICATION",
    href: "https://metrix.place/",
    imageSrc: "/images/metrixplace-splashart.png",
    title: "metrix.place",
    description: "A community graffiti board built for creative expression.",
  },
  {
    number: "03",
    category: "DECENTRALIZED FINANCE",
    href: "https://metrixlgp.finance/",
    imageSrc: "/images/metrixlgp-splashart.png",
    title: "Metrix LGP",
    description: "A liquid governance protocol for the Metrix ecosystem.",
  },
];

const Projects: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      id="projects"
      component="section"
      sx={{
        position: "relative",
        py: { xs: 9, md: 14 },
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "flex-end" }}
          spacing={3}
          sx={{ mb: { xs: 5, md: 7 } }}
        >
          <Box>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ mb: 2 }}
            >
              <Box
                sx={{
                  width: 28,
                  height: 2,
                  bgcolor: theme.palette.primary.main,
                }}
              />

              <Typography
                sx={{
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  letterSpacing: "0.18em",
                  color: theme.palette.text.secondary,
                }}
              >
                FEATURED WORK / 03
              </Typography>
            </Stack>

            <Typography
              component="h2"
              sx={{
                fontFamily: "'Squada One', sans-serif",
                fontSize: { xs: "3.5rem", sm: "4rem", md: "4rem" },
                lineHeight: 0.9,
                textTransform: "uppercase",
                color: theme.palette.text.primary,
              }}
            >
              Featured
              <Box
                component="span"
                sx={{
                  color: theme.palette.primary.main,
                  ml: 1.5,
                }}
              >
                Projects.
              </Box>
            </Typography>
          </Box>

          <Typography
            sx={{
              maxWidth: 340,
              color: theme.palette.text.secondary,
              fontSize: { xs: "0.95rem", md: "1rem" },
              lineHeight: 1.8,
            }}
          >
            A collection of digital products and platforms built around
            technology, creativity, and innovation.
          </Typography>
        </Stack>

        {/* Project Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(3, minmax(0, 1fr))",
            },
            gap: { xs: 4, sm: 3, md: 2.5 },
            alignItems: "stretch",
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
                display: "flex",
                flexDirection: "column",
                minWidth: 0,
                textDecoration: "none",
                color: "inherit",

                backgroundColor: isDark
                  ? alpha(theme.palette.background.paper, 0.75)
                  : theme.palette.background.paper,

                border: `1px solid ${theme.palette.divider}`,
                outline: "none",

                transition: "all 0.3s ease",
                "&:hover .project-image": {
                  transform: "scale(1.05)",
                },
                "&:hover .project-overlay": {
                  opacity: 1,
                },
                "&:hover .project-title": {
                  color: theme.palette.primary.main,
                },
                "&:hover .project-arrow": {
                  transform: "translate(4px, -4px)",
                  color: theme.palette.primary.main,
                },
                "&:focus-visible .project-image-wrapper": {
                  outline: `2px solid ${theme.palette.primary.main}`,
                  outlineOffset: 4,
                },
                "&:focus-visible .project-overlay": {
                  opacity: 1,
                },
                "@media (hover: none)": {
                  "& .project-overlay": {
                    opacity: 0,
                  },
                },
              }}
            >
              {/* Image Preview */}
              <Box
                className="project-image-wrapper"
                sx={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "4 / 3",
                  overflow: "hidden",
                  borderRadius: 2,
                  backgroundColor: theme.palette.action.hover,
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Image
                  src={project.imageSrc}
                  alt={`${project.title} project preview`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  className="project-image"
                  style={{
                    objectFit: "contain",
                    padding: "8px",
                    transition: "transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1)",
                  }}
                />

                {/* Hover Overlay */}
                <Box
                  className="project-overlay"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: alpha(theme.palette.primary.main, 0.82),
                    opacity: 0,
                    transition: "opacity 0.3s ease",
                    pointerEvents: "none",
                  }}
                >
                  <Box
                    sx={{
                      width: 54,
                      height: 54,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "50%",
                      border: "1px solid rgba(255,255,255,0.7)",
                      color: "#fff",
                    }}
                  >
                    <ArrowOutwardRounded sx={{ fontSize: 28 }} />
                  </Box>
                </Box>

                {/* Project Number */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 14,
                    left: 14,
                    px: 1.5,
                    py: 0.6,
                    borderRadius: 1,
                    backgroundColor: alpha("#000", 0.65),
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#fff",
                      fontSize: "0.68rem",
                      fontWeight: 800,
                      letterSpacing: "0.12em",
                    }}
                  >
                    PROJECT / {project.number}
                  </Typography>
                </Box>
              </Box>

              {/* Project Information */}
              <Box
                sx={{
                  p: 2.5,
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  spacing={1}
                  sx={{ mb: 1.2 }}
                >
                  <Typography
                    sx={{
                      color: theme.palette.primary.main,
                      fontSize: "0.68rem",
                      fontWeight: 800,
                      letterSpacing: "0.13em",
                    }}
                  >
                    {project.category}
                  </Typography>

                  <ArrowOutwardRounded
                    className="project-arrow"
                    sx={{
                      fontSize: 21,
                      color: theme.palette.text.secondary,
                      transition: "all 0.3s ease",
                      flexShrink: 0,
                    }}
                  />
                </Stack>

                <Typography
                  component="h3"
                  className="project-title"
                  sx={{
                    fontFamily: "'Squada One', sans-serif",
                    fontSize: {
                      xs: "2.2rem",
                      md: "2.4rem",
                    },
                    lineHeight: 1,
                    textTransform: "uppercase",
                    color: theme.palette.text.primary,
                    transition: "color 0.3s ease",
                    overflowWrap: "anywhere",
                  }}
                >
                  {project.title}
                </Typography>

                <Typography
                  sx={{
                    mt: 1.2,
                    color: theme.palette.text.secondary,
                    fontSize: "0.88rem",
                    lineHeight: 1.7,
                    maxWidth: 340,
                  }}
                >
                  {project.description}
                </Typography>

                {/* Bottom Divider */}
                <Box
                  sx={{
                    mt: "auto",
                    pt: 2.5,
                  }}
                >
                  <Box
                    sx={{
                      height: "1px",
                      width: "100%",
                      backgroundColor: theme.palette.divider,
                    }}
                  />

                  <Typography
                    sx={{
                      mt: 1.5,
                      color: theme.palette.text.secondary,
                      fontSize: "0.68rem",
                      fontWeight: 800,
                      letterSpacing: "0.12em",
                    }}
                  >
                    EXPLORE PROJECT ↗
                  </Typography>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Footer */}
        <Box
          sx={{
            mt: 7,
            pt: 3,
            borderTop: `1px solid ${theme.palette.divider}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Squada One', sans-serif",
              fontSize: { xs: "1.5rem", md: "2rem" },
              color: theme.palette.text.primary,
              textTransform: "uppercase",
            }}
          >
            Good ideas deserve great execution.
          </Typography>

          <Typography
            sx={{
              color: theme.palette.text.secondary,
              fontSize: "0.75rem",
              letterSpacing: "0.12em",
              fontWeight: 700,
            }}
          >
            2026 — FEATURED PROJECTS
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Projects;

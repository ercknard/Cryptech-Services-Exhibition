"use client";

import React from "react";
import Link from "next/link";
import { alpha, useTheme } from "@mui/material/styles";
import { Box, Container, Stack, Typography } from "@mui/material";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import CtCustomFooterBox from "@/ctlayouts/CtCustomFooter";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

type FooterGroup = {
  title: string;
  links: FooterLink[];
};

const footerGroups: FooterGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "#home" },
      { label: "About Me", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/YOUR_USERNAME",
        external: true,
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/YOUR_PROFILE/",
        external: true,
      },
      {
        label: "Email Me",
        href: "mailto:YOUR_EMAIL@gmail.com",
        external: true,
      },
    ],
  },
];

const Footer: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const currentYear = new Date().getFullYear();

  return (
    <CtCustomFooterBox>
      <Box
        component="footer"
        sx={{
          position: "relative",
          mt: { xs: 8, md: 12 },
          overflow: "hidden",
          borderTop: `1px solid ${alpha(theme.palette.primary.main, 0.4)}`,
          boxShadow: `
      0 -1px 0 ${alpha(theme.palette.secondary.main, 0.2)},
      0 -12px 40px ${alpha(theme.palette.primary.main, 0.1)}
    `,

          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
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
            boxShadow: `0 0 14px ${alpha(theme.palette.primary.main, 0.75)}`,
            pointerEvents: "none",
            zIndex: 2,
          },
        }}
      >
        <Container maxWidth="lg">
          {/* Main Footer */}
          <Box sx={{ py: { xs: 6, md: 8 } }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "1.4fr 1fr",
                },
                gap: { xs: 6, md: 8 },
              }}
            >
              {/* Personal Brand */}
              <Box>
                <Typography
                  sx={{
                    mb: 2,
                    fontFamily: "'Squada One', sans-serif",
                    fontSize: { xs: "2.2rem", md: "2.8rem" },
                    lineHeight: 1,
                    letterSpacing: "0.025em",
                    color: theme.palette.text.primary,
                    textTransform: "uppercase",
                  }}
                >
                  JOSHUA P. MANESE
                  <Box
                    component="span"
                    sx={{ color: theme.palette.primary.main }}
                  >
                    .
                  </Box>
                </Typography>

                <Typography
                  sx={{
                    mb: 3,
                    color: theme.palette.primary.main,
                    fontSize: "0.72rem",
                    fontWeight: 900,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                  }}
                >
                  Technology Project Manager
                </Typography>

                <Typography
                  sx={{
                    maxWidth: 440,
                    color: theme.palette.text.secondary,
                    fontSize: { xs: "0.9rem", md: "0.95rem" },
                    lineHeight: 1.9,
                  }}
                >
                  Building meaningful digital experiences through strategic
                  thinking, project execution, and technology. Explore my work,
                  ideas, and professional journey.
                </Typography>

                {/* Brand Statement */}
                <Box
                  sx={{
                    mt: 4,
                    pl: 2,
                    borderLeft: `3px solid ${theme.palette.primary.main}`,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "'Squada One', sans-serif",
                      fontSize: "1.5rem",
                      letterSpacing: "0.04em",
                      color: theme.palette.primary.main,
                    }}
                  >
                    STRATEGY. EXECUTION. INNOVATION.
                  </Typography>
                </Box>
              </Box>

              {/* Footer Navigation */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "repeat(2, minmax(0, 1fr))",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: { xs: 3, sm: 4 },
                }}
              >
                {footerGroups.map((group) => (
                  <Box key={group.title}>
                    <Typography
                      sx={{
                        mb: 3,
                        color: theme.palette.text.primary,
                        fontSize: "0.72rem",
                        fontWeight: 900,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                      }}
                    >
                      {group.title}
                    </Typography>

                    <Stack spacing={2}>
                      {group.links.map((link) => (
                        <Box
                          key={link.label}
                          component={Link}
                          href={link.href}
                          target={link.external ? "_blank" : undefined}
                          rel={
                            link.external ? "noopener noreferrer" : undefined
                          }
                          sx={{
                            display: "inline-flex",
                            alignItems: "center",
                            width: "fit-content",
                            color: theme.palette.text.secondary,
                            textDecoration: "none",
                            fontSize: "0.85rem",
                            transition: "all 0.2s ease",
                            "&:hover": {
                              color: theme.palette.primary.main,
                              transform: "translateX(4px)",
                            },
                          }}
                        >
                          {link.label}
                        </Box>
                      ))}
                    </Stack>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>

          {/* Large Footer Typography */}
          <Box
            sx={{
              position: "relative",
              pb: { xs: 4, md: 5 },
              overflow: "hidden",
            }}
          >
            <Typography
              aria-hidden="true"
              sx={{
                fontFamily: "'Squada One', sans-serif",
                fontSize: {
                  xs: "17vw",
                  sm: "18vw",
                  md: "15vw",
                },
                lineHeight: 0.8,
                letterSpacing: "-0.045em",
                whiteSpace: "nowrap",
                textAlign: "center",
                color: alpha(
                  theme.palette.text.primary,
                  isDark ? 0.045 : 0.055,
                ),
                userSelect: "none",
              }}
            >
              JOSHUA
            </Typography>
          </Box>

          {/* Bottom Bar */}
          <Box
            sx={{
              py: 3,
              borderTop: `1px solid ${theme.palette.divider}`,
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "flex-start", sm: "center" },
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Typography
              sx={{
                color: theme.palette.text.secondary,
                fontSize: "0.78rem",
                lineHeight: 1.7,
              }}
            >
              © {currentYear}{" "}
              <Box
                component="span"
                sx={{
                  color: theme.palette.text.primary,
                  fontWeight: 800,
                }}
              >
                Joshua P. Manese
              </Box>
              . All Rights Reserved.
            </Typography>

            <Stack direction="row" alignItems="center" spacing={1}>
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  backgroundColor: theme.palette.primary.main,
                  boxShadow: `0 0 10px ${alpha(
                    theme.palette.primary.main,
                    0.6,
                  )}`,
                }}
              />

              <Typography
                sx={{
                  color: theme.palette.text.secondary,
                  fontSize: "0.68rem",
                  fontWeight: 800,
                  letterSpacing: "0.13em",
                }}
              >
                BUILT WITH PURPOSE
              </Typography>

              <ArrowOutwardRounded
                sx={{
                  fontSize: 15,
                  color: theme.palette.primary.main,
                }}
              />
            </Stack>
          </Box>
        </Container>
      </Box>
    </CtCustomFooterBox>
  );
};

export default Footer;

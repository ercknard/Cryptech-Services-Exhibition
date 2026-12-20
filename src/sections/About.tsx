"use client";

import { alpha, useTheme } from "@mui/material/styles";
import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";

export default function About() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const highlights = [
    {
      number: "01",
      title: "Strategy & Planning",
      description:
        "Transforming ideas and business objectives into structured project roadmaps.",
    },
    {
      number: "02",
      title: "Project Management",
      description:
        "Bringing people, processes, and priorities together to drive meaningful results.",
    },
    {
      number: "03",
      title: "Technology & Innovation",
      description:
        "Connecting technical possibilities with practical solutions and business needs.",
    },
  ];

  return (
    <Box
      id="about"
      sx={{
        position: "relative",

        py: { xs: 10, md: 5 },
        pt: { xs: 10, md: 10 },
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        {/* SECTION HEADER */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: { xs: 6, md: 9 } }}
        >
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Box
              sx={{
                width: 30,
                height: 2,
                bgcolor: theme.palette.primary.main,
              }}
            />
            <Typography
              sx={{
                fontSize: "0.75rem",
                fontWeight: 800,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: theme.palette.text.secondary,
              }}
            >
              A little introduction
            </Typography>
          </Stack>

          <Typography
            sx={{
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: theme.palette.text.disabled,
            }}
          >
            WHO I AM / 01
          </Typography>
        </Stack>

        {/* MAIN INTRO */}
        <Grid container spacing={{ xs: 5, md: 8 }}>
          <Grid item xs={12} md={7}>
            <Typography
              sx={{
                fontFamily: "'Squada One', sans-serif",
                fontSize: { xs: "3.5rem", sm: "4rem", md: "4rem" },
                lineHeight: 0.9,
                textTransform: "uppercase",
                color: theme.palette.text.primary,
                mb: 4,
              }}
            >
              ABOUT ME
              <span style={{ color: theme.palette.text.primary }}>.</span>
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1.35rem", md: "1.5rem" },
                fontWeight: 700,
                lineHeight: 1.35,
                letterSpacing: "-0.035em",
                maxWidth: 600,
                mb: 3,
              }}
            >
              Building direction from ideas. Turning vision into execution.
            </Typography>

            <Typography
              sx={{
                fontSize: "0.98rem",
                lineHeight: 1.9,
                color: theme.palette.text.secondary,
                maxWidth: 610,
                mb: 2,
              }}
            >
              I&apos;m Joshua P. Manese, a Technology Project Manager passionate
              about connecting people, technology, and ideas. I focus on
              bringing structure to complexity and helping transform concepts
              into purposeful digital solutions.
            </Typography>

            <Typography
              sx={{
                fontSize: "0.98rem",
                lineHeight: 1.9,
                color: theme.palette.text.secondary,
                maxWidth: 610,
              }}
            >
              My approach combines strategic thinking, organized execution, and
              a curiosity for technology. I believe successful projects are
              built through clear direction, effective collaboration, and a
              commitment to continuous improvement.
            </Typography>
          </Grid>

          {/* PROFESSIONAL IDENTITY */}
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                height: "100%",
                minHeight: { xs: 260, md: 420 },
                bgcolor: isDark
                  ? alpha(theme.palette.common.white, 0.045)
                  : alpha(theme.palette.primary.main, 0.055),
                border: `1px solid ${alpha(theme.palette.divider, 0.7)}`,
                borderRadius: 2,
                p: { xs: 3, md: 4 },
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Stack spacing={1}>
                <Typography
                  sx={{
                    fontSize: "0.7rem",
                    fontWeight: 800,
                    letterSpacing: "0.16em",
                    color: theme.palette.text.secondary,
                    textTransform: "uppercase",
                  }}
                >
                  Current professional focus
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: "2rem", md: "2.7rem" },
                    fontWeight: 900,
                    lineHeight: 1.05,
                    letterSpacing: "-0.05em",
                  }}
                >
                  Technology
                  <Box component="span" sx={{ display: "block" }}>
                    Project Manager
                  </Box>
                </Typography>
              </Stack>

              <Box>
                <Box
                  sx={{
                    width: 45,
                    height: 3,
                    bgcolor: theme.palette.primary.main,
                    mb: 2.5,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: "0.9rem",
                    lineHeight: 1.8,
                    color: theme.palette.text.secondary,
                    maxWidth: 340,
                  }}
                >
                  Strategy. Execution. Innovation.
                  <br />
                  Creating meaningful outcomes through technology and purposeful
                  project delivery.
                </Typography>
              </Box>

              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{
                  pt: 2.5,
                  mt: 3,
                  borderTop: `1px solid ${alpha(theme.palette.divider, 0.8)}`,
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.7rem",
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: theme.palette.text.disabled,
                  }}
                >
                  JOSHUA P. MANESE
                </Typography>

                <ArrowOutwardRounded
                  sx={{ color: theme.palette.primary.main }}
                />
              </Stack>
            </Box>
          </Grid>
        </Grid>

        {/* EXPERTISE */}
        <Box sx={{ mt: { xs: 9, md: 13 } }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={2}
            sx={{ mb: 3 }}
          >
            <Typography
              sx={{
                fontSize: "0.75rem",
                fontWeight: 800,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: theme.palette.text.secondary,
              }}
            >
              What I bring to the table
            </Typography>

            <Typography
              sx={{
                fontSize: "0.7rem",
                fontWeight: 700,
                color: theme.palette.text.disabled,
              }}
            >
              CORE EXPERTISE / 02
            </Typography>
          </Stack>

          <Grid container spacing={0}>
            {highlights.map((item, index) => (
              <Grid
                item
                xs={12}
                md={4}
                key={item.number}
                sx={{
                  borderTop: `1px solid ${alpha(theme.palette.divider, 0.8)}`,
                  borderBottom:
                    index === highlights.length - 1
                      ? `1px solid ${alpha(theme.palette.divider, 0.8)}`
                      : {
                          xs: "none",
                          md: `1px solid ${alpha(theme.palette.divider, 0.8)}`,
                        },
                  borderRight:
                    index !== highlights.length - 1
                      ? {
                          xs: "none",
                          md: `1px solid ${alpha(theme.palette.divider, 0.8)}`,
                        }
                      : "none",
                  p: { xs: 3, md: 3.5 },
                  pl: { xs: 0, md: index === 0 ? 0 : 3.5 },
                  transition: "background-color 0.25s ease",
                  "&:hover": {
                    bgcolor: alpha(theme.palette.primary.main, 0.035),
                    "& .expertise-number": {
                      color: theme.palette.primary.main,
                    },
                  },
                }}
              >
                <Stack spacing={2}>
                  <Typography
                    className="expertise-number"
                    sx={{
                      fontSize: "0.75rem",
                      fontWeight: 900,
                      color: theme.palette.text.disabled,
                      transition: "color 0.25s ease",
                    }}
                  >
                    / {item.number}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: { xs: "1.2rem", md: "1.35rem" },
                      fontWeight: 800,
                      letterSpacing: "-0.025em",
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "0.88rem",
                      lineHeight: 1.8,
                      color: theme.palette.text.secondary,
                    }}
                  >
                    {item.description}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}

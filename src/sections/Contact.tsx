"use client";

import React from "react";
import { alpha, useTheme } from "@mui/material/styles";
import {
  Box,
  Button,
  Container,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import SendRounded from "@mui/icons-material/SendRounded";
import EmailRounded from "@mui/icons-material/EmailRounded";

const Contact = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const email = "YOUR_EMAIL@gmail.com";

  const [form, setForm] = React.useState({
    name: "",
    senderEmail: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const gmailUrl = new URL("https://mail.google.com/mail/");
    gmailUrl.searchParams.set("view", "cm");
    gmailUrl.searchParams.set("fs", "1");
    gmailUrl.searchParams.set("to", email);
    gmailUrl.searchParams.set(
      "su",
      form.subject || `Portfolio Inquiry from ${form.name}`,
    );
    gmailUrl.searchParams.set(
      "body",
      `Hello,\n\n${form.message}\n\nRegards,\n${form.name}\n${form.senderEmail}`,
    );

    window.open(gmailUrl.toString(), "_blank", "noopener,noreferrer");
  };

  const fieldStyles = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 1.5,
      backgroundColor: isDark
        ? alpha(theme.palette.background.default, 0.5)
        : alpha(theme.palette.common.black, 0.025),
      "& fieldset": {
        borderColor: theme.palette.divider,
      },
      "&:hover fieldset": {
        borderColor: theme.palette.primary.main,
      },
      "&.Mui-focused fieldset": {
        borderColor: theme.palette.primary.main,
      },
    },
    "& .MuiInputLabel-root": {
      color: theme.palette.text.secondary,
    },
  };

  return (
    <Box
      id="contact"
      component="section"
      sx={{
        position: "relative",
        py: { xs: 9, md: 14 },
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        {/* Section Heading */}
        <Stack spacing={2} sx={{ mb: { xs: 5, md: 7 } }}>
          <Stack direction="row" alignItems="center" spacing={1.5}>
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
              GET IN TOUCH / 04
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
            Have a project
            <Box
              component="span"
              sx={{
                display: "block",
                color: theme.palette.primary.main,
              }}
            >
              in mind?
            </Box>
          </Typography>

          <Typography
            sx={{
              maxWidth: 520,
              color: theme.palette.text.secondary,
              lineHeight: 1.8,
            }}
          >
            Have an idea, a project, or an opportunity in mind? Let&apos;s
            connect and explore how we can make it happen.
          </Typography>
        </Stack>

        {/* Contact Content */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "0.85fr 1.15fr",
            },
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: 2,
            overflow: "hidden",
            backgroundColor: isDark
              ? alpha(theme.palette.background.paper, 0.7)
              : theme.palette.background.paper,
          }}
        >
          {/* Left Panel */}
          <Box
            sx={{
              position: "relative",
              p: { xs: 3, md: 5 },
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 5,
              backgroundColor: alpha(theme.palette.primary.main, 0.07),
              borderRight: {
                xs: "none",
                md: `1px solid ${theme.palette.divider}`,
              },
              borderBottom: {
                xs: `1px solid ${theme.palette.divider}`,
                md: "none",
              },
            }}
          >
            <Box>
              <EmailRounded
                sx={{
                  fontSize: 36,
                  color: theme.palette.primary.main,
                  mb: 3,
                }}
              />

              <Typography
                sx={{
                  fontFamily: "'Squada One', sans-serif",
                  fontSize: { xs: "2.5rem", md: "3rem" },
                  lineHeight: 1,
                  textTransform: "uppercase",
                  color: theme.palette.text.primary,
                }}
              >
                Let&apos;s start a conversation.
              </Typography>

              <Typography
                sx={{
                  mt: 2,
                  color: theme.palette.text.secondary,
                  lineHeight: 1.8,
                }}
              >
                I&apos;m open to discussing technology projects, collaborations,
                and new opportunities.
              </Typography>
            </Box>

            <Box>
              <Typography
                sx={{
                  mb: 1,
                  color: theme.palette.text.secondary,
                  fontSize: "0.7rem",
                  fontWeight: 800,
                  letterSpacing: "0.15em",
                }}
              >
                EMAIL ADDRESS
              </Typography>

              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{ flexWrap: "wrap" }}
              >
                <Typography
                  component="a"
                  href={`mailto:${email}`}
                  sx={{
                    color: theme.palette.text.primary,
                    fontWeight: 700,
                    textDecoration: "none",
                    overflowWrap: "anywhere",
                    "&:hover": {
                      color: theme.palette.primary.main,
                    },
                  }}
                >
                  {email}
                </Typography>

                <ArrowOutwardRounded
                  sx={{
                    fontSize: 18,
                    color: theme.palette.primary.main,
                  }}
                />
              </Stack>
            </Box>

            <Typography
              sx={{
                fontFamily: "'Squada One', sans-serif",
                fontSize: "1.5rem",
                letterSpacing: "0.05em",
                color: theme.palette.primary.main,
              }}
            >
              LET&apos;S BUILD SOMETHING GREAT.
            </Typography>
          </Box>

          {/* Right Panel - Form */}
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              p: { xs: 3, md: 5 },
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
            }}
          >
            <Typography
              sx={{
                mb: 1,
                fontFamily: "'Squada One', sans-serif",
                fontSize: "2rem",
                color: theme.palette.text.primary,
                textTransform: "uppercase",
              }}
            >
              Send me a message
            </Typography>

            <TextField
              fullWidth
              required
              label="Your Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              sx={fieldStyles}
            />

            <TextField
              fullWidth
              required
              type="email"
              label="Your Email"
              name="senderEmail"
              value={form.senderEmail}
              onChange={handleChange}
              sx={fieldStyles}
            />

            <TextField
              fullWidth
              label="Subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              sx={fieldStyles}
            />

            <TextField
              fullWidth
              required
              multiline
              minRows={5}
              label="Your Message"
              name="message"
              value={form.message}
              onChange={handleChange}
              sx={fieldStyles}
            />

            <Button
              type="submit"
              variant="contained"
              endIcon={<SendRounded />}
              sx={{
                alignSelf: "flex-start",
                mt: 1,
                px: 3.5,
                py: 1.6,
                borderRadius: 1.5,
                fontWeight: 800,
                textTransform: "none",
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
                boxShadow: "none",
                "&:hover": {
                  backgroundColor: theme.palette.primary.dark,
                  transform: "translateY(-3px)",
                  boxShadow: `0 10px 25px ${alpha(
                    theme.palette.primary.main,
                    0.2,
                  )}`,
                },
                transition: "all 0.25s ease",
              }}
            >
              Send Message
            </Button>

            <Typography
              sx={{
                color: theme.palette.text.secondary,
                fontSize: "0.75rem",
                lineHeight: 1.6,
              }}
            >
              This will open Gmail with your message ready to send.
            </Typography>
          </Box>
        </Box>

        {/* Footer Note */}
        <Box
          sx={{
            mt: 4,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography
            sx={{
              color: theme.palette.text.secondary,
              fontSize: "0.75rem",
              letterSpacing: "0.1em",
              fontWeight: 700,
            }}
          >
            AVAILABLE FOR NEW OPPORTUNITIES
          </Typography>

          <Typography
            sx={{
              color: theme.palette.text.secondary,
              fontSize: "0.75rem",
              letterSpacing: "0.1em",
              fontWeight: 700,
            }}
          >
            PAMPANGA, PHILIPPINES
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Contact;

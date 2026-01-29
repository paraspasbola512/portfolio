import {
  Box,
  Typography,
  Grid,
  TextField,
  Button,
  Paper,
  Stack,
} from "@mui/material";

import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LocationOnIcon from "@mui/icons-material/LocationOn";
// import WhatsAppIcon from "@mui/icons-material/WhatsApp";

function ContactCard({ icon, title, value }) {
  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 4,
        display: "flex",
        gap: 2,
        alignItems: "center",
        backdropFilter: "blur(14px)",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        minHeight: 90,
      }}
    >
      {icon}
      <Box>
        <Typography fontWeight={600}>{title}</Typography>
        <Typography sx={{ opacity: 0.7 }}>{value}</Typography>
      </Box>
    </Paper>
  );
}

export default function Contact() {
  return (
    <Box sx={{ width: "100%"  }}>
      {/* Header */}
      <Typography variant="h3" fontWeight={700} mb={1}>
        Contact
      </Typography>

      <Typography sx={{ opacity: 0.7, mb: 5 }}>
        Let’s work together — send a message or reach me directly.
      </Typography>

      {/* MAIN GRID */}
      <Grid container spacing={5} alignItems="stretch">
        {/* LEFT SIDE — CONTACT INFO */}
        <Grid item xs={12} md={3}>
          <Stack spacing={3}>
            <ContactCard
              icon={<EmailIcon />}
              title="Email"
              value="paras@email.com"
            />
            <ContactCard
              icon={<PhoneIcon />}
              title="Phone"
              value="+91 XXXXX XXXXX"
            />
            <ContactCard
              icon={<GitHubIcon />}
              title="GitHub"
              value="github.com/paras"
            />
            <ContactCard
              icon={<LinkedInIcon />}
              title="LinkedIn"
              value="linkedin.com/in/paras"
            />
            <ContactCard
              icon={<LocationOnIcon />}
              title="Location"
              value="Dehradun, India"
            />
          </Stack>
        </Grid>

        {/* RIGHT SIDE — CLIENT FORM */}
        <Grid item xs={12} md={9}>
          <Paper
            sx={{
              p: { xs: 3, md: 5 },
              borderRadius: 5,
              width: "100%",
              backdropFilter: "blur(14px)",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Typography variant="h5" mb={4} fontWeight={700}>
              Send Message
            </Typography>

            <Stack spacing={3}>
              <TextField label="Full Name" fullWidth />

              <TextField label="Email Address" fullWidth />

              <TextField label="Subject" fullWidth />

              <TextField label="Project Details" multiline rows={5} fullWidth />

              <Button
                variant="contained"
                size="large"
                sx={{
                  borderRadius: 3,
                  py: 1.6,
                  fontWeight: 700,
                  fontSize: 16,
                }}
              >
                Send Message
              </Button>
              {/* <Button
                variant="outlined"
                size="large"
                startIcon={<WhatsAppIcon />}
                href="https://wa.me/917088082781?text=Hi%20Paras,%20I%20want%20to%20discuss%20a%20project"
                target="_blank"
                sx={{
                  borderRadius: 3,
                  py: 1.6,
                  fontWeight: 700,
                  fontSize: 15,
                }}
              >
                Chat on WhatsApp
              </Button> */}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

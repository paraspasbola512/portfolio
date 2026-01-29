import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import WorkIcon from "@mui/icons-material/Work";
import CodeIcon from "@mui/icons-material/Code";
import PersonIcon from "@mui/icons-material/Person";
import MailIcon from "@mui/icons-material/Mail";

import { NavLink } from "react-router-dom";

const navItems = [
  { text: "Overview", icon: <DashboardIcon />, path: "/" },
  { text: "Projects", icon: <WorkIcon />, path: "/projects" },
  { text: "Skills", icon: <CodeIcon />, path: "/skills" },
  { text: "About", icon: <PersonIcon />, path: "/about" },
  { text: "Contact", icon: <MailIcon />, path: "/contact" },
];

export default function Sidebar() {
  return (
    <Box
      sx={{
        width: 260,
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,

        backdropFilter: "blur(14px)",
        background: "rgba(15,20,30,0.75)",

        borderRight: "1px solid rgba(255,255,255,0.08)",
        p: 3,
        display: { xs: "none", md: "flex" },
        flexDirection: "column",
      }}
    >
      {/* LOGO */}
      <Typography variant="h6" fontWeight={700} mb={4}>
        Paras.dev
      </Typography>

      {/* NAV */}
      <List>
        {navItems.map((item) => (
          <ListItemButton
            key={item.text}
            component={NavLink}
            to={item.path}
            sx={{
              borderRadius: 3,
              mb: 1,

              "&.active": {
                background: "rgba(255,255,255,0.12)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
              },

              "&:hover": {
                background: "rgba(255,255,255,0.08)",
              },
            }}
          >
            <ListItemIcon sx={{ color: "white" }}>
              {item.icon}
            </ListItemIcon>

            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>

      {/* FOOTER */}
      <Box sx={{ mt: "auto", opacity: 0.6 }}>
        <Typography variant="caption">
          © {new Date().getFullYear()}
        </Typography>
      </Box>
    </Box>
  );
}

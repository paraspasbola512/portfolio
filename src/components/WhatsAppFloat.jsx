import { IconButton } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

export default function WhatsAppFloat() {
  return (
    <IconButton
      href="https://wa.me/91XXXXXXXXXX?text=Hi%20Paras,%20I%20want%20to%20discuss%20a%20project"
      target="_blank"
      sx={{
        position: "fixed",
        bottom: 24,
        right: 24,
        bgcolor: "#25D366",
        color: "white",
        width: 60,
        height: 60,
        boxShadow: "0px 8px 25px rgba(0,0,0,0.35)",
        "&:hover": {
          bgcolor: "#1ebe5d",
          transform: "scale(1.08)",
        },
        zIndex: 9999,
      }}
    >
      <WhatsAppIcon sx={{ fontSize: 32 }} />
    </IconButton>
  );
}

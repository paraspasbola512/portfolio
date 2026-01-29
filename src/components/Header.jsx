import { Box, Typography } from "@mui/material";

export default function Header({ title }) {
  return (
    <Box
      sx={{
        position: "sticky",
        top: 0,
        mb: 4,
        p: 2,
        borderRadius: 3,
        backdropFilter: "blur(12px)",
        bgcolor: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Typography variant="h5">{title}</Typography>
    </Box>
  );
}

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0b1220",
      paper: "#0f172a",
    },
    primary: {
      main: "#60a5fa",
    },
  },
  shape: {
    borderRadius: 16,
  },
});

export default theme;

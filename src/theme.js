// src/theme.js
import { createTheme } from "@mui/material/styles";

export const colors = {
  primary: "#007AFF",     // blue
  secondary: "#FF9500",   // orange
  success: "#34C759",     // green
  background: "#f9f9f9",
  text: "#222",
  subtitle: "#666",
  white: "#fff",
};

const theme = createTheme({
  palette: {
    primary: { main: colors.primary },
    secondary: { main: colors.secondary },
    success: { main: colors.success },
    background: { default: colors.background },
    text: {
      primary: colors.text,
      secondary: colors.subtitle,
    },
  },
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
    h5: { fontWeight: 600 },
    button: {
      fontWeight: 500,
      fontSize: "14px",
      textTransform: "none", // no ALL CAPS
    },
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          marginBottom: "12px",
          "& .MuiInputBase-root": {
            borderRadius: "6px",
            fontSize: "14px",
            padding: "4px 8px", // compact input
            backgroundColor: colors.white,
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "6px",
          padding: "6px 14px", // compact button
          fontSize: "14px",
          minWidth: "100px",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          padding: "1.5rem",
          borderRadius: "10px",
        },
      },
    },
  },
});

export default theme;

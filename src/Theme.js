import React, { useMemo, useState } from "react";

import ReactDOM from "react-dom/client";
import App from "./App";

import { ThemeProvider, createTheme } from "@mui/material/styles";

import { CssBaseline, IconButton, Box } from "@mui/material";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

const Main = () => {
  const [mode, setMode] = useState("light");

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
        },

        typography: {
          fontFamily: "'Inter', sans-serif",
        },

        shape: {
          borderRadius: 12,
        },
      }),
    [mode],
  );

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Theme Toggle Button */}
      <Box
  sx={{
    position: "fixed",
    top: 20,
    right: 20,
    zIndex: 9999,

    backgroundColor:
      mode === "light" ? "#111827" : "#ffffff",

    border: "1px solid",
    borderColor:
      mode === "light" ? "#374151" : "#d1d5db",

    borderRadius: "50%",

    boxShadow:
      mode === "light"
        ? "0 4px 12px rgba(0,0,0,0.15)"
        : "0 4px 12px rgba(255,255,255,0.08)",
  }}
>
  <IconButton onClick={toggleTheme}>

    {mode === "light" ? (
      <DarkModeIcon
        sx={{
          color: "#ffffff",
        }}
      />
    ) : (
      <LightModeIcon
        sx={{
          color: "#f59e0b",
        }}
      />
    )}

  </IconButton>
</Box>

      <App />
    </ThemeProvider>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>,
);

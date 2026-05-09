import React, { useMemo, useState } from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import {
  ThemeProvider,
  createTheme,
} from "@mui/material/styles";

import {
  CssBaseline,
  Box,
  IconButton,
} from "@mui/material";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

const Root = () => {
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
      }),
    [mode]
  );

  const toggleTheme = () => {
    setMode((prev) =>
      prev === "light" ? "dark" : "light"
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Toggle Button */}
      <Box
        sx={{
          position: "fixed",
          top: 20,
          right: 20,
          zIndex: 9999,

          backgroundColor:
            mode === "light"
              ? "#111827"
              : "#ffffff",

          borderRadius: "50%",

          boxShadow:
            mode === "light"
              ? "0 4px 12px rgba(0,0,0,0.2)"
              : "0 4px 12px rgba(255,255,255,0.1)",

          transition: "all 0.3s ease",
        }}
      >
        <IconButton onClick={toggleTheme}>

          {mode === "light" ? (
            <DarkModeIcon sx={{ color: "#fff" }} />
          ) : (
            <LightModeIcon sx={{ color: "#f59e0b" }} />
          )}

        </IconButton>
      </Box>

      <App />
    </ThemeProvider>
  );
};

const root = ReactDOM.createRoot(
  document.getElementById("root")
);

root.render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
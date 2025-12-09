import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  // Order: Dashboard → Preparation → Analytics → All Jobs → Progress
  const navItems = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Preparation", path: "/preparation" },
    { label: "Analytics", path: "/analytics" },
    { label: "All Jobs", path: "/all-jobs" },
    { label: "Progress", path: "/progress-board" },
  ];

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background:
          "linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #e2e8f0 100%)",
        backdropFilter: "blur(20px)",
        borderBottom: "4px solid #1976d2",
        boxShadow:
          "0 12px 40px rgba(25, 118, 210, 0.12), 0 8px 24px rgba(0, 200, 83, 0.08)",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: { xs: 2, sm: 4, md: 6 },
          minHeight: 72,
        }}
      >
        {/* Logo / App Name */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            transition: "all 0.3s ease",
            "&:hover": {
              transform: "translateY(-2px)",
            },
          }}
          onClick={() => navigate("/dashboard")}
        >
          <Typography
            variant="h5"
            fontWeight={800}
            sx={{
              background:
                "linear-gradient(135deg, #1976d2 0%, #00c853 50%, #fbbf24 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.03em",
              lineHeight: 1.2,
              textShadow: "0 2px 4px rgba(25, 118, 210, 0.2)",
            }}
          >
            JobTracker
          </Typography>
        </Box>

        {/* Navigation Links */}
        <Box
          sx={{
            display: "flex",
            gap: { xs: 0.5, sm: 1, md: 2 },
            alignItems: "center",
            flexWrap: "nowrap",
          }}
        >
          {navItems.map(({ label, path }) => (
            <Button
              key={path}
              onClick={() => navigate(path)}
              sx={{
                position: "relative",
                fontWeight: 700,
                fontSize: { xs: "0.8rem", sm: "0.875rem", md: "1rem" },
                textTransform: "none",
                color: isActive(path) ? "#1976d2" : "#475569",
                px: { xs: 1.5, sm: 2, md: 3 },
                py: { xs: 1, sm: 1.25, md: 1.5 },
                borderRadius: 10,
                minWidth: { xs: "70px", sm: "auto" },
                height: { xs: 40, sm: 48, md: 52 },
                whiteSpace: "nowrap",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                backgroundColor: isActive(path)
                  ? "rgba(25, 118, 210, 0.08)"
                  : "rgba(71, 85, 105, 0.05)",
                boxShadow: isActive(path)
                  ? "0 4px 16px rgba(25, 118, 210, 0.2)"
                  : "none",
                "&:hover": {
                  color: "#1976d2",
                  backgroundColor: "rgba(25, 118, 210, 0.12)",
                  transform: "translateY(-2px)",
                  boxShadow:
                    "0 8px 25px rgba(25, 118, 210, 0.25), 0 4px 12px rgba(0, 200, 83, 0.15)",
                },
                "&::before": {
                  content: "''",
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  borderRadius: "inherit",
                  padding: "2px",
                  background:
                    "linear-gradient(45deg, transparent 30%, rgba(25, 118, 210, 0.3) 50%, transparent 70%)",
                  mask:
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  maskComposite: "exclude",
                  opacity: 0,
                  transition: "opacity 0.3s ease",
                },
                "&:hover::before": {
                  opacity: 1,
                },
              }}
            >
              {/* Shorten long labels on mobile if needed */}
              {label.length > 10 && isMobile ? `${label.slice(0, 8)}…` : label}
            </Button>
          ))}

          {/* Logout Button */}
          <Button
            onClick={logout}
            variant="contained"
            size="small"
            sx={{
              fontWeight: 700,
              fontSize: { xs: "0.8rem", sm: "0.95rem" },
              textTransform: "none",
              background:
                "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
              color: "#ffffff",
              px: { xs: 2, sm: 4 },
              py: { xs: 1, sm: 1.5 },
              borderRadius: 10,
              ml: { xs: 0.5, sm: 2 },
              height: { xs: 40, sm: 48 },
              minWidth: { xs: "70px", sm: "auto" },
              boxShadow: "0 6px 20px rgba(239, 68, 68, 0.3)",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              "&:hover": {
                background:
                  "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
                boxShadow: "0 12px 32px rgba(239, 68, 68, 0.4)",
                transform: "translateY(-3px)",
              },
            }}
          >
            {isMobile ? "Out" : "Logout"}
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

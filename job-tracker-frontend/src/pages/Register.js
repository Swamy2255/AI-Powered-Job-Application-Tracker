import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Container,
  Typography,
  Box,
  Paper,
  Link,
} from "@mui/material";
import api from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.margin = 0;
    document.body.style.height = "100vh";
    document.body.style.background =
      "linear-gradient(135deg, #129f2cff 0%, #9ba9e9ff 50%, #e7eaf2ff 100%)";
    document.body.style.fontFamily = "'Poppins', sans-serif";

    return () => {
      document.body.style.background = "";
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("register/", form);
      alert("Registered successfully!");
      navigate("/login");
    } catch {
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <Container
      maxWidth="xs"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
      }}
    >
      <Paper
        elevation={8}
        sx={{
          p: 4,
          borderRadius: 4,
          width: "100%",
          backgroundColor: "#ffffff",
          border: "1px solid #e0f2f1",
          boxShadow:
            "0 10px 25px rgba(33, 150, 243, 0.08), 0 6px 12px rgba(0, 200, 83, 0.06)",
        }}
      >
        <Box textAlign="center" mb={3}>
          <Typography
            variant="h4"
            fontWeight="700"
            sx={{
              background:
                "linear-gradient(90deg, #1976d2 0%, #00c853 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "0.04em",
            }}
            gutterBottom
          >
            Create Account
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#607d8b", mt: 0.5 }}
          >
            Join us and get started in a few seconds.
          </Typography>
        </Box>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ mt: 1 }}
        >
          <TextField
            fullWidth
            variant="outlined"
            margin="normal"
            label="Username"
            InputLabelProps={{ style: { color: "#607d8b" } }}
            InputProps={{
              sx: {
                backgroundColor: "#f5f9ff",
                color: "#0d1b2a",
                borderRadius: 2,
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#bbdefb",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#64b5f6",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#1976d2",
                },
              },
            }}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
          />

          <TextField
            fullWidth
            variant="outlined"
            margin="normal"
            label="Email"
            type="email"
            InputLabelProps={{ style: { color: "#607d8b" } }}
            InputProps={{
              sx: {
                backgroundColor: "#f5f9ff",
                color: "#0d1b2a",
                borderRadius: 2,
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#bbdefb",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#64b5f6",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#1976d2",
                },
              },
            }}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <TextField
            fullWidth
            variant="outlined"
            margin="normal"
            label="Password"
            type="password"
            InputLabelProps={{ style: { color: "#607d8b" } }}
            InputProps={{
              sx: {
                backgroundColor: "#f5f9ff",
                color: "#0d1b2a",
                borderRadius: 2,
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#bbdefb",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#64b5f6",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#1976d2",
                },
              },
            }}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <Button
            variant="contained"
            type="submit"
            fullWidth
            sx={{
              mt: 3,
              py: 1.2,
              fontWeight: "bold",
              textTransform: "none",
              fontSize: "0.95rem",
              borderRadius: 3,
              background:
                "linear-gradient(90deg, #00c853 0%, #1976d2 100%)",
              boxShadow:
                "0 8px 18px rgba(25, 118, 210, 0.3)",
              "&:hover": {
                background:
                  "linear-gradient(90deg, #00b248 0%, #1565c0 100%)",
                boxShadow:
                  "0 10px 24px rgba(25, 118, 210, 0.4)",
              },
            }}
          >
            Sign Up
          </Button>
        </Box>

        <Box mt={3} textAlign="center">
          <Typography variant="body2" sx={{ color: "#607d8b" }}>
            Already have an account?{" "}
            <Link
              href="/login"
              underline="hover"
              sx={{
                color: "#1976d2",
                fontWeight: "bold",
                "&:hover": { color: "#00c853" },
              }}
            >
              Login
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}

import React, { useEffect, useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import api from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AddJob() {
  const [job, setJob] = useState({
    company: "",
    position: "",
    deadline: "",
    notes: "",
    status: "Interested", // Default to Interested
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Professional gradient background
  useEffect(() => {
    document.body.style.margin = 0;
    document.body.style.minHeight = "100vh";
    document.body.style.background = 
      "linear-gradient(135deg, #e3f2fd 0%, #e8f5e9 50%, #f3e5f5 100%)";
    document.body.style.fontFamily = "'Poppins', sans-serif";

    return () => {
      document.body.style.background = "";
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("applications/", job);
      alert("Job added successfully!");
      navigate("/dashboard");
    } catch (error) {
      console.error("Add job error:", error);
      alert(`Failed to add job: ${error.response?.data?.error || "Please try again."}`);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (e) => {
    setJob({ ...job, status: e.target.value });
  };

  return (
    <>
      <Navbar />
      <Container
        maxWidth="sm"
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "90vh",
          py: 3,
        }}
      >
        <Paper
          elevation={12}
          sx={{
            p: { xs: 4, md: 5 },
            borderRadius: 4,
            width: "100%",
            background: 
              "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
            border: "1px solid #e0f2f1",
            boxShadow: 
              "0 20px 40px rgba(33, 150, 243, 0.12), 0 12px 24px rgba(0, 200, 83, 0.08)",
          }}
        >
          <Box textAlign="center" mb={4}>
            <Typography
              variant="h3"
              fontWeight={800}
              sx={{
                background: 
                  "linear-gradient(90deg, #1976d2 0%, #00c853 50%, #9c27b0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
              }}
              gutterBottom
            >
              Add New Job
            </Typography>
            <Typography
              variant="h6"
              sx={{ 
                color: "#64748b", 
                fontWeight: 400,
                maxWidth: 400,
                mx: "auto",
              }}
            >
              Track your job applications with all the important details
            </Typography>
          </Box>

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
            <TextField
              label="Company Name"
              fullWidth
              variant="outlined"
              margin="normal"
              value={job.company}
              onChange={(e) => setJob({ ...job, company: e.target.value })}
              InputProps={{
                sx: {
                  borderRadius: 3,
                  backgroundColor: "#f8fafc",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#bfdbfe",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#60a5fa",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#1976d2",
                  },
                },
              }}
              InputLabelProps={{ sx: { color: "#64748b" } }}
            />

            <TextField
              label="Job Position"
              fullWidth
              variant="outlined"
              margin="normal"
              value={job.position}
              onChange={(e) => setJob({ ...job, position: e.target.value })}
              InputProps={{
                sx: {
                  borderRadius: 3,
                  backgroundColor: "#f8fafc",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#bfdbfe",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#60a5fa",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#1976d2",
                  },
                },
              }}
              InputLabelProps={{ sx: { color: "#64748b" } }}
            />

            <TextField
              label="Application Deadline"
              type="date"
              fullWidth
              variant="outlined"
              margin="normal"
              InputLabelProps={{
                shrink: true,
                sx: { color: "#64748b" },
              }}
              InputProps={{
                sx: {
                  borderRadius: 3,
                  backgroundColor: "#f8fafc",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#bfdbfe",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#60a5fa",
                  },
                },
              }}
              value={job.deadline}
              onChange={(e) => setJob({ ...job, deadline: e.target.value })}
            />

            {/* FIXED STATUS SELECTOR */}
            <FormControl fullWidth variant="outlined" margin="normal">
              <InputLabel sx={{ color: "#64748b" }}>Status</InputLabel>
              <Select
                value={job.status}
                onChange={handleStatusChange}
                label="Status"
                sx={{
                  borderRadius: 3,
                  backgroundColor: "#f8fafc",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#bfdbfe",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#60a5fa",
                  },
                }}
              >
                <MenuItem value="Interested">Interested</MenuItem>
                <MenuItem value="Applied">Applied</MenuItem>
                <MenuItem value="Interview">Interview Scheduled</MenuItem>
                <MenuItem value="Offer">Offer Received</MenuItem>
                <MenuItem value="Rejected">Rejected</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="Notes (Optional)"
              fullWidth
              multiline
              rows={4}
              variant="outlined"
              margin="normal"
              value={job.notes}
              onChange={(e) => setJob({ ...job, notes: e.target.value })}
              InputProps={{
                sx: {
                  borderRadius: 3,
                  backgroundColor: "#f8fafc",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#bfdbfe",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#60a5fa",
                  },
                },
              }}
              InputLabelProps={{ sx: { color: "#64748b" } }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                mt: 4,
                py: 1.8,
                fontWeight: 700,
                fontSize: "1.05rem",
                textTransform: "none",
                borderRadius: 3,
                background: 
                  "linear-gradient(90deg, #00c853 0%, #1976d2 100%)",
                boxShadow: "0 12px 32px rgba(25, 118, 210, 0.3)",
                "&:hover": {
                  background: 
                    "linear-gradient(90deg, #00b248 0%, #1565c0 100%)",
                  boxShadow: "0 16px 40px rgba(25, 118, 210, 0.4)",
                  transform: "translateY(-2px)",
                },
                "&.Mui-disabled": {
                  background: "#cbd5e1",
                  transform: "none",
                },
              }}
            >
              {loading ? "Saving..." : "Save Job Application"}
            </Button>
          </Box>

          <Box textAlign="center" mt={4}>
            <Button
              variant="outlined"
              onClick={() => navigate("/dashboard")}
              disabled={loading}
              sx={{
                px: 4,
                py: 1.2,
                fontWeight: 600,
                borderColor: "#3b82f6",
                color: "#3b82f6",
                borderRadius: 3,
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#eff6ff",
                  borderColor: "#2563eb",
                },
              }}
            >
              ← Back to Dashboard
            </Button>
          </Box>
        </Paper>
      </Container>
    </>
  );
}

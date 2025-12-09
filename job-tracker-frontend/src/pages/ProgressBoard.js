import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import Navbar from "../components/Navbar";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Card,
  CardContent,
  Chip,
} from "@mui/material";

export default function ProgressBoard() {
  const [board, setBoard] = useState({
    Interested: [],
    Applied: [],
    Interview: [],
    Offer: [],
    Rejected: [],
  });

  const STATUSES = ["Interested", "Applied", "Interview", "Offer", "Rejected"];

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

  const fetchProgressBoard = async () => {
    try {
      const res = await api.get("applications/progress-board/");
      setBoard((prev) => ({
        ...prev,
        ...res.data,
      }));
    } catch (error) {
      console.error("Progress board error:", error);
    }
  };

  useEffect(() => {
    fetchProgressBoard();
  }, []);

  const updateStatus = async (jobId, newStatus) => {
    try {
      await api.patch(`applications/${jobId}/status/`, { status: newStatus });
      fetchProgressBoard();
    } catch (error) {
      console.error("Failed to update status:", error);
      alert("Error updating job status");
    }
  };

  const getNextStatus = (current) => {
    const index = STATUSES.indexOf(current);
    return index < STATUSES.length - 1 ? STATUSES[index + 1] : null;
  };

  const getStatusConfig = (status) => {
    const config = {
      Interested: { color: "#6366f1", bgColor: "#e0e7ff", label: "Interested" },
      Applied: { color: "#3b82f6", bgColor: "#dbeafe", label: "Applied" },
      Interview: { color: "#f59e0b", bgColor: "#fef3c7", label: "Interview" },
      Offer: { color: "#10b981", bgColor: "#dcfce7", label: "Offer" },
      Rejected: { color: "#ef4444", bgColor: "#fee2e2", label: "Rejected" },
    };
    return config[status] || config.Applied;
  };

  return (
    <>
      <Navbar />
      <Box sx={{ py: 6, px: { xs: 2, md: 4 } }}>
        <Box textAlign="center" mb={6}>
          <Typography
            variant="h2"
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
            Job Progress Board
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: "#64748b",
              fontWeight: 400,
              maxWidth: 600,
              mx: "auto",
            }}
          >
            Organize your applications from initial interest to final decision.
          </Typography>
        </Box>

        {/* 5 equal columns in one row at md+ using a 10-column grid */}
        <Grid container spacing={3} columns={{ xs: 12, md: 10 }}>
          {STATUSES.map((status) => {
            const statusConfig = getStatusConfig(status);
            return (
              <Grid
                item
                xs={12}
                md={2} // 10 / 2 = 5 columns in one row at md+
                key={status}
              >
                <Paper
                  elevation={8}
                  sx={{
                    p: { xs: 3, md: 3 },
                    borderRadius: 3,
                    height: "100%",
                    background:
                      "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
                    border: "1px solid #e0f2f1",
                    boxShadow:
                      "0 12px 32px rgba(33, 150, 243, 0.08), 0 8px 20px rgba(0, 200, 83, 0.06)",
                    transition: "all 0.3s ease",
                    display: "flex",
                    flexDirection: "column",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow:
                        "0 20px 48px rgba(33, 150, 243, 0.15)",
                    },
                  }}
                >
                  <Box sx={{ mb: 3, textAlign: "center" }}>
                    <Chip
                      label={status}
                      size="large"
                      sx={{
                        fontSize: "0.95rem",
                        fontWeight: 700,
                        height: 40,
                        backgroundColor: statusConfig.bgColor,
                        color: statusConfig.color,
                        px: 2.5,
                        mb: 1,
                      }}
                    />
                    <Typography
                      variant="subtitle1"
                      fontWeight={700}
                      sx={{ color: "#1e293b" }}
                    >
                      {board[status]?.length || 0} Applications
                    </Typography>
                  </Box>

                  <Box sx={{ maxHeight: 400, overflow: "auto", flex: 1 }}>
                    {board[status]?.length > 0 ? (
                      board[status].map((job) => {
                        const nextStatus = getNextStatus(job.status);
                        const jobConfig = getStatusConfig(job.status);

                        return (
                          <Card
                            key={job.id}
                            sx={{
                              mb: 2.5,
                              borderRadius: 2.5,
                              overflow: "hidden",
                              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.06)",
                              transition: "all 0.3s ease",
                              background:
                                "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
                              border: "1px solid #e2e8f0",
                              "&:hover": {
                                transform: "translateY(-2px)",
                                boxShadow:
                                  "0 12px 32px rgba(0, 0, 0, 0.12)",
                              },
                            }}
                          >
                            <CardContent sx={{ p: 2.5, pt: 3 }}>
                              <Box sx={{ mb: 1.5 }}>
                                <Typography
                                  variant="subtitle1"
                                  fontWeight={700}
                                  sx={{
                                    color: "#1e293b",
                                    mb: 0.5,
                                    lineHeight: 1.3,
                                  }}
                                >
                                  {job.position}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: "#1976d2",
                                    fontWeight: 600,
                                  }}
                                >
                                  {job.company}
                                </Typography>
                              </Box>

                              <Chip
                                label={jobConfig.label}
                                size="small"
                                sx={{
                                  mb: 1.5,
                                  backgroundColor: jobConfig.bgColor,
                                  color: jobConfig.color,
                                  fontWeight: 600,
                                }}
                              />

                              {nextStatus && (
                                <Button
                                  fullWidth
                                  variant="contained"
                                  size="small"
                                  onClick={() =>
                                    updateStatus(job.id, nextStatus)
                                  }
                                  sx={{
                                    py: 0.8,
                                    fontWeight: 600,
                                    fontSize: "0.8rem",
                                    textTransform: "none",
                                    borderRadius: 2,
                                    background:
                                      "linear-gradient(90deg, #00c853 0%, #1976d2 100%)",
                                    boxShadow:
                                      "0 4px 16px rgba(25, 118, 210, 0.25)",
                                    "&:hover": {
                                      background:
                                        "linear-gradient(90deg, #00b248 0%, #1565c0 100%)",
                                      boxShadow:
                                        "0 8px 24px rgba(25, 118, 210, 0.35)",
                                      transform: "translateY(-1px)",
                                    },
                                  }}
                                >
                                  → {nextStatus}
                                </Button>
                              )}
                            </CardContent>
                          </Card>
                        );
                      })
                    ) : (
                      <Box
                        sx={{
                          mt: 2,
                          p: 4,
                          textAlign: "center",
                          borderRadius: 2.5,
                          border: "2px dashed #cbd5e1",
                          backgroundColor: "#f8fafc",
                        }}
                      >
                        <Typography
                          variant="body1"
                          sx={{
                            color: "#94a3b8",
                            fontWeight: 500,
                            mb: 1,
                          }}
                        >
                          No jobs yet
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ color: "#64748b" }}
                        >
                          Jobs will appear here when they reach{" "}
                          {status.toLowerCase()}
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </>
  );
}

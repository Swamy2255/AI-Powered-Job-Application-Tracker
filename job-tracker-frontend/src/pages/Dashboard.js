import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import Navbar from "../components/Navbar";
import MentorChat from "../components/MentorChat";
import {
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Stack,
  Box,
  TextField,
  MenuItem,
  Grid,
  Paper,
  Collapse,
  Chip,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [recommendations, setRecommendations] = useState({});
  const [openRec, setOpenRec] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.margin = 0;
    document.body.style.height = "auto";
    document.body.style.background =
      "linear-gradient(135deg, #129f2cff 0%, #9ba9e9ff 50%, #e7eaf2ff 100%)";
    document.body.style.fontFamily = "'Poppins', sans-serif";

    return () => {
      document.body.style.background = "";
    };
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await api.get("applications/");
      setJobs(res.data);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      try {
        await api.delete(`applications/${id}/`);
        alert("Job deleted successfully!");
        fetchJobs();
      } catch (error) {
        console.error("Error deleting job:", error);
        alert("Failed to delete job.");
      }
    }
  };

  const fetchRecommendations = async (jobId) => {
    try {
      const res = await api.get(`mock/recommendations/${jobId}/`);
      setRecommendations((prev) => ({ ...prev, [jobId]: res.data }));
      setOpenRec((prev) => ({ ...prev, [jobId]: true }));
    } catch (error) {
      console.error("Recommendation error:", error);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.position.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || job.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getStatusChip = (status) => {
    switch (status) {
      case "Offer":
        return { bg: "#dcfce7", color: "#166534" };
      case "Interview":
        return { bg: "#fef3c7", color: "#a16207" };
      case "Applied":
        return { bg: "#dbeafe", color: "#1e40af" };
      case "Rejected":
      default:
        return { bg: "#fee2e2", color: "#991b1b" };
    }
  };

  return (
    <>
      <Navbar />
      <Container sx={{ mt: 4, mb: 6, py: 3 }}>
        <Paper
          elevation={12}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            background: "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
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
              Job Applications
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: "#64748b",
                fontWeight: 400,
                maxWidth: 520,
                mx: "auto",
              }}
            >
              Manage your applications and explore AI-powered recommendations
            </Typography>
          </Box>

          {/* Search + Filter + Add Button */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
              mb: 4,
              alignItems: { sm: "center" },
            }}
          >
            <TextField
              label="Search by Company or Position"
              variant="outlined"
              size="small"
              fullWidth
              value={search}
              onChange={(e) => setSearch(e.target.value)}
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
              select
              label="Filter by Status"
              variant="outlined"
              size="small"
              sx={{ width: { xs: "100%", sm: 240 } }}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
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
            >
              <MenuItem value="All">All Applications</MenuItem>
              <MenuItem value="Applied">Applied</MenuItem>
              <MenuItem value="Interview">Interview</MenuItem>
              <MenuItem value="Offer">Offer</MenuItem>
              <MenuItem value="Rejected">Rejected</MenuItem>
            </TextField>

            <Button
              variant="contained"
              onClick={() => navigate("/add-job")}
              sx={{
                flexShrink: 0,
                px: 4,
                py: 1.2,
                fontWeight: 700,
                fontSize: "0.95rem",
                textTransform: "none",
                borderRadius: 3,
                background: "linear-gradient(90deg, #00c853 0%, #1976d2 100%)",
                boxShadow: "0 8px 24px rgba(25, 118, 210, 0.3)",
                "&:hover": {
                  background: "linear-gradient(90deg, #00b248 0%, #1565c0 100%)",
                  boxShadow: "0 12px 32px rgba(25, 118, 210, 0.4)",
                  transform: "translateY(-1px)",
                },
              }}
            >
              + Add New Job
            </Button>
          </Box>

          {/* Main content: Left jobs, Right chat */}
          <Grid container spacing={3}>
            {/* Left: job cards */}
            <Grid item xs={12} md={8}>
              <Grid container spacing={3}>
                {filteredJobs.length > 0 ? (
                  filteredJobs.map((job) => {
                    const statusStyle = getStatusChip(job.status);

                    return (
                      <Grid item xs={12} key={job.id}>
                        <Card
                          sx={{
                            borderRadius: 3,
                            overflow: "hidden",
                            boxShadow:
                              "0 8px 32px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04)",
                            transition: "all 0.3s ease",
                            "&:hover": {
                              transform: "translateY(-4px)",
                              boxShadow:
                                "0 16px 48px rgba(33, 150, 243, 0.15)",
                            },
                            background:
                              "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
                            border: "1px solid #e2e8f0",
                          }}
                        >
                          <CardContent sx={{ p: 3 }}>
                            <Box sx={{ mb: 2 }}>
                              <Typography
                                variant="h5"
                                fontWeight={700}
                                sx={{ color: "#1e293b", mb: 0.5 }}
                              >
                                {job.company}
                              </Typography>
                              <Typography
                                variant="h6"
                                sx={{
                                  color: "#64748b",
                                  fontWeight: 500,
                                }}
                              >
                                {job.position}
                              </Typography>
                            </Box>

                            <Stack
                              direction="row"
                              spacing={1.5}
                              mb={2}
                              alignItems="center"
                            >
                              <Chip
                                label={job.status}
                                size="small"
                                sx={{
                                  px: 1.5,
                                  py: 0.5,
                                  borderRadius: 2,
                                  backgroundColor: statusStyle.bg,
                                  color: statusStyle.color,
                                  fontWeight: 600,
                                }}
                              />
                              <Box
                                sx={{
                                  px: 2,
                                  py: 0.75,
                                  borderRadius: 2,
                                  backgroundColor: "#f1f5f9",
                                }}
                              >
                                <Typography variant="caption" color="#64748b">
                                  {job.deadline || "No deadline"}
                                </Typography>
                              </Box>
                            </Stack>

                            <Stack direction="row" spacing={1} mb={2}>
                              <Button
                                size="small"
                                variant="outlined"
                                onClick={() => navigate(`/edit-job/${job.id}`)}
                                sx={{
                                  flex: 1,
                                  fontWeight: 600,
                                  borderColor: "#3b82f6",
                                  color: "#3b82f6",
                                  borderRadius: 2,
                                  py: 0.75,
                                  "&:hover": {
                                    backgroundColor: "#eff6ff",
                                    borderColor: "#2563eb",
                                  },
                                }}
                              >
                                Edit
                              </Button>
                              <Button
                                size="small"
                                variant="outlined"
                                onClick={() => handleDelete(job.id)}
                                sx={{
                                  flex: 1,
                                  fontWeight: 600,
                                  borderColor: "#ef4444",
                                  color: "#ef4444",
                                  borderRadius: 2,
                                  py: 0.75,
                                  "&:hover": {
                                    backgroundColor: "#fef2f2",
                                    borderColor: "#dc2626",
                                  },
                                }}
                              >
                                Delete
                              </Button>
                            </Stack>

                            <Button
                              fullWidth
                              variant="outlined"
                              onClick={() =>
                                setOpenRec((prev) => ({
                                  ...prev,
                                  [job.id]: !prev[job.id],
                                })) ||
                                (!openRec[job.id] && fetchRecommendations(job.id))
                              }
                              sx={{
                                fontWeight: 600,
                                borderColor: "#10b981",
                                color: "#10b981",
                                borderRadius: 2,
                                py: 0.75,
                                "&:hover": {
                                  backgroundColor: "#ecfdf5",
                                  borderColor: "#059669",
                                },
                              }}
                            >
                              {openRec[job.id] ? "Hide" : "Get"} Recommendations
                            </Button>

                            <Collapse
                              in={openRec[job.id]}
                              timeout="auto"
                              unmountOnExit
                            >
                              <Box
                                sx={{
                                  mt: 3,
                                  pt: 2,
                                  borderTop: "1px solid #e2e8f0",
                                }}
                              >
                                <Typography
                                  variant="subtitle1"
                                  fontWeight={700}
                                  sx={{ color: "#059669", mb: 2 }}
                                >
                                  Recommended Jobs
                                </Typography>
                                {recommendations[job.id] ? (
                                  recommendations[job.id].map((rec, idx) => (
                                    <Box
                                      key={idx}
                                      sx={{
                                        p: 2.5,
                                        borderRadius: 2.5,
                                        backgroundColor: "#f0fdf4",
                                        border: "1px solid #bbf7d0",
                                        mb: 1.5,
                                        transition: "all 0.2s ease",
                                        "&:hover": {
                                          backgroundColor: "#dcfce7",
                                          transform: "translateX(4px)",
                                        },
                                      }}
                                    >
                                      <Typography
                                        variant="body1"
                                        fontWeight={600}
                                        sx={{ color: "#166534", mb: 0.5 }}
                                      >
                                        {rec.position}
                                      </Typography>
                                      <Typography
                                        variant="body2"
                                        sx={{ color: "#047857", mb: 1 }}
                                      >
                                        {rec.company} • {rec.location}
                                      </Typography>
                                      <Typography
                                        variant="caption"
                                        sx={{
                                          color: "#059669",
                                          fontWeight: 500,
                                        }}
                                      >
                                        Skills:{" "}
                                        {rec.skills?.slice(0, 4).join(", ")}
                                      </Typography>
                                    </Box>
                                  ))
                                ) : (
                                  <Box
                                    sx={{
                                      p: 3,
                                      textAlign: "center",
                                      backgroundColor: "#f8fafc",
                                      borderRadius: 2,
                                      border: "1px dashed #cbd5e1",
                                    }}
                                  >
                                    <Typography
                                      variant="body2"
                                      color="#94a3b8"
                                    >
                                      Click to load personalized recommendations
                                    </Typography>
                                  </Box>
                                )}
                              </Box>
                            </Collapse>
                          </CardContent>
                        </Card>
                      </Grid>
                    );
                  })
                ) : (
                  <Grid item xs={12}>
                    <Box
                      sx={{
                        p: 8,
                        textAlign: "center",
                        borderRadius: 3,
                        border: "2px dashed #cbd5e1",
                        backgroundColor: "#f8fafc",
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{ color: "#94a3b8", mb: 1 }}
                      >
                        No job applications found
                      </Typography>
                      <Button
                        variant="contained"
                        onClick={() => navigate("/add-job")}
                        sx={{
                          background:
                            "linear-gradient(90deg, #00c853 0%, #1976d2 100%)",
                          "&:hover": {
                            background:
                              "linear-gradient(90deg, #00b248 0%, #1565c0 100%)",
                          },
                        }}
                      >
                        Add Your First Job
                      </Button>
                    </Box>
                  </Grid>
                )}
              </Grid>
            </Grid>

            {/* Right: Mentor Chat */}
            <Grid item xs={12} md={4}>
              <MentorChat />
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </>
  );
}

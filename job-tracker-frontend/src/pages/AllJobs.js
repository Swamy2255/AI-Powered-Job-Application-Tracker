import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import Navbar from "../components/Navbar";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Box,
  Paper,
  Chip,
  Select,
  FormControl,
  InputLabel,
  Button,
} from "@mui/material";

export default function AllJobs() {
  const [jobs, setJobs] = useState([]);
  const [filterCompany, setFilterCompany] = useState("All");
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 10;

  const fetchAllJobs = async () => {
    try {
      const res = await api.get("mock/all-tech-jobs/");
      setJobs(res.data);
    } catch (error) {
      console.error("Error loading jobs:", error);
    }
  };

  useEffect(() => {
    fetchAllJobs();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [filterCompany, search]);

  const filteredJobs = jobs.filter((job) => {
    const matchesCompany =
      filterCompany === "All" ||
      job.company.toLowerCase().includes(filterCompany.toLowerCase());

    const matchesSearch =
      job.position.toLowerCase().includes(search.toLowerCase()) ||
      job.skills.join(" ").toLowerCase().includes(search.toLowerCase());

    return matchesCompany && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / jobsPerPage));
  const indexOfLast = currentPage * jobsPerPage;
  const indexOfFirst = indexOfLast - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirst, indexOfLast);

  const nextPage = () =>
    setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev));

  const prevPage = () =>
    setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));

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
          <Box textAlign="center" mb={5}>
            <Typography
              variant="h3"
              fontWeight={800}
              sx={{
                background:
                  "linear-gradient(90deg, #1976d2 0%, #00c853 50%, #9c27b0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "-0.02em",
              }}
              gutterBottom
            >
              Job Opportunities
            </Typography>
            <Typography
              variant="h6"
              sx={{ color: "#64748b", maxWidth: 600, mx: "auto" }}
            >
              Discover openings from top tech companies and match your skills
              with the best roles.
            </Typography>
          </Box>

          {/* Filters */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
              mb: 4,
              alignItems: { sm: "center" },
            }}
          >
            <FormControl sx={{ width: { xs: "100%", sm: 280 } }} size="small">
              <InputLabel sx={{ color: "#64748b" }}>Filter by Company</InputLabel>
              <Select
                value={filterCompany}
                onChange={(e) => setFilterCompany(e.target.value)}
                label="Filter by Company"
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
                <MenuItem value="All">All Companies</MenuItem>
                <MenuItem value="Google">Google</MenuItem>
                <MenuItem value="Amazon">Amazon</MenuItem>
                <MenuItem value="Microsoft">Microsoft</MenuItem>
                <MenuItem value="IBM">IBM</MenuItem>
                <MenuItem value="Meta">Meta</MenuItem>
                <MenuItem value="Accenture">Accenture</MenuItem>
                <MenuItem value="PwC">PwC</MenuItem>
                <MenuItem value="Deloitte">Deloitte</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="Search by Role or Skills"
              variant="outlined"
              size="small"
              fullWidth
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{
                borderRadius: 3,
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "#f8fafc",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#bfdbfe",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#60a5fa",
                },
                "& .MuiInputLabel-root": {
                  color: "#64748b",
                },
              }}
            />
          </Box>

          {/* Job Cards */}
          <Grid container spacing={3}>
            {currentJobs.length > 0 ? (
              currentJobs.map((job, idx) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={idx}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      background:
                        "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
                      border: "1px solid #e2e8f0",
                      transition: "0.3s",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow:
                          "0 20px 48px rgba(33, 150, 243, 0.15), 0 12px 32px rgba(0,200,83,0.1)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3, pb: 3 }}>
                      <Typography
                        variant="h6"
                        fontWeight={700}
                        sx={{ color: "#0f172a", mb: 0.5 }}
                      >
                        {job.position}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        sx={{ color: "#1976d2", fontWeight: 600 }}
                      >
                        {job.company}
                      </Typography>

                      <Typography
                        sx={{ mt: 1, color: "#475569", fontSize: 14 }}
                      >
                        📍 {job.location}
                      </Typography>

                      <Box
                        sx={{
                          mt: 1.5,
                          display: "flex",
                          flexWrap: "wrap",
                          gap: 0.5,
                        }}
                      >
                        {job.skills.slice(0, 4).map((s, i) => (
                          <Chip
                            key={i}
                            label={s}
                            size="small"
                            sx={{
                              fontSize: 11,
                              backgroundColor: "#e0f2fe",
                              color: "#1d4ed8",
                              fontWeight: 500,
                            }}
                          />
                        ))}
                        {job.skills.length > 4 && (
                          <Chip
                            label={`+${job.skills.length - 4} more`}
                            size="small"
                            sx={{
                              fontSize: 11,
                              backgroundColor: "#e5e7eb",
                              color: "#4b5563",
                            }}
                          />
                        )}
                      </Box>

                      <Box
                        sx={{
                          mt: 2,
                          p: 1.5,
                          backgroundColor: "#ecfdf5",
                          borderRadius: 2,
                          textAlign: "center",
                          border: "1px solid #bbf7d0",
                        }}
                      >
                        <Typography
                          fontWeight={700}
                          sx={{ color: "#166534", fontSize: 14 }}
                        >
                          💰 {job.salary_range}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))
            ) : (
              <Grid item xs={12} textAlign="center">
                <Box
                  sx={{
                    p: 8,
                    borderRadius: 3,
                    border: "2px dashed #cbd5e1",
                    backgroundColor: "#f8fafc",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ color: "#94a3b8", mb: 1 }}
                  >
                    No jobs match your criteria
                  </Typography>
                  <Typography sx={{ color: "#64748b" }}>
                    Try adjusting your company filter or search keywords.
                  </Typography>
                </Box>
              </Grid>
            )}
          </Grid>

          {/* Pagination Controls */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mt: 4,
              gap: 2,
              alignItems: "center",
            }}
          >
            <Button
              variant="outlined"
              disabled={currentPage === 1}
              onClick={prevPage}
              sx={{
                textTransform: "none",
                borderRadius: 3,
                borderColor: "#cbd5e1",
                color: "#475569",
                "&:hover": {
                  borderColor: "#94a3b8",
                  backgroundColor: "#eff6ff",
                },
              }}
            >
              ← Previous
            </Button>

            <Typography
              sx={{
                my: "auto",
                color: "#64748b",
                fontWeight: 500,
                fontSize: 14,
              }}
            >
              Page {currentPage} of {totalPages}
            </Typography>

            <Button
              variant="outlined"
              disabled={currentPage === totalPages}
              onClick={nextPage}
              sx={{
                textTransform: "none",
                borderRadius: 3,
                borderColor: "#cbd5e1",
                color: "#475569",
                "&:hover": {
                  borderColor: "#94a3b8",
                  backgroundColor: "#eff6ff",
                },
              }}
            >
              Next →
            </Button>
          </Box>
        </Paper>
      </Container>
    </>
  );
}

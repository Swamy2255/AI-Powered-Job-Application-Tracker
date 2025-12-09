import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import {
  Container,
  Typography,
  Paper,
  Box,
  CircularProgress,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import Navbar from "../components/Navbar";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  FunnelChart,
  Funnel,
  LabelList,
} from "recharts";

export default function Analytics() {
  const [statusData, setStatusData] = useState([]);
  const [totalJobs, setTotalJobs] = useState(0);
  const [recommendationData, setRecommendationData] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [timelineData, setTimelineData] = useState([]);
  const [companyData, setCompanyData] = useState([]);
  const [skillsData, setSkillsData] = useState([]);
  const [funnelData, setFunnelData] = useState([]);

  useEffect(() => {
    document.body.style.margin = 0;
    document.body.style.minHeight = "100vh";
    document.body.style.background =
      "linear-gradient(135deg, #129f2cff 0%, #9ba9e9ff 50%, #e7eaf2ff 100%)";
    return () => {
      document.body.style.background = "";
    };
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await api.get("analytics/");
      setStatusData(res.data.status_breakdown || []);
      setTotalJobs(res.data.total_applications);

      const apps = await api.get("applications/");
      setJobs(apps.data);

      const recCounts = [];
      for (let job of apps.data) {
        try {
          const rec = await api.get(`mock/recommendations/${job.id}/`);
          recCounts.push({ job: job.position, count: rec.data.length });
        } catch {
          recCounts.push({ job: job.position, count: 0 });
        }
      }
      setRecommendationData(recCounts);

      generateExtendedAnalytics(apps.data);
    } catch (error) {
      console.error("Analytics error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  function generateExtendedAnalytics(jobsList) {
    const timeline = {};
    jobsList.forEach((job) => {
      const d = new Date(job.created_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      timeline[d] = (timeline[d] || 0) + 1;
    });
    setTimelineData(
      Object.entries(timeline).map(([date, count]) => ({ date, count }))
    );

    const company = {};
    jobsList.forEach((job) => {
      company[job.company] = (company[job.company] || 0) + 1;
    });
    setCompanyData(
      Object.entries(company).map(([company, count]) => ({ company, count }))
    );

    const skillsMap = {};
    jobsList.forEach((job) => {
      (job.skills || []).forEach((skill) => {
        skillsMap[skill] = (skillsMap[skill] || 0) + 1;
      });
    });
    const skillArr = Object.entries(skillsMap)
      .map(([skill, count]) => ({ skill, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    setSkillsData(skillArr);

    const applied = jobsList.length;
    const interview = jobsList.filter((j) => j.status === "Interview").length;
    const offer = jobsList.filter((j) => j.status === "Offer").length;

    setFunnelData([
      { stage: "Applied", value: applied },
      { stage: "Interview", value: interview },
      { stage: "Offer Received", value: offer },
    ]);
  }

  const COLORS = ["#00c853", "#1976d2", "#ffb300", "#ef4444"];

  return (
    <>
      <Navbar />
      <Container maxWidth="xl" sx={{ mt: 4, mb: 6, py: 3 }}>
        <Paper
          elevation={12}
          sx={{
            p: { xs: 4, md: 6 },
            borderRadius: 4,
            background: "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
            border: "1px solid #e0f2f1",
            boxShadow:
              "0 20px 40px rgba(33, 150, 243, 0.12), 0 12px 24px rgba(0, 200, 83, 0.08)",
          }}
        >
          <Box textAlign="center" mb={6}>
            <Typography
              variant="h2"
              fontWeight={800}
              sx={{
                background:
                  "linear-gradient(90deg, #1976d2 0%, #00c853 50%, #9c27b0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Analytics Dashboard
            </Typography>
            <Typography sx={{ color: "#64748b", mt: 2 }}>
              Track applications, insights, recommendations, and trends.
            </Typography>
          </Box>

          {loading ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: 300,
                flexDirection: "column",
              }}
            >
              <CircularProgress sx={{ color: "#1976d2" }} size={60} />
              <Typography sx={{ mt: 2, color: "#64748b" }}>
                Loading analytics...
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={4}>
              <Grid item xs={12} md={4}>
                <Card
                  sx={{
                    p: 4,
                    borderRadius: 3,
                    background:
                      "linear-gradient(145deg, #ffffff 0%, #e0f2f1 100%)",
                    boxShadow:
                      "0 10px 30px rgba(25, 118, 210, 0.12), 0 4px 16px rgba(0,200,83,0.08)",
                  }}
                >
                  <CardContent sx={{ textAlign: "center" }}>
                    <Typography
                      variant="h3"
                      fontWeight={800}
                      sx={{ color: "#1976d2", mb: 1 }}
                    >
                      {totalJobs}
                    </Typography>
                    <Typography sx={{ color: "#64748b" }}>
                      Total Applications
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={8}>
                <Card sx={{ p: 4, borderRadius: 3 }}>
                  <Typography
                    textAlign="center"
                    fontWeight={600}
                    mb={2}
                    sx={{ color: "#1e293b" }}
                  >
                    Application Status Breakdown
                  </Typography>
                  <Box sx={{ height: 260 }}>
                    <ResponsiveContainer>
                      <PieChart>
                        <Pie
                          data={statusData}
                          dataKey="total"
                          nameKey="status"
                          cx="50%"
                          cy="50%"
                          outerRadius={90}
                          label
                        >
                          {statusData.map((entry, index) => (
                            <Cell
                              key={index}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1e293b",
                            color: "#fff",
                            borderRadius: 8,
                            border: "none",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </Box>
                </Card>
              </Grid>

              <Grid item xs={12}>
                <Card sx={{ p: 4, borderRadius: 3 }}>
                  <Typography
                    textAlign="center"
                    fontWeight={600}
                    mb={2}
                    sx={{ color: "#1e293b" }}
                  >
                    Applications Over Time
                  </Typography>
                  <Box sx={{ height: 350 }}>
                    <ResponsiveContainer>
                      <LineChart data={timelineData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="date" stroke="#64748b" />
                        <YAxis stroke="#64748b" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1e293b",
                            color: "#fff",
                            borderRadius: 8,
                            border: "none",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="count"
                          stroke="#00c853"
                          strokeWidth={3}
                          dot={{ r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </Box>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card sx={{ p: 4, borderRadius: 3 }}>
                  <Typography
                    textAlign="center"
                    fontWeight={600}
                    mb={2}
                    sx={{ color: "#1e293b" }}
                  >
                    Applications by Company
                  </Typography>
                  <Box sx={{ height: 300 }}>
                    <ResponsiveContainer>
                      <PieChart>
                        <Pie
                          data={companyData}
                          dataKey="count"
                          nameKey="company"
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          innerRadius={50}
                          label
                        >
                          {companyData.map((entry, i) => (
                            <Cell
                              key={i}
                              fill={COLORS[i % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1e293b",
                            color: "#fff",
                            borderRadius: 8,
                            border: "none",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </Box>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card sx={{ p: 4, borderRadius: 3 }}>
                  <Typography
                    textAlign="center"
                    fontWeight={600}
                    mb={2}
                    sx={{ color: "#1e293b" }}
                  >
                    Top Skills Across Applications
                  </Typography>
                  <Box sx={{ height: 300 }}>
                    <ResponsiveContainer>
                      <BarChart data={skillsData}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="#e5e7eb"
                        />
                        <XAxis
                          dataKey="skill"
                          stroke="#64748b"
                          angle={-30}
                          textAnchor="end"
                          height={60}
                        />
                        <YAxis stroke="#64748b" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1e293b",
                            color: "#fff",
                            borderRadius: 8,
                            border: "none",
                          }}
                        />
                        <Bar
                          dataKey="count"
                          fill="#1976d2"
                          radius={[6, 6, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                </Card>
              </Grid>

              <Grid item xs={12}>
                <Card sx={{ p: 4, borderRadius: 3 }}>
                  <Typography
                    textAlign="center"
                    fontWeight={600}
                    mb={2}
                    sx={{ color: "#1e293b" }}
                  >
                    Interview Funnel
                  </Typography>
                  <Box sx={{ height: 350 }}>
                    <ResponsiveContainer>
                      <FunnelChart>
                        <Funnel dataKey="value" data={funnelData}>
                          <LabelList dataKey="stage" position="right" />
                        </Funnel>
                      </FunnelChart>
                    </ResponsiveContainer>
                  </Box>
                </Card>
              </Grid>
            </Grid>
          )}
        </Paper>
      </Container>
    </>
  );
}

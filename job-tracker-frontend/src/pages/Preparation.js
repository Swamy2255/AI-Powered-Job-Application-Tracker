import React, { useEffect, useState, useRef } from "react";
import api from "../api/axiosConfig";
import Navbar from "../components/Navbar";
import {
  Container,
  Typography,
  Paper,
  Box,
  TextField,
  MenuItem,
  Button,
  CircularProgress,
} from "@mui/material";

export default function Preparation() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState("");
  const [chat, setChat] = useState([]);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const chatBottomRef = useRef(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      if (chatBottomRef.current) {
        chatBottomRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 200);
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  useEffect(() => {
    document.body.style.margin = 0;
    document.body.style.minHeight = "100vh";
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
    } catch (e) {
      console.error("Failed to fetch jobs", e);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const addBotMessage = (message) => {
    setChat((prev) => [...prev, { sender: "bot", text: message }]);
  };

  const addUserMessage = (message) => {
    setChat((prev) => [...prev, { sender: "user", text: message }]);
  };

  const startInterview = async () => {
    if (!selectedJob) return alert("Select a job first!");

    setChat([]);
    setLoading(true);

    try {
      const token = localStorage.getItem("access");
      const res = await api.post(
        "mock-interview/",
        { job_id: selectedJob },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      addBotMessage(res.data.question || "I couldn't generate a question.");
    } catch (err) {
      addBotMessage("❌ Failed to start interview.");
    } finally {
      setLoading(false);
    }
  };

const submitAnswer = async () => {
  if (!answer.trim()) return;

  const userMsg = answer.trim();
  addUserMessage(userMsg);
  setAnswer("");
  setLoading(true);

  try {
    const token = localStorage.getItem("access");
    const res = await api.post(
      "mock-interview/",
      { job_id: selectedJob, answer: userMsg },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    // Feedback
    addBotMessage(
      `📝 Feedback: ${res.data.evaluation || "No feedback."}\n\n⭐ Score: ${
        res.data.score ?? "-"
      }/10`
    );

    // ⭐ NEW — SHOW THE BEST POSSIBLE ANSWER
    if (res.data.best_answer) {
      addBotMessage(
        `💡 **Best Possible Answer:**\n${res.data.best_answer}`
      );
    }

    // Next question
    if (res.data.next_question) {
      addBotMessage(res.data.next_question);
    }

  } catch (err) {
    addBotMessage("❌ I couldn't evaluate your answer.");
  } finally {
    setLoading(false);
  }
};


  return (
    <>
      <Navbar />
      <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
        <Paper
          elevation={16}
          sx={{
            p: { xs: 3, md: 4 },
            borderRadius: 4,
            background:
              "radial-gradient(circle at top, #1e293b 0%, #020617 55%, #020617 100%)",
            color: "white",
            border: "1px solid rgba(148, 163, 184, 0.4)",
            boxShadow:
              "0 30px 80px rgba(15, 23, 42, 0.8), 0 0 0 1px rgba(15, 23, 42, 0.6)",
          }}
        >
          <Box textAlign="center" mb={3}>
            <Typography
              variant="h4"
              fontWeight={800}
              sx={{
                background:
                  "linear-gradient(90deg, #38bdf8 0%, #22c55e 40%, #a855f7 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "-0.03em",
                mb: 1,
              }}
            >
              AI Interview Preparation
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#9ca3af",
                maxWidth: 520,
                mx: "auto",
              }}
            >
              Select a job and practice mock interview questions with instant
              feedback and scores to sharpen your responses.
            </Typography>
          </Box>

          {/* Job Selection */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
              mb: 3,
              alignItems: { sm: "center" },
            }}
          >
            <TextField
              select
              fullWidth
              label="Select Job"
              variant="outlined"
              value={selectedJob}
              onChange={(e) => setSelectedJob(e.target.value)}
              InputProps={{
                sx: {
                  borderRadius: 3,
                  backgroundColor: "#020617",
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#4b5563",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#60a5fa",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#22c55e",
                  },
                  color: "#e5e7eb",
                },
              }}
              InputLabelProps={{ sx: { color: "#9ca3af" } }}
            >
              {jobs.map((job) => (
                <MenuItem value={job.id} key={job.id}>
                  {job.position} @ {job.company}
                </MenuItem>
              ))}
            </TextField>

            <Button
              variant="contained"
              disabled={!selectedJob || loading}
              onClick={startInterview}
              sx={{
                flexShrink: 0,
                px: 4,
                py: 1.3,
                fontWeight: 700,
                textTransform: "none",
                borderRadius: 3,
                background:
                  "linear-gradient(90deg, #22c55e 0%, #38bdf8 50%, #6366f1 100%)",
                boxShadow: "0 10px 30px rgba(56, 189, 248, 0.4)",
                "&:hover": {
                  background:
                    "linear-gradient(90deg, #16a34a 0%, #0ea5e9 50%, #4f46e5 100%)",
                  boxShadow: "0 14px 40px rgba(59, 130, 246, 0.6)",
                  transform: "translateY(-1px)",
                },
              }}
            >
              {chat.length > 0 ? "Restart Interview" : "Start Interview"}
            </Button>
          </Box>

          {/* Chat Window */}
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              background:
                "linear-gradient(145deg, rgba(15,23,42,0.95), rgba(15,23,42,0.98))",
              height: 380,
              overflowY: "auto",
              mb: 3,
              border: "1px solid rgba(55, 65, 81, 0.9)",
              boxShadow: "inset 0 0 0 1px rgba(15,23,42,0.8)",
            }}
          >
            {chat.length === 0 && !loading && (
              <Box
                sx={{
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  gap: 1,
                }}
              >
                <Typography sx={{ color: "#6b7280", fontSize: 14 }}>
                  Start an interview to see questions and feedback here.
                </Typography>
              </Box>
            )}

            {chat.map((msg, index) => (
              <Box
                key={index}
                sx={{
                  mb: 2,
                  display: "flex",
                  justifyContent:
                    msg.sender === "user" ? "flex-end" : "flex-start",
                }}
              >
                <Box
                  sx={{
                    p: 1.5,
                    px: 2,
                    maxWidth: "80%",
                    borderRadius:
                      msg.sender === "user"
                        ? "18px 18px 4px 18px"
                        : "18px 18px 18px 4px",
                    whiteSpace: "pre-wrap",
                    background:
                      msg.sender === "user"
                        ? "linear-gradient(135deg, #0ea5e9, #22c55e)"
                        : "rgba(31, 41, 55, 0.95)",
                    color: "#f9fafb",
                    fontSize: 14,
                    boxShadow:
                      msg.sender === "user"
                        ? "0 8px 20px rgba(34, 197, 94, 0.35)"
                        : "0 6px 16px rgba(15, 23, 42, 0.8)",
                  }}
                >
                  {msg.text}
                </Box>
              </Box>
            ))}

            {loading && (
              <Box
                sx={{
                  mt: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  color: "#22c55e",
                  fontSize: 13,
                }}
              >
                <CircularProgress
                  size={16}
                  thickness={5}
                  sx={{ color: "#22c55e" }}
                />
                <span>AI is thinking...</span>
              </Box>
            )}

            <div ref={chatBottomRef} />
          </Paper>

          {/* Answer Box */}
          {chat.length > 0 && (
            <>
              <TextField
                fullWidth
                multiline
                rows={3}
                placeholder="Type your answer here..."
                variant="outlined"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                InputProps={{
                  sx: {
                    borderRadius: 3,
                    backgroundColor: "#020617",
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#4b5563",
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#60a5fa",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#22c55e",
                    },
                    color: "#e5e7eb",
                  },
                }}
                InputLabelProps={{ sx: { color: "#9ca3af" } }}
                sx={{ mb: 2 }}
              />

              <Box textAlign="right">
                <Button
                  variant="contained"
                  disabled={loading}
                  onClick={submitAnswer}
                  sx={{
                    px: 4,
                    py: 1.3,
                    fontWeight: 700,
                    textTransform: "none",
                    borderRadius: 3,
                    background:
                      "linear-gradient(90deg, #0ea5e9 0%, #22c55e 50%, #4f46e5 100%)",
                    boxShadow: "0 10px 30px rgba(59,130,246,0.5)",
                    "&:hover": {
                      background:
                        "linear-gradient(90deg, #0284c7 0%, #16a34a 50%, #4338ca 100%)",
                      boxShadow: "0 14px 40px rgba(37,99,235,0.7)",
                      transform: "translateY(-1px)",
                    },
                  }}
                >
                  Submit Answer
                </Button>
              </Box>
            </>
          )}
        </Paper>
      </Container>
    </>
  );
}

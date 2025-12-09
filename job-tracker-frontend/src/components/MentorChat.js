import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  IconButton,
  Paper,
  Stack,
  CircularProgress,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import api from "../api/axiosConfig";

export default function MentorChat() {
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi! I’m your AI career mentor. Ask me about interviews, resumes, or job suggestions.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatRef = useRef(null);

  const scrollToBottom = () => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { from: "user", text: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await api.post("mentor-chat/", { message: userMsg.text });
      const botReply =
        res.data.reply || "I’m sorry, I could not generate a response.";
      setMessages((prev) => [...prev, { from: "bot", text: botReply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: "There was an error contacting the mentor. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <Paper
      elevation={10}
      sx={{
        p: 2.5,
        borderRadius: 4,
        background:
          "linear-gradient(145deg, #213057ff 0%, #363843ff 45%, #020617 100%)",
        color: "white",
        maxHeight: 440,
        minHeight: 360,
        display: "flex",
        flexDirection: "column",
        border: "1px solid rgba(148, 163, 184, 0.4)",
        boxShadow:
          "0 18px 40px rgba(15, 23, 42, 0.85), 0 0 0 1px rgba(15, 23, 42, 0.8)",
      }}
    >
      <Box sx={{ mb: 1.5 }}>
        <Typography
          variant="subtitle2"
          sx={{ color: "#a5b4fc", fontWeight: 600, letterSpacing: "0.08em" }}
        >
          MENTOR ASSIST
        </Typography>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            background:
              "linear-gradient(90deg, #38bdf8 0%, #22c55e 50%, #a855f7 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "-0.02em",
          }}
        >
          Interview Mentor Chatbot
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: "#9ca3af", mt: 0.5, fontSize: 12.5 }}
        >
          Get tips on interviews, answers, and career direction in real time.
        </Typography>
      </Box>

      {/* Messages */}
      <Box
        ref={chatRef}
        sx={{
          flex: 1,
          overflowY: "auto",
          mb: 1.5,
          pr: 0.5,
          pt: 1,
        }}
      >
        {messages.map((msg, idx) => (
          <Box
            key={idx}
            sx={{
              display: "flex",
              justifyContent:
                msg.from === "user" ? "flex-end" : "flex-start",
              mb: 1.2,
            }}
          >
            <Box
              sx={{
                p: 1.1,
                px: 1.6,
                maxWidth: "80%",
                borderRadius:
                  msg.from === "user"
                    ? "16px 16px 4px 16px"
                    : "16px 16px 16px 4px",
                whiteSpace: "pre-wrap",
                fontSize: 13.5,
                lineHeight: 1.4,
                background:
                  msg.from === "user"
                    ? "linear-gradient(135deg, #0ea5e9, #22c55e)"
                    : "rgba(31, 41, 55, 0.95)",
                color: "#f9fafb",
                boxShadow:
                  msg.from === "user"
                    ? "0 6px 16px rgba(34, 197, 94, 0.35)"
                    : "0 4px 12px rgba(15, 23, 42, 0.85)",
              }}
            >
              {msg.text}
            </Box>
          </Box>
        ))}

        {loading && (
          <Box
            sx={{
              mt: 0.5,
              display: "flex",
              alignItems: "center",
              gap: 1,
              color: "#22c55e",
              fontSize: 12.5,
            }}
          >
            <CircularProgress
              size={14}
              thickness={5}
              sx={{ color: "#22c55e" }}
            />
            <span>Mentor is typing...</span>
          </Box>
        )}
      </Box>

      {/* Input */}
      <Stack direction="row" spacing={1} alignItems="center" mt={1}>
        <TextField
          fullWidth
          variant="outlined"
          size="small"
          placeholder="Ask about interview prep, resume, or job roles..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          InputProps={{
            sx: {
              backgroundColor: "#020617",
              borderRadius: 3,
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
              fontSize: 13.5,
            },
          }}
          InputLabelProps={{ sx: { color: "#9ca3af" } }}
        />
        <IconButton
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          sx={{
            color: "#22c55e",
            background:
              "radial-gradient(circle at 30% 0, #4ade80 0%, #16a34a 35%, #15803d 100%)",
            "&:hover": {
              background:
                "radial-gradient(circle at 30% 0, #22c55e 0%, #16a34a 35%, #166534 100%)",
            },
            boxShadow: "0 6px 16px rgba(34, 197, 94, 0.45)",
          }}
        >
          <SendIcon fontSize="small" />
        </IconButton>
      </Stack>
    </Paper>
  );
}

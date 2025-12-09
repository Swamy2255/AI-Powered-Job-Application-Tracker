import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddJob from "./pages/AddJob";
import Analytics from "./pages/Analytics";
import EditJob from "./pages/EditJob";
import ProtectedRoute from "./components/ProtectedRoute";
import AllJobs from "./pages/AllJobs";
import ProgressBoard from "./pages/ProgressBoard";
import Preparation from "./pages/Preparation";





function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/all-jobs" element={<AllJobs />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/add-job" element={<ProtectedRoute><AddJob /></ProtectedRoute>} />
        <Route path="/preparation" element={<ProtectedRoute><Preparation /></ProtectedRoute>} />
        <Route path="/progress-board" element={<ProgressBoard />} />
        <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        <Route
  path="/edit-job/:id"
  element={<ProtectedRoute><EditJob /></ProtectedRoute>}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

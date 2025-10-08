import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import TeamManagement from "./components/TeamManagement";
import TalentProfiles from "./components/TalentProfiles";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="talent-profile" element={<TalentProfiles />} />
          <Route path="team-management" element={<TeamManagement />} />
        </Route>
      </Routes>
      <ToastContainer />
    </Router>
  );
}

export default App;

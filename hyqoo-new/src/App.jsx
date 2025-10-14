import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import TeamManagement from "./components/TeamManagement";
import TalentProfiles from "./components/TalentProfiles";
import AddProfile from "./components/AddProfile";
import Blogs from "./components/Blogs";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="team-management" element={<TeamManagement />} />
          <Route path="talent-profile" element={<TalentProfiles />} />
          <Route path="talent-profile/create" element={<AddProfile />} />
          <Route
            path="/dashboard/talent-profile/update/:id"
            element={<AddProfile />}
          />
          <Route
            path="/dashboard/talent-profile/view/:id"
            element={<AddProfile />}
          />
          <Route path="blogs" element={<Blogs />} />
        </Route>
      </Routes>

      <ToastContainer />
    </Router>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import "./App.css";

import DashboardLayout from "./components/DashboardLayout";
import ProjectsPage from "./pages/ProjectsPage";
import GlobalDefinitionsPage from "./pages/GlobalDefinitionsPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<DashboardLayout />}>
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/global" element={<GlobalDefinitionsPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Login from "./components/Login";
// import Dashboard from "./components/Dashboard";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import TeamManagement from "./components/TeamManagement";
// import TalentProfiles from "./components/TalentProfiles";
// import AddProfile from "./components/AddProfile";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Login />} />

//         <Route path="/dashboard" element={<Dashboard />}>
//           <Route path="talent-profile" element={<TalentProfiles />} />
//           <Route path="team-management" element={<TeamManagement />} />
//           <Route path="create" element={<AddProfile />} />
//         </Route>
//       </Routes>
//       <ToastContainer />
//     </Router>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import TeamManagement from "./components/TeamManagement";
import TalentProfiles from "./components/TalentProfiles";
import AddProfile from "./components/AddProfile";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="team-management" element={<TeamManagement />} />
          <Route path="talent-profile" element={<TalentProfiles />} />
          <Route path="talent-profile/create" element={<AddProfile />} />
        </Route>
      </Routes>

      <ToastContainer />
    </Router>
  );
}

export default App;


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";

import Home from "./pages/Home";
import WhyHyqoo from "./pages/WhyHyqoo";
import FindJobs from "./pages/FindJobs";
import AboutUs from "./pages/About";
import Community from "./pages/ommunity";
import Resources from "./pages/Resources";

function App() {
  return (
    <Router>
      <Header />

      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/why-hyqoo" element={<WhyHyqoo />} />
          <Route path="/find-jobs" element={<FindJobs />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/community" element={<Community />} />
          <Route path="/resources" element={<Resources />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

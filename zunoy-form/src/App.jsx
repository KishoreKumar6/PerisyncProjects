import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FormsDashboard from "./components/FormsDashboard";
import ViewPage from "./pages/ViewPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SubmissionView from "./pages/SubmissionView";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FormsDashboard />} />
        <Route path="/view/:id" element={<ViewPage />} />
        <Route path="/submission/view/:id" element={<SubmissionView />} />
      </Routes>
      <ToastContainer />
    </Router>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FormsDashboard from "./components/FormsDashboard";
import ViewPage from "./pages/ViewPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FormsDashboard />} />
        <Route path="/view/:id" element={<ViewPage />} />
      </Routes>
    </Router>
  );
}

export default App;

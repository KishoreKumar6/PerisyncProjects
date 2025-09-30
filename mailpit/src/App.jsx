import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import MessageDetail from "./components/MessageDetail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Header />} />
        <Route path="/messages/:id" element={<MessageDetail />} />
      </Routes>
    </Router>
  );
}

export default App;

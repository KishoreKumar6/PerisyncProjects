import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Makeup from "./pages/Makeup";
import SkinCare from "./pages/SkinCare";
import HairCare from "./pages/HairCare";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Shop />} />
        <Route path="/makeup" element={<Makeup />} />
        <Route path="/skincare" element={<SkinCare />} />
        <Route path="/haircare" element={<HairCare />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;


import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import PlantEquipment from "./pages/PlantEquipment";
import Contact from "./pages/Contact";
import RoadConstruction from "./pages/RoadConstruction";
import WaterSewerage from "./pages/WaterSewerage";
import BuildingStructures from "./pages/BuildingStructures";
import Careers from "./pages/Careers";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/equipment" element={<PlantEquipment />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services/roads" element={<RoadConstruction />} />
            <Route path="/services/water" element={<WaterSewerage />} />
            <Route path="/services/building" element={<BuildingStructures />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;


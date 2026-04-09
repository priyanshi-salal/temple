import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Jageshwar from "./pages/Jageshwar";
import Chitai from "./pages/Chitai";
import KasarDevi from "./pages/KasarDevi";
import NandaDevi from "./pages/NandaDevi";
import BanarDevi from "./pages/BanarDevi";
import DolAshram from "./pages/DolAshram";
import KatarmalSunTemple from "./pages/KatarmalSunTemple";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <div className="layout">
        <Sidebar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/jageshwar" element={<Jageshwar />} />
          <Route path="/chitai" element={<Chitai />} />
          <Route path="/kasardevi" element={<KasarDevi />} />
          <Route path="/nandadevi" element={<NandaDevi />} />
          <Route path="/banardevi" element={<BanarDevi />} />
          <Route path="/dolashram" element={<DolAshram />} />
          <Route path="/katarmalsuntemple" element={<KatarmalSunTemple />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
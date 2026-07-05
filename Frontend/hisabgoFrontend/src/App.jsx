import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/landing";

import { Home } from "lucide-react";
import FeaturesSection from "./components/FeatureSection";
import ProblemSection from "./components/problemSection";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
      <FeaturesSection />
      <ProblemSection />
    </>
  );
}

export default App;

import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Programs from "./pages/Programs";
import ScrollToTop from "./components/ScrollToTop";
import ProgramDetail from "./pages/ProgramDetail";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/program" element={<Programs />} />
          <Route path="/program/:slug" element={<ProgramDetail />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

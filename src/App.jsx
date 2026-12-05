import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Programs from "./pages/Programs";
import ScrollToTop from "./components/ScrollToTop";
import Register from "./pages/Register";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/program" element={<Programs />} />
          <Route path="/daftar" element={<Register />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Programs from "./pages/Programs";

export default function App() {
  return (
    <>
      {/* navigasi sementara — diganti komponen Navbar di langkah berikutnya */}
      <nav style={{ display: "flex", gap: 16, padding: 16 }}>
        <Link to="/">Beranda</Link>
        <Link to="/program">Program Belajar</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/program" element={<Programs />} />
      </Routes>
    </>
  );
}

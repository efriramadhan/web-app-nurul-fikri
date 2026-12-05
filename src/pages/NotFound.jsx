import { Link } from "react-router-dom";
import "./ProgramDetail.css";

export default function NotFound() {
  return (
    <div className="container notfound">
      <h1>Halaman tidak ditemukan</h1>
      <p>Alamat yang kamu buka tidak tersedia.</p>
      <Link to="/" className="btn btn--primary">
        Kembali ke beranda
      </Link>
    </div>
  );
}

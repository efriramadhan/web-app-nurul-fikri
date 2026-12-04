import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <h3 className="footer__brand">Bimbel Nurul Fikri</h3>
            <p className="footer__tagline">
              Mendampingi langkah belajar,
              <br />
              membuka jalan menuju masa depan.
            </p>
          </div>

          <div>
            <h4 className="footer__title">Jelajahi NF</h4>
            <ul className="footer__list">
              <li>
                <Link to="/">Beranda</Link>
              </li>
              <li>
                <Link to="/program">Program Belajar</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer__title">Butuh bantuan?</h4>
            <ul className="footer__list">
              <li>Konsultasi program</li>
              <li>Lokasi belajar</li>
              <li>bimbelnurulfikri.id</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 Bimbel Nurul Fikri</span>
          <span>Kebijakan privasi · Syarat &amp; ketentuan</span>
        </div>
      </div>
    </footer>
  );
}

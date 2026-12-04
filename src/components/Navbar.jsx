import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/logo-nf.png";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo">
          <img src={logo} alt="Bimbel Nurul Fikri" />
        </Link>

        <nav className="navbar__menu">
          <NavLink to="/" end>
            Beranda
          </NavLink>
          <NavLink to="/program">Program Belajar</NavLink>
        </nav>

        <Link to="/program" className="btn btn--primary navbar__cta">
          Daftar Sekarang
        </Link>

        <button
          type="button"
          className="navbar__burger"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}>
          <span />
          <span />
          <span />
        </button>
      </div>

      {open && (
        <div className="navbar__mobile">
          <NavLink to="/" end>
            Beranda
          </NavLink>
          <NavLink to="/program">Program Belajar</NavLink>
          <Link to="/program" className="btn btn--primary">
            Daftar Sekarang
          </Link>
        </div>
      )}
    </header>
  );
}

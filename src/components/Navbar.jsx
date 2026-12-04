import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo-nf-full.png";

export default function Navbar() {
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

        <Link to="/program" className="btn btn--primary">
          Daftar Sekarang
        </Link>
      </div>
    </header>
  );
}

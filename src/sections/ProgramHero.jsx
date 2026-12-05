import { Link } from "react-router-dom";
import "./ProgramHero.css";

export default function ProgramHero({ program }) {
  const d = program.detail;

  return (
    <section className="phero">
      <div className="container phero__inner">
        <div>
          <nav className="phero__crumb" aria-label="Breadcrumb">
            <Link to="/program">Program Belajar</Link>
            <span className="phero__sep">/</span>
            <span>{program.group}</span>
            <span className="phero__sep">/</span>
            <span>{program.title}</span>
          </nav>

          <p className="phero__eyebrow">{d.eyebrow}</p>
          <h1 className="phero__title">{program.title}</h1>
          <p className="phero__lead">{d.lead}</p>
          <p className="phero__desc">{d.desc}</p>

          <a href="#daftar" className="btn btn--on-blue">
            Daftar Sekarang
          </a>

          <p className="phero__tags">{program.meta.join(" · ")}</p>
        </div>

        <img className="phero__img" src={program.image} alt={program.title} />
      </div>
    </section>
  );
}

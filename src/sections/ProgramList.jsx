import { Link } from "react-router-dom";
import { programs } from "../data/programs";
import "./ProgramList.css";

export default function ProgramList() {
  return (
    <section className="list">
      <div className="container list__grid">
        {programs.map((p) => (
          <article className="plan" key={p.slug}>
            <p className="plan__level">{p.level}</p>
            <h2 className="plan__name">{p.name}</h2>
            <p className="plan__summary">{p.summary}</p>

            <div className="plan__tools">
              <p className="plan__toolsTitle">Perangkat belajar</p>
              <ul>
                {p.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <Link to="/program" className="btn btn--primary plan__cta">
              Daftar Sekarang
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

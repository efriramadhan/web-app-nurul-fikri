import { Link } from "react-router-dom";
import "./ProgramTile.css";

export default function ProgramTile({ program }) {
  return (
    <article className="tile">
      <img className="tile__img" src={program.image} alt={program.title} />

      <div className="tile__body">
        <p className="tile__label">{program.label}</p>
        <h2 className="tile__title">{program.title}</h2>
        <p className="tile__summary">{program.summary}</p>
        <p className="tile__meta">{program.meta.join(" · ")}</p>

        <Link
          to={`/program/${program.slug}`}
          className="btn btn--outline tile__cta">
          Lihat Detail
        </Link>
      </div>
    </article>
  );
}

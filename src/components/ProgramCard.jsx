import { Link } from "react-router-dom";
import "./ProgramCard.css";

export default function ProgramCard({ program }) {
  return (
    <article className="card">
      <p className="card__level">{program.level}</p>
      <h3 className="card__name">{program.name}</h3>
      <p className="card__summary">{program.summary}</p>
      <Link to={`/program/${program.slug}`} className="card__link">
        Jelajahi program →
      </Link>
    </article>
  );
}

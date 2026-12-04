import { Link } from "react-router-dom";
import { programs } from "../data/programs";
import ProgramCard from "../components/ProgramCard";
import "./ProgramPreview.css";

export default function ProgramPreview() {
  return (
    <section className="preview">
      <div className="container">
        <div className="preview__head">
          <div>
            <p className="preview__eyebrow">Program belajar</p>
            <h2 className="preview__title">Setiap jenjang, ada jalannya.</h2>
            <p className="preview__sub">
              Pilih pendamping belajar yang sesuai dengan kebutuhanmu.
            </p>
          </div>
          <Link to="/program" className="btn btn--outline">
            Lihat Semua Program
          </Link>
        </div>

        <div className="preview__grid">
          {programs.map((p) => (
            <ProgramCard key={p.slug} program={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

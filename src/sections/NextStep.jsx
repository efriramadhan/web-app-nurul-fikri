import { Link } from "react-router-dom";
import "./NextStep.css";

export default function NextStep() {
  return (
    <section className="next">
      <div className="container next__inner">
        <div>
          <h2 className="next__title">Mulai dari satu langkah kecil.</h2>
          <p className="next__sub">
            Temukan program yang membuat belajarmu lebih terarah.
          </p>
        </div>
        <Link to="/program" className="btn btn--on-blue">
          Temukan Program
        </Link>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import heroImg from "../assets/hero.png";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__eyebrow">Bersama NF, langkahmu lebih pasti</p>

          <h1 className="hero__title">
            Lebih paham hari ini.
            <br />
            Lebih siap esok hari.
          </h1>

          <p className="hero__lead">
            Dari pelajaran sekolah hingga kampus impian, temukan cara belajar
            yang tepat bersama Bimbel Nurul Fikri.
          </p>

          <div className="hero__actions">
            <Link to="/program" className="btn btn--primary">
              Temukan Program
            </Link>
            <Link to="/program" className="hero__link">
              Kenali cara belajar NF →
            </Link>
          </div>

          <p className="hero__levels">SD · SMP · SMA · Gap Year</p>
        </div>

        <figure className="hero__media">
          <img
            src={heroImg}
            alt="Siswa belajar bersama pengajar Bimbel Nurul Fikri"
          />
          <figcaption>
            Bukan sekadar belajar.
            <br />
            Ada pendamping di setiap langkah.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

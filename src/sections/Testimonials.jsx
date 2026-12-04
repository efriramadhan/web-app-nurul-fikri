import avatarKeisha from "../assets/icon.png";
import avatarShan from "../assets/icon.png";
import "./Testimonials.css";

const stories = [
  {
    quote: "Ternyata belajar bisa fun, santai, tapi tetep nempel di otak!",
    name: "Keisha Firzanah",
    detail: "SMAIT Ibnu Abbas Klaten · Ilmu Komunikasi UNDIP",
    photo: avatarKeisha,
  },
  {
    quote:
      "Kakak pengajarnya baik-baik, tempat belajarnya nyaman, ilmu nya dijamin sampe.",
    name: "Shan Alif Ramadhan",
    detail: "SMAS Syafana · Ilmu Hukum UI",
    photo: avatarShan,
  },
];

export default function Testimonials() {
  return (
    <section className="testi">
      <div className="container">
        <p className="testi__eyebrow">Cerita dari NFriends</p>
        <h2 className="testi__title">Perjalanan mereka, inspirasi untukmu.</h2>

        <div className="testi__grid">
          {stories.map((s) => (
            <blockquote className="testi__card" key={s.name}>
              <p className="testi__quote">“{s.quote}”</p>
              <footer className="testi__person">
                <img src={s.photo} alt={s.name} />
                <div>
                  <p className="testi__name">{s.name}</p>
                  <p className="testi__detail">{s.detail}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        <p className="testi__source">
          Kutipan alumni dari situs resmi Bimbel Nurul Fikri.
        </p>
      </div>
    </section>
  );
}

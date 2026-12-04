import "./Trust.css";

const points = [
  { title: "Sejak 1985", desc: "Mendampingi siswa belajar" },
  { title: "Pengajar PTN", desc: "Berpengalaman di bidangnya" },
  { title: "Orang tua terlibat", desc: "Perkembangan lebih terpantau" },
];

export default function Trust() {
  return (
    <section className="trust">
      <div className="container trust__inner">
        <div>
          <h2 className="trust__title">Tumbuh bersama generasi Indonesia</h2>
          <p className="trust__sub">
            Kepercayaan yang dibangun lewat pendampingan.
          </p>
        </div>

        <ul className="trust__points">
          {points.map((p) => (
            <li key={p.title}>
              <strong>{p.title}</strong>
              <span>{p.desc}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

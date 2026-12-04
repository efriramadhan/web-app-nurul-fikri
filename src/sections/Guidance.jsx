import "./Guidance.css";

export default function Guidance() {
  return (
    <section className="guidance">
      <div className="container guidance__inner">
        <div>
          <h2 className="guidance__title">Masih ragu memilih program?</h2>
          <p className="guidance__sub">
            Konsultasikan dulu kebutuhan belajarmu. Tim NF membantu memilih
            jenjang dan jadwal yang pas.
          </p>
        </div>
        <a
          href="https://www.bimbelnurulfikri.id/kontak"
          className="btn btn--outline"
          target="_blank"
          rel="noreferrer">
          Hubungi Kami
        </a>
      </div>
    </section>
  );
}

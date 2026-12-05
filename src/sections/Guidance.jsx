import "./Guidance.css";

export default function Guidance() {
  return (
    <section className="guidance">
      <div className="container guidance__inner">
        <div>
          <h2 className="guidance__title">Belum yakin pilih yang mana?</h2>
          <p className="guidance__sub">
            Kenali kebutuhan belajarmu. Tim NF siap membantu memilih program dan
            lokasi.
          </p>
        </div>
        <a
          href="https://www.bimbelnurulfikri.id/kontak"
          className="btn btn--outline"
          target="_blank"
          rel="noreferrer">
          Konsultasi Program
        </a>
      </div>
    </section>
  );
}

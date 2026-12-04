import advImg from "../assets/advantages.png";
import "./Advantages.css";

const items = [
  {
    no: "01",
    title: "Pengajar 100% dari PTN",
    desc: "Pengajar lulusan perguruan tinggi negeri yang berpengalaman mendampingi dan memantau progres belajarmu.",
  },
  {
    no: "02",
    title: "Modul Zuperbook dan SMART",
    desc: "Modul cetak Zuperbook, suplemen materi terpadu SMART, dan pembelajaran online mandiri 24 jam.",
  },
  {
    no: "03",
    title: "Pelaporan belajar untuk orang tua",
    desc: "Pelaporan Hasil Belajar, MBPJ untuk membantu memilih jurusan, dan ANDARA untuk analisis data raport dan alumni.",
  },
];

export default function Advantages() {
  return (
    <section className="adv">
      <div className="container adv__inner">
        <div className="adv__media">
          <img src={advImg} alt="Pengajar Bimbel Nurul Fikri" />
          <p className="adv__caption">
            Pendamping yang memahami proses belajarmu.
          </p>
        </div>

        <div>
          <p className="adv__eyebrow">Kenapa belajar di NF?</p>
          <h2 className="adv__title">
            Paham konsepnya.
            <br />
            Terarah belajarnya.
          </h2>

          <ul className="adv__list">
            {items.map((item) => (
              <li className="adv__item" key={item.no}>
                <span className="adv__no">{item.no}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import "./ProgramInfo.css";

export default function ProgramInfo({ program }) {
  const d = program.detail;

  return (
    <section className="pinfo">
      <div className="container">
        <h2 className="pinfo__heading">{d.heading}</h2>

        <ol className="pinfo__points">
          {d.points.map((p) => (
            <li key={p.no}>
              <span className="pinfo__no">{p.no}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </li>
          ))}
        </ol>

        <div className="pinfo__panel">
          <div>
            <h3 className="pinfo__panelTitle">Cara belajarnya</h3>
            <ul className="pinfo__check">
              {d.howto.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="pinfo__panelTitle">Gambaran jadwal</h3>
            <p className="pinfo__schedLabel">Contoh pilihan kelas</p>
            <ul className="pinfo__sched">
              {d.schedule.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="pinfo__schedNote">
              Hari, jam, biaya, dan awal belajar dikonfirmasi oleh cabang
              pilihanmu.
            </p>
          </div>
        </div>

        <p className="pinfo__note">
          Rancangan program dan jadwal bersifat ilustratif, bukan penawaran
          resmi NF.
        </p>
      </div>
    </section>
  );
}

import { useState } from "react";
import { programs, groups } from "../data/programs";
import ProgramTile from "../components/ProgramTile";
import "./ProgramExplorer.css";

export default function ProgramExplorer() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("Semua");

  const visible = programs.filter((p) => {
    const cocokJenjang = group === "Semua" || p.group === group;
    const teks = `${p.title} ${p.label} ${p.summary}`.toLowerCase();
    const cocokCari = teks.includes(query.trim().toLowerCase());
    return cocokJenjang && cocokCari;
  });

  return (
    <section className="explorer">
      <div className="container">
        <div className="explorer__controls">
          <input
            type="search"
            className="explorer__search"
            placeholder="Cari nama program atau jenjang"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Cari program"
          />

          <div className="explorer__chips">
            {groups.map((g) => (
              <button
                key={g}
                type="button"
                className={`chip ${group === g ? "is-active" : ""}`}
                onClick={() => setGroup(g)}>
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="explorer__meta">
          <p className="explorer__count">
            {visible.length} program untuk masa depanmu
          </p>
          <p className="explorer__group">Jenjang: {group}</p>
        </div>

        {visible.length > 0 ? (
          <div className="explorer__grid">
            {visible.map((p) => (
              <ProgramTile key={p.slug} program={p} />
            ))}
          </div>
        ) : (
          <p className="explorer__empty">
            Tidak ada program yang cocok. Coba kata kunci lain atau pilih
            jenjang Semua.
          </p>
        )}

        <p className="explorer__note">
          Nama dan susunan program pada konsep ini bersifat ilustratif.
          Ketersediaan mengikuti cabang NF.
        </p>
      </div>
    </section>
  );
}

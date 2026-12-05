import { useParams, Link } from "react-router-dom";
import { programs } from "../data/programs";
import ProgramHero from "../sections/ProgramHero";
import ProgramInfo from "../sections/ProgramInfo";
import "./ProgramDetail.css";
import RegisterSection from "../sections/RegisterSection";

export default function ProgramDetail() {
  const { slug } = useParams();
  const program = programs.find((p) => p.slug === slug);

  if (!program) {
    return (
      <div className="container notfound">
        <h1>Program tidak ditemukan</h1>
        <p>Alamat yang kamu buka tidak cocok dengan program mana pun.</p>
        <Link to="/program" className="btn btn--primary">
          Lihat semua program
        </Link>
      </div>
    );
  }

  return (
    <>
      <ProgramHero program={program} />
      <ProgramInfo program={program} />
      <RegisterSection program={program} key={program.slug} />
    </>
  );
}

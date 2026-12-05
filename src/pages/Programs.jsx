import PageHeader from "../components/PageHeader";
import ProgramList from "../sections/ProgramList";
import Guidance from "../sections/Guidance";

export default function Programs() {
  return (
    <>
      <PageHeader
        eyebrow="Program belajar"
        title="Pilih program yang sesuai jenjangmu."
        lead="Empat jenjang pendampingan, dari kelas 4 SD sampai alumni yang sedang mempersiapkan kampus tujuan."
      />
      <ProgramList />
      <Guidance />
    </>
  );
}

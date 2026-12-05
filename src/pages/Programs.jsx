import PageHeader from "../components/PageHeader";
import ProgramExplorer from "../sections/ProgramExplorer";
import Guidance from "../sections/Guidance";

export default function Programs() {
  return (
    <>
      <PageHeader
        breadcrumb={[
          { label: "Beranda", to: "/" },
          { label: "Program Belajar" },
        ]}
        title="Ada program yang tepat untuk langkah belajarmu."
        lead="Pilih jenjangmu, kenali programnya, dan mulai belajar bersama NF."
      />
      <ProgramExplorer />
      <Guidance />
    </>
  );
}

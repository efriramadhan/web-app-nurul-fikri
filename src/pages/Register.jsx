import PageHeader from "../components/PageHeader";
import RegisterForm from "../sections/RegisterForm";

export default function Register() {
  return (
    <>
      <PageHeader
        eyebrow="Pendaftaran"
        title="Daftar program belajar."
        lead="Isi data di bawah ini. Tim Bimbel Nurul Fikri akan menghubungi untuk konfirmasi jadwal dan lokasi belajar."
      />
      <RegisterForm />
    </>
  );
}

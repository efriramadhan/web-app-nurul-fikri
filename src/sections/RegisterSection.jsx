import { useState } from "react";
import { programs, jenjangOptions, lokasiOptions } from "../data/programs";
import "./RegisterSection.css";

const steps = [
  "Lengkapi data siswa",
  "Pilih program dan lokasi",
  "Tunggu konfirmasi tim NF",
];

export default function RegisterSection({ program }) {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    whatsapp: "",
    jenjang: "",
    program: program.slug,
    lokasi: "",
    setuju: false,
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const waValid = /^\d{9,15}$/.test(form.whatsapp.replace(/\D/g, ""));

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    setErrors({ ...errors, [name]: "" });
  }

  function validate() {
    const found = {};
    if (!form.nama.trim()) found.nama = "Nama lengkap wajib diisi.";
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      found.email = "Format email belum benar.";
    if (!waValid) found.whatsapp = "Nomor WhatsApp belum valid.";
    if (!form.jenjang) found.jenjang = "Pilih jenjang pendidikan.";
    if (!form.program) found.program = "Pilih program.";
    if (!form.lokasi) found.lokasi = "Pilih lokasi belajar.";
    if (!form.setuju) found.setuju = "Persetujuan wajib dicentang.";
    return found;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length === 0) setSent(true);
  }

  return (
    <section className="daftar" id="daftar">
      <div className="container daftar__inner">
        <div className="daftar__intro">
          <p className="daftar__eyebrow">Pendaftaran program</p>
          <h2 className="daftar__title">
            Langkah awal menuju belajar yang lebih siap.
          </h2>
          <p className="daftar__lead">
            Isi data siswa dan pilih lokasi belajar. Tim NF akan mengonfirmasi
            program yang sesuai.
          </p>

          <ol className="daftar__steps">
            {steps.map((s, i) => (
              <li key={s}>
                <span className="daftar__stepNo">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>

          <p className="daftar__note">Belum ada pembayaran pada tahap ini.</p>
        </div>

        {sent ? (
          <div className="daftar__card daftar__done">
            <h3>Pendaftaran terkirim</h3>
            <p>
              Terima kasih, <strong>{form.nama}</strong>. Tim Bimbel Nurul Fikri
              akan menghubungi <strong>{form.whatsapp}</strong> untuk konfirmasi
              program dan lokasi belajar di {form.lokasi}.
            </p>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => {
                setForm({
                  nama: "",
                  email: "",
                  whatsapp: "",
                  jenjang: "",
                  program: program.slug,
                  lokasi: "",
                  setuju: false,
                });
                setSent(false);
              }}>
              Daftar lagi
            </button>
          </div>
        ) : (
          <form className="daftar__card" onSubmit={handleSubmit} noValidate>
            <h3 className="daftar__cardTitle">Data calon siswa</h3>
            <p className="daftar__cardNote">
              Tanda * wajib diisi. Gunakan data yang aktif.
            </p>

            <div className="daftar__row">
              <div className="field">
                <label htmlFor="nama">Nama lengkap *</label>
                <input
                  id="nama"
                  name="nama"
                  value={form.nama}
                  onChange={handleChange}
                  className={errors.nama ? "is-error" : ""}
                />
                {errors.nama ? (
                  <span className="field__error">{errors.nama}</span>
                ) : (
                  <span className="field__hint">Sesuai identitas siswa</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="email">Email *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className={errors.email ? "is-error" : ""}
                />
                {errors.email && (
                  <span className="field__error">{errors.email}</span>
                )}
              </div>
            </div>

            <div className="daftar__row">
              <div className="field">
                <label htmlFor="whatsapp">Nomor WhatsApp *</label>
                <input
                  id="whatsapp"
                  name="whatsapp"
                  inputMode="numeric"
                  placeholder="0812 3456 7890"
                  value={form.whatsapp}
                  onChange={handleChange}
                  className={errors.whatsapp ? "is-error" : ""}
                />
                {errors.whatsapp && (
                  <span className="field__error">{errors.whatsapp}</span>
                )}
                {!errors.whatsapp && form.whatsapp && waValid && (
                  <span className="field__ok">✓ Nomor WhatsApp valid</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="jenjang">Jenjang pendidikan *</label>
                <select
                  id="jenjang"
                  name="jenjang"
                  value={form.jenjang}
                  onChange={handleChange}
                  className={errors.jenjang ? "is-error" : ""}>
                  <option value="">Pilih jenjang</option>
                  {jenjangOptions.map((j) => (
                    <option key={j} value={j}>
                      {j}
                    </option>
                  ))}
                </select>
                {errors.jenjang && (
                  <span className="field__error">{errors.jenjang}</span>
                )}
              </div>
            </div>

            <div className="daftar__row">
              <div className="field">
                <label htmlFor="program">Program *</label>
                <select
                  id="program"
                  name="program"
                  value={form.program}
                  onChange={handleChange}
                  className={errors.program ? "is-error" : ""}>
                  <option value="">Pilih program</option>
                  {programs.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.title}
                    </option>
                  ))}
                </select>
                {errors.program && (
                  <span className="field__error">{errors.program}</span>
                )}
              </div>

              <div className="field">
                <label htmlFor="lokasi">Lokasi belajar *</label>
                <select
                  id="lokasi"
                  name="lokasi"
                  value={form.lokasi}
                  onChange={handleChange}
                  className={errors.lokasi ? "is-error" : ""}>
                  <option value="">Pilih lokasi</option>
                  {lokasiOptions.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
                {errors.lokasi ? (
                  <span className="field__error">{errors.lokasi}</span>
                ) : (
                  <span className="field__hint">
                    Lokasi dikonfirmasi oleh tim NF
                  </span>
                )}
              </div>
            </div>

            <label className="daftar__check">
              <input
                type="checkbox"
                name="setuju"
                checked={form.setuju}
                onChange={handleChange}
              />
              <span>
                Saya menyetujui kebijakan privasi dan bersedia dihubungi oleh
                tim NF terkait pendaftaran ini.
              </span>
            </label>
            {errors.setuju && (
              <span className="field__error">{errors.setuju}</span>
            )}

            <button type="submit" className="btn btn--primary daftar__submit">
              Kirim Pendaftaran
            </button>

            <p className="daftar__cardNote">
              Data digunakan untuk keperluan pendaftaran program.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

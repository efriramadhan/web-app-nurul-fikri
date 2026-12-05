import { useState } from "react";
import { Link } from "react-router-dom";
import { programs } from "../data/programs";
import "./RegisterForm.css";

const initial = {
  nama: "",
  jenjang: "",
  sekolah: "",
  whatsapp: "",
  email: "",
  catatan: "",
};

export default function RegisterForm() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const selected = programs.find((p) => p.slug === form.jenjang);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  }

  function validate() {
    const found = {};
    if (!form.nama.trim()) found.nama = "Nama lengkap wajib diisi.";
    if (!form.jenjang) found.jenjang = "Pilih salah satu jenjang.";
    if (!form.sekolah.trim()) found.sekolah = "Asal sekolah wajib diisi.";
    if (!/^\d{9,15}$/.test(form.whatsapp.replace(/\D/g, ""))) {
      found.whatsapp = "Nomor WhatsApp belum valid.";
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      found.email = "Format email belum benar.";
    }
    return found;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <section className="reg">
        <div className="container">
          <div className="reg__done">
            <h2>Pendaftaran terkirim</h2>
            <p>
              Terima kasih, <strong>{form.nama}</strong>. Tim Bimbel Nurul Fikri
              akan menghubungi nomor {form.whatsapp} untuk konfirmasi jadwal.
            </p>
            <div className="reg__doneActions">
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => {
                  setForm(initial);
                  setSent(false);
                }}>
                Daftar lagi
              </button>
              <Link to="/" className="btn btn--primary">
                Kembali ke beranda
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="reg">
      <div className="container reg__layout">
        <form className="reg__form" onSubmit={handleSubmit} noValidate>
          <h2 className="reg__title">Data pendaftar</h2>

          <div className="field">
            <label htmlFor="nama">Nama lengkap siswa</label>
            <input
              id="nama"
              name="nama"
              value={form.nama}
              onChange={handleChange}
              className={errors.nama ? "is-error" : ""}
            />
            {errors.nama && <span className="field__error">{errors.nama}</span>}
          </div>

          <div className="field">
            <label htmlFor="jenjang">Jenjang</label>
            <select
              id="jenjang"
              name="jenjang"
              value={form.jenjang}
              onChange={handleChange}
              className={errors.jenjang ? "is-error" : ""}>
              <option value="">Pilih jenjang</option>
              {programs.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} — {p.level}
                </option>
              ))}
            </select>
            {errors.jenjang && (
              <span className="field__error">{errors.jenjang}</span>
            )}
          </div>

          <div className="field">
            <label htmlFor="sekolah">Asal sekolah</label>
            <input
              id="sekolah"
              name="sekolah"
              value={form.sekolah}
              onChange={handleChange}
              className={errors.sekolah ? "is-error" : ""}
            />
            {errors.sekolah && (
              <span className="field__error">{errors.sekolah}</span>
            )}
          </div>

          <div className="reg__row">
            <div className="field">
              <label htmlFor="whatsapp">Nomor WhatsApp</label>
              <input
                id="whatsapp"
                name="whatsapp"
                inputMode="numeric"
                placeholder="08xxxxxxxxxx"
                value={form.whatsapp}
                onChange={handleChange}
                className={errors.whatsapp ? "is-error" : ""}
              />
              {errors.whatsapp && (
                <span className="field__error">{errors.whatsapp}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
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

          <div className="field">
            <label htmlFor="catatan">
              Catatan <span className="field__opt">(opsional)</span>
            </label>
            <textarea
              id="catatan"
              name="catatan"
              rows="4"
              value={form.catatan}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn--primary reg__submit">
            Kirim Pendaftaran
          </button>

          <p className="reg__note">
            Data tidak dikirim ke mana pun. Formulir ini bagian dari mockup.
          </p>
        </form>

        <aside className="reg__summary">
          <h3>Ringkasan program</h3>

          {selected ? (
            <>
              <p className="reg__sumLevel">{selected.level}</p>
              <p className="reg__sumName">{selected.name}</p>
              <p className="reg__sumDesc">{selected.summary}</p>
              <p className="reg__sumToolsTitle">Perangkat belajar</p>
              <ul>
                {selected.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </>
          ) : (
            <p className="reg__sumEmpty">
              Pilih jenjang di formulir untuk melihat perangkat belajar yang
              didapat.
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}

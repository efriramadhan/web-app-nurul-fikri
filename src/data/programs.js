import imgSD from '../assets/hero.png'
import imgSMP from '../assets/program.png'
import imgSMA from '../assets/program.png'

export const programs = [
    {
        slug: 'sd-4-6',
        group: 'SD',
        label: 'SD · Kelas 4–6',
        title: 'SD: Dasar Belajar Kuat',
        summary: 'Bangun pemahaman Matematika, IPA, dan Bahasa Indonesia sejak dini.',
        meta: ['Tatap muka', 'Modul digital'],
        image: imgSD,
        detail: {
            eyebrow: 'SD Kelas 4–6 · Dasar Belajar',
            lead: 'Bangun dasar yang kuat sejak dini.',
            desc: 'Pendampingan pelajaran sekolah dengan cara yang menyenangkan dan terarah.',
            heading: 'Paham dasarnya, tumbuh rasa ingin tahunya.',
            points: [
                { no: '01', title: 'Kuatkan dasar', desc: 'Matematika, IPA, dan Bahasa Indonesia dibahas runtut dari konsep paling dasar.' },
                { no: '02', title: 'Latihan rutin', desc: 'Latihan soal bertahap supaya anak terbiasa dan percaya diri.' },
                { no: '03', title: 'Dampingi tugas sekolah', desc: 'Pekerjaan rumah dan materi sekolah dibahas bersama pengajar.' },
            ],
            howto: [
                'Tatap muka dan diskusi bersama pengajar',
                'Modul cetak Zuperbook dan materi digital',
                'Pelaporan Hasil Belajar untuk orang tua',
            ],
            schedule: ['Hari sekolah · Sesi sore', 'Akhir pekan · Sesi pagi'],
        },
    },
    {
        slug: 'smp-7-8',
        group: 'SMP',
        label: 'SMP · Kelas 7–8',
        title: 'SMP: Paham Konsep',
        summary: 'Dampingi pelajaran sekolah dengan pembahasan konsep dan latihan terarah.',
        meta: ['Tatap muka', 'Modul digital'],
        image: imgSMP,
        detail: {
            eyebrow: 'SMP Kelas 7–8 · Paham Konsep',
            lead: 'Pahami konsepnya, bukan hafal rumusnya.',
            desc: 'Pembahasan konsep inti dan latihan yang menyesuaikan materi sekolah.',
            heading: 'Mengerti dari akarnya, bukan sekadar bisa menjawab.',
            points: [
                { no: '01', title: 'Konsep dulu', desc: 'Setiap materi dibahas dari logikanya sebelum masuk ke soal.' },
                { no: '02', title: 'Latihan terarah', desc: 'Soal dipilih sesuai materi yang sedang berjalan di sekolah.' },
                { no: '03', title: 'Evaluasi berkala', desc: 'Progres belajar dipantau dan dibahas bersama.' },
            ],
            howto: [
                'Tatap muka dan diskusi bersama pengajar',
                'Modul cetak Zuperbook dan suplemen SMART',
                'Pembelajaran online mandiri 24 jam',
            ],
            schedule: ['Hari sekolah · Sesi sore', 'Akhir pekan · Sesi pagi'],
        },
    },
    {
        slug: 'smp-9',
        group: 'SMP',
        label: 'SMP · Kelas 9',
        title: 'SMP: Siap Jenjang Baru',
        summary: 'Mantapkan materi kelas 9 dan persiapkan transisi menuju SMA.',
        meta: ['Tatap muka', 'Modul digital'],
        image: imgSMA,
        detail: {
            eyebrow: 'SMP Kelas 9 · Transisi ke SMA',
            lead: 'Tutup SMP dengan mantap, buka SMA dengan siap.',
            desc: 'Pemantapan materi kelas 9 sekaligus persiapan masuk sekolah tujuan.',
            heading: 'Satu tahun penting, dikawal sampai tuntas.',
            points: [
                { no: '01', title: 'Mantapkan materi', desc: 'Seluruh materi kelas 9 diulang dan diperdalam.' },
                { no: '02', title: 'Strategi seleksi', desc: 'Latihan menghadapi tes masuk sekolah tujuan.' },
                { no: '03', title: 'Konsultasi sekolah', desc: 'Diskusi memilih SMA yang sesuai minat dan kemampuan.' },
            ],
            howto: [
                'Tatap muka dan diskusi bersama pengajar',
                'Modul cetak Zuperbook dan suplemen SMART',
                'Try out dan pembahasan hasil',
            ],
            schedule: ['Hari sekolah · Sesi sore', 'Akhir pekan · Sesi pagi'],
        },
    },
    {
        slug: 'sma-10-11',
        group: 'SMA',
        label: 'SMA · Kelas 10–11',
        title: 'SMA: Selangkah Lebih Siap',
        summary: 'Perkuat materi sekolah sambil mulai merencanakan kampus tujuan.',
        meta: ['Tatap muka', 'Modul digital'],
        image: imgSMP,
        detail: {
            eyebrow: 'SMA Kelas 10–11 · Persiapan Awal',
            lead: 'Nilai rapor terjaga, arah kampus mulai jelas.',
            desc: 'Perkuat materi sekolah untuk SNBP sambil mengenali pilihan jurusan.',
            heading: 'Mulai lebih awal, pilihannya lebih luas.',
            points: [
                { no: '01', title: 'Jaga nilai rapor', desc: 'Materi sekolah dibahas sejalan dengan jadwal ulangan.' },
                { no: '02', title: 'Kenali jurusan', desc: 'Diskusi minat dan gambaran prodi sejak kelas 10.' },
                { no: '03', title: 'Bangun kebiasaan', desc: 'Pola belajar konsisten yang terbawa sampai kelas 12.' },
            ],
            howto: [
                'Tatap muka dan diskusi bersama pengajar',
                'Modul cetak Zuperbook dan suplemen SMART',
                'Matriks Bantu Pemilihan Jurusan (MBPJ)',
            ],
            schedule: ['Hari sekolah · Sesi sore', 'Akhir pekan · Sesi pagi'],
        },
    },
    {
        slug: 'sma-12',
        group: 'SMA',
        label: 'SMA · Kelas 12',
        title: 'SMA Kelas 12 & UTBK',
        summary: 'Persiapan sekolah dan seleksi PTN dengan strategi belajar yang lebih terarah.',
        meta: ['Tatap muka', 'Modul digital'],
        image: imgSMA,
        detail: {
            eyebrow: 'SMA Kelas 12 · Persiapan PTN',
            lead: 'Mantapkan pelajaran sekolah. Susun strategi menuju kampus impian.',
            desc: 'Belajar tatap muka, latihan terarah, dan konsultasi untuk menemani tahun pentingmu.',
            heading: 'Belajar terarah, bukan sekadar lebih lama.',
            points: [
                { no: '01', title: 'Kuasai konsep inti', desc: 'Perkuat pemahaman materi kelas 12 melalui pembahasan yang runtut.' },
                { no: '02', title: 'Latihan dan evaluasi', desc: 'Kenali kemampuanmu lewat latihan soal dan pembahasan hasil try out.' },
                { no: '03', title: 'Rencanakan pilihan PTN', desc: 'Diskusikan pilihan jurusan dan strategi belajar bersama pendamping.' },
            ],
            howto: [
                'Tatap muka dan diskusi bersama pengajar',
                'Modul cetak dan dukungan materi digital',
                'Try out, evaluasi, dan konsultasi belajar',
            ],
            schedule: ['Hari sekolah · Sesi sore', 'Akhir pekan · Sesi pagi'],
        },
    },
    {
        slug: 'gap-year',
        group: 'Gap Year',
        label: 'Alumni SMA',
        title: 'Gap Year: Fokus UTBK',
        summary: 'Ambil langkah baru menuju PTN dengan latihan dan evaluasi yang konsisten.',
        meta: ['Tatap muka', 'Modul digital'],
        image: imgSMA,
        detail: {
            eyebrow: 'Alumni SMA · Fokus UTBK',
            lead: 'Satu tahun penuh untuk satu tujuan.',
            desc: 'Program intensif bagi alumni yang mempersiapkan seleksi PTN berikutnya.',
            heading: 'Fokus penuh, evaluasi berkala.',
            points: [
                { no: '01', title: 'Ulang dari dasar', desc: 'Materi disusun ulang dari konsep inti, bukan sekadar latihan soal.' },
                { no: '02', title: 'Try out berkala', desc: 'Prediksi soal UTBK dan pembahasan hasil secara rutin.' },
                { no: '03', title: 'Strategi pilihan', desc: 'Analisis data alumni untuk menyusun pilihan yang realistis.' },
            ],
            howto: [
                'Tatap muka dan diskusi bersama pengajar',
                'Prediksi soal TO UTBK dan pembahasan',
                'Konsultasi prodi, PTN, dan karir',
            ],
            schedule: ['Hari sekolah · Sesi pagi', 'Akhir pekan · Sesi pagi'],
        },
    },
]

export const groups = ['Semua', 'SD', 'SMP', 'SMA', 'Gap Year']

export const featured = [
    { slug: 'sd-4-6', level: 'Kelas 4–6', name: 'SD', summary: 'Bangun dasar yang kuat dan rasa ingin tahu.' },
    { slug: 'smp-7-8', level: 'Kelas 7–9', name: 'SMP', summary: 'Pahami konsep, hadapi pelajaran dengan percaya diri.' },
    { slug: 'sma-12', level: 'Kelas 10–12', name: 'SMA', summary: 'Kuasai materi sekolah dan siapkan langkah ke PTN.' },
    { slug: 'gap-year', level: 'Alumni SMA', name: 'Gap Year', summary: 'Fokuskan persiapan untuk kampus tujuanmu.' },
]

export const jenjangOptions = ['SD', 'SMP', 'SMA', 'Alumni SMA']

export const lokasiOptions = [
    'Depok', 'Jakarta Selatan', 'Jakarta Timur',
    'Bekasi', 'Tangerang', 'Bogor',
]
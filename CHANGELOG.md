# Changelog

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/).

## [R2026_11, revisi 5] — 2026-11-29
### Diubah
- **Mesin Bulan: ELP2000-82B diganti ELP/MPP02** (Chapront & Francou 2002/2003; fit LLR 1970–2001; 35.901 suku dari `ELP_MAIN.S1–S3` dan `ELP_PERT.S1–S3`, dimuat utuh). Percepatan sekuler pasang-surut Bulan diset ke −25,858″/abad² (Chapront dkk. 2002) lewat koreksi ΔW1 = −0,0237″·T² (ṅ_model = −25,8107″/abad²), aktif secara bawaan; `ELPMPP02.set_tidal_correction(false)` memberi ELP/MPP02 persis seperti terbitan. Bujur dibawa ke ekuinoks rata-rata tanggal dengan p_A (Laskar 1986) + Δp·T, Δp = −0,29965″/abad (Herring dkk. 2002); koreksi titik tolak γ′ (+0,099″, khusus ELP2000-82B) dihapus.
- **Matahari: IPS2000** (Moisson & Bretagnon 2001; 3.607 suku Bumi–Bulan barycenter) dipakai pada 20 Des 499 – 23 Agu 2498 M, VSOP87D di luar rentang itu, dengan transisi mulus 10 tahun di kedua tepi. Bumi = EMB − Bulan/(1+81,30057) memakai vektor Bulan ELP/MPP02 (tanpa ini bujur Bumi salah 4,6″ RMS). IPS2000 dipasangi koreksi empiris hasil fit ke DE441 (Δλ = 0,0488″ + 0,00035″·T + 0,00109″·T²; Δβ = 0,0404″ sin λ − 0,0104″ cos λ).
- Semua panel yang memakai posisi Matahari dan Bulan (Beranda, Real-time, Tanggal, Damais & Zodiak, Audit Damais, Bulan ↔ Yogatārā, Heliacal Rise, kalender Saṅkrānti) kini memakai mesin baru. Halaman **Referensi** (sumber, catatan teknis bagian 1–7, validasi) dan ringkasan di Beranda disesuaikan.
- Blok validasi gerhana NASA 500–1500 M dan blok `damais-validation` dihitung ulang dengan mesin baru.

### Hasil uji (dijalankan di luar browser, epok sama dengan kartu Horizons)
- **ELP/MPP02 vs DE441, 1900–2101** (202 epok tahunan, geometris): RMS bujur 0,013″, lintang 0,030″ (selisih orientasi kerangka ICRS ≈ 0,03″), RMS Δr 0,06 km, maks. 0,1 km. Mesin lama: RMS Δr 0,48 km, bujur 0,26″.
- **ELP/MPP02 vs DE441, 500–1500 M** (295 epok, geometris): RMS Δr 2,5 km, bujur 1,33″, lintang 0,34″ (ṅ = −25,858″/abad²). Tanpa koreksi (−25,8107″/abad² terbitan): 7,2 km dan 3,85″. Mesin lama: 25 km dan 9,8″.
- **Bulan toposentrik vs Horizons, 1900–2101** (184 epok): RMS ΔRA·cos δ 0,10″, ΔDec 0,03″ (mesin lama 0,45″ dan 0,14″). **500–1500 M:** ≈ 2,9–3,8″ RMS (skenario B dan A), ≈ 0,8″ bila ΔT dipasangkan dengan ṅ (skenario C); mesin lama 12,5–14,7″ RMS, maks. ≈ 37″. Selisih Bulan pada era prasasti kini di bawah batas 10″ yang dikutip di catatan teknis.
- **Matahari (IPS2000)** vs DE441 pada 497 epok: bujur geometris RMS 0,175″ (500–1500 M) dan 0,049″ (1900–2101) untuk IPS2000 mentah; 0,005″ dan 0,002″ dengan koreksi empiris; jarak 1,9 km RMS (VSOP87D saja: 0,380″, 0,0145″, 8,7 km). Posisi tampak toposentrik 500–1500 M ≈ 0,2–0,5″ RMS (VSOP87D saja 0,4–0,8″).
- **Verifikasi porting ELP/MPP02** terhadap Tabel 8 `elpmpp02.pdf` (10 epok: 5 fit LLR 1980–2001, 5 fit DE405 58 SM–2132 M): |Δr| ≤ 1,2 cm (pembulatan cetak dan penjumlahan double), kecepatan ≤ 0,006 m/hari; argumen fundamental (Tabel 1, 3, 4.3.2) selisih ≤ 3×10⁻⁷″.
- **Simpul Bulan sejati vs DE441, 1900–2101:** IAU 2006 RMS 0,23″, maks. 0,46″ (mesin lama maks. 1,34″).
- **Gerhana vs katalog NASA 500–1500 M** (2.374 gerhana Matahari, 2.424 gerhana Bulan): median |ΔTD| gerhana Matahari 0,2–1,8 s per abad (mesin lama: 36 s pada 500–600 M menyusut ke 4 s pada 1400–1500 M); |Δγ| ≈ 0,0001–0,0003; jenis cocok 2373/2374 (Matahari) dan 2422/2424 (Bulan).
- **Audit Damais** (jam acuan 06:00 WIB, 124 tanggal): hanya tithi bagian A berubah (83/40/1 menjadi 84/39/1); hitungan B–J sama dengan mesin lama. `damais-validation`: peringkat 1 pada 124/124; hanya tithi A.68 Taji (901-04-08) berubah dari 16 menjadi 17. Integrasi panchanga pada 400 tanggal acak 1–1300 M: tidak ada pergantian tithi; elongasi bergeser rata-rata +0,0024°, maks. 0,0142°.

### Ditambahkan
- Folder `validation/`: `eclipse_validation_tools_ELPMPP02.zip` (skrip Node.js dan Python, keluaran per gerhana, dan ringkasan pita untuk validasi gerhana vs NASA) dan `damais_audit_ELPMPP02_vs_old.json` (audit Damais, ELP/MPP02 lawan ELP2000-82B).
- `CITATIONS.md`: Chapront & Francou (2003), Moisson & Bretagnon (2001), Bidart (2001, via Chapront & Francou), Herring dkk. (2002).

### Keterbatasan
- Koreksi empiris IPS2000 bukan bagian dari solusi yang dipublikasikan. Konstanta 0,0488″ ≈ 0,0475″ galat kerangka (IPS2000: ekliptika dinamis J2000, ε = 84381,409″, ekuinoks RA −0,0517″ menurut matriks `notice.txt`; OSS memakai ε = 84381,448″ dan bias IAU 2006) + 0,0014″; suku lintang juga berasal dari rotasi kerangka yang sama (ketergantungan T-nya tidak dimodelkan, galat lintang hingga ≈ 0,01″ pada 1900–2101). Suku 0,00035″·T + 0,00109″·T² adalah selisih sekuler deret IPS2000 terhadap DE441 pada bujur EMB (diukur langsung, 497 epok); karena IPS2000 mereproduksi DE406 pada bujur EMB dengan 0,0020″ RMS (maks. 0,011″) menurut `notice.txt`, ini adalah selisih DE406 terhadap DE441 dalam ketelitian tersebut. Pada 2101–2498 M (166 epok DE441, di luar data fit) RMS bujur setelah koreksi 0,0045″ (maks. 0,0095″) dan RMS lintang 0,0098″ (maks. 0,016″); Pada 1500–1900 M (167 epok DE441, di luar data fit) RMS bujur 0,0030″ (maks. 0,0087″) dan RMS lintang 0,0067″ (maks. 0,010″); seluruh rentang 500–2498 M kini teruji. Rujukan Tabel 7 `elpmpp02.pdf` (0,050″) tidak dipakai sebagai penjelasan.
- Bagian non-pasut W1·t² ELP/MPP02 (+6,0590″) diasumsikan sama dengan ELP2000-82B untuk menurunkan ṅ_model; `elpmpp02.pdf` tidak menyebut dekomposisi ini. Koreksi ΔW1 berefek 0,024″ pada 2100 dan ≈ 2,4″ pada 1000 M.
- Kecocokan dengan katalog gerhana NASA bukan akurasi independen: katalog itu memakai teori Bulan berbasis ELP dan teori Matahari seangkatan VSOP87. Median selisih gerhana Matahari naik menjadi 1,0–1,8 s pada 500–800 M karena IPS2000 lebih dekat ke DE441 daripada teori Matahari katalog NASA.
- Tiga jenis gerhana tidak cocok dengan NASA, semuanya tepat di ambang klasifikasi: satu hibrida 881 (OSS: total), dua gerhana Bulan total 767 dan 792 (magnitudo umbra 1,0002 dan 1,0004 menurut NASA). Simpul Bulan sejati berselisih 2,1″ pada 1041 M.
- Selisih terhadap DE441 adalah selisih antarmodel, bukan galat terhadap langit. ΔT historis tetap menjadi sumber ketidakpastian utama untuk era prasasti.
- Ukuran berkas sekitar 9,1 MB. Nama berkas tetap `OSS_OLDJAVA_R2026_11.html`, sehingga `sw.js` dan `index.html` tidak berubah.

## [R2026_11, revisi 4] — 2026-11-17
### Ditambahkan
- Kartu **Validation — Old Javanese Era (500–1500 AD) vs JPL Horizons DE441** di halaman Referensi, dijalankan dengan tombol **Run** (tidak berjalan otomatis; ada tombol Recompute dan Download CSV). Memakai 295 epok DE441 (langkah 1242,3 hari): state geosentrik Bumi (VSOP87D, rotasi IAU 2006 dan IAU 1976) dan Bulan (ELP82B, suku sekuler hidup dan mati), posisi tampak toposentrik Matahari dan Bulan di Jolotundo (skenario A: TT dan UT1 dari Horizons; skenario B: ΔT OSS dan UT1 = UT), perbandingan ΔT OSS dengan Horizons (informasi, bukan penilaian ΔT), gerbang regresi untuk skenario A, dan tabel 295 epok.
- Data acuan (JPL Horizons API, DE441, diambil 2026-11-15) tertanam di blok `horizons-oldjava-ref` (±114 KB).
- `CITATIONS.md`: Giorgini dkk. (1996), JPL Horizons.

### Diubah
- Catatan teknis di Referensi (bagian 6 dan 7) merujuk ke kartu baru. Kalimat bahwa kontribusi kesalahan VSOP87D dan ELP2000-82B pada era prasasti di bawah 1″ diganti dengan selisih terhadap DE441 pada 500–1500 M: Matahari ≈ 0,4–0,7″ RMS (posisi tampak toposentrik; posisi geometrik Bumi 1,9″ RMS, maks. 2,56″), Bulan ≈ 12,5–14,7″ RMS (maks. Bulan ≈ 29″ pada skenario A, ≈ 37″ pada B).
- Mesin ephemeris, model ΔT, dan lapisan EOP tidak diubah.

### Keterbatasan
- Selisih Bulan (ELP82B) terhadap DE441 pada 500–1500 M melebihi batas 10″ yang dikutip di bagian 6 catatan teknis; batas itu bertumpu pada hasil 1900–2101. DE441 adalah model pembanding, bukan kebenaran mutlak, jadi selisih ini bukan galat absolut.
- Selisih ΔT OSS terhadap Horizons (−22,4 sampai −2,2 s) membandingkan dua model dan tidak menilai ΔT OSS. Selisih waktu sideris lokal OSS terhadap Horizons (rata-rata −0,106 s) belum ditelusuri penyebabnya; dampaknya ≈ 49 m rotasi bumi (≈ 56 m pada selisih terbesar, 0,122 s).
- Azimut dan elevasi tidak dibandingkan karena diturunkan dari besaran yang sama.
- Ukuran berkas sekitar 8,8 MB. Nama berkas tetap `OSS_OLDJAVA_R2026_11.html`, sehingga `sw.js` dan `index.html` tidak berubah.

## [R2026_11, revisi 3] — 2026-11-17
### Diubah
- Model ΔT 1950–2019: spline MSH2020 kini dipakai sampai 1956 (1950–1956 dengan ramp mulus ke C01), IERS EOP C01 (UT1−TAI) untuk 1956–1972, lalu tabel IERS/EOP dari 1972 (sambungan Hermite 1972,25–1973,0). Sebelumnya spline dipakai sampai 2019. Hasil untuk y < 1950 dan lapisan EOP aktif (UTC ≥ 1972) tidak berubah.
- Selisih terhadap ΔT turunan EOP 20C04 pada jalur model (lapisan EOP nonaktif): rms 0,22 → 0,06–0,08 s (1972–1980), 0,09–0,10 → 0,03–0,04 s (1980–2000), 0,04–0,05 → 0,003–0,005 s (2000–2019). Spline lama menyimpang dari C01 rms 0,39 s (maks. 0,67 s) pada 1956–1972.
- Halaman Referensi (sumber, berkas, metode, validasi, keterbatasan) dan teks ringkasan ΔT disesuaikan.

### Keterbatasan
- Simpul C01 (326) ditanam sehingga bukan uji independen. Tabel ΔT tertanam menyimpang hingga ≈ 0,11 s dari ΔT turunan EOP pada 1973–1980 (tidak berpengaruh bila lapisan EOP aktif).
- Ukuran berkas sekitar 8,7 MB. Nama berkas tetap, sehingga `sw.js` dan `index.html` tidak berubah.

## [R2026_11, revisi 2] — 2026-11-11
### Ditambahkan
- Sub-tab **Heliacal Rise** di tab **Nakṣatra & Tārā** (kini sembilan sub-tab). Menghitung heliacal rising (pagi, ufuk timur) dan heliacal setting (senja, ufuk barat) untuk bintang yogatārā dan bintang Mukherji, dengan masukan tahun (Masehi, Julian sebelum 1582; tahun astronomis untuk SM), lintang, bujur, zona waktu, ekstingsi k, dan batas mata m_z. Model visibilitas mata telanjang Schaefer (1993, *Vistas in Astronomy* 36, 311); konstanta k dan m_z mengikuti Schaefer (1987, *JHA* 18, S19). Posisi bintang dari Hipparcos + gerak diri + presesi OSS; posisi Matahari dari VSOP87D OSS (ΔT OSS), rumus Meeus hanya cadangan.
- Keluaran per bintang: tanggal, jam lokal, tinggi bintang dan Matahari, arcus visionis, azimut, margin (mag), nakṣatra tempat Matahari berada, lama bintang hilang dari langit, dan grafik visibilitas setahun (pagi dan senja). Tombol untuk menghitung semua yogatārā dan bintang Mukherji pada tahun terpilih, serta tombol lokasi GPS.
- `CITATIONS.md`: Schaefer (1993) dan Schaefer (1987).

### Diubah
- Ukuran berkas sekitar 8,7 MB. Nama berkas tetap `OSS_OLDJAVA_R2026_11.html`, sehingga `sw.js` dan `index.html` tidak berubah.

### Keterbatasan
- Tanpa cahaya Bulan, awan, dan cahaya kota; resolusi 1 hari; pengamat standar dan horizon laut.

## [R2026_11, revisi] — 2026-11-09
### Ditambahkan
- Tab **Nakṣatra & Tārā** dengan delapan sub-tab: Nakṣatra, Tārā Maṇḍala, Rasi & Posisi, Bintang Hindu, **Bulan ↔ Yogatārā**, **Kartu Bintang**, Maṇḍala, dan Validasi. Katalog 8.870 bintang V ≤ 6,5 dari Hipparcos New Reduction (van Leeuwen 2007; CDS I/311), gerak diri jangka panjang HGCA EDR3 (Brandt 2021) untuk 8.429 bintang, serta presesi Lieske ke tanggal terpilih. Tabel yogatārā dan nakṣatra tak-sama dari Mukherji (1969).
- Tab **Bulan ↔ Yogatārā**: posisi Bulan dari mesin ELP2000-82B OSS terhadap yogatārā.
- Tab **Kartu Bintang**: B−V, magnitudo, konstelasi (batas IAU, Delporte 1930/Roman 1987), dan data variabilitas (Variability Annex Vol. 11 dan GCVS 5.1).
- Kartu referensi **Nakṣatra & Tārā Maṇḍala** di halaman Referensi, serta bagian bintang, nakṣatra, dan yogatārā di `CITATIONS.md`.

### Diubah
- Ukuran berkas sekitar 8,7 MB. Nama berkas tetap, sehingga `sw.js` dan `index.html` tidak berubah.

## [R2026_11] — 2026-11-06
### Diubah
- Tab **Database Damais** dan **Analisis Sistem Zodiak** digabung menjadi satu tab **Damais & Zodiak**. Tautan lama ke tab Zodiak tetap membuka tab gabungan.
- Data sāyana / nirayana tidak lagi tetap (hardcode). Kolom Sistem (jam acuan dan ±24 jam), grafik distribusi, tabel per abad Śaka, dan kesimpulan kini dihitung dari run **A2** (nakṣatra), dengan fungsi yang sama dengan panel A2 di tab Audit Damais. Kesimpulan berisi angka hasil run beserta pembanding kebetulan (chance), bukan teks tetap.
- Kolom Status, KA, dan Skor di tab Damais & Zodiak kini dari run **reverse** (audit B), tidak lagi dari data validasi tetap. Skor kini dihitung langsung dan dapat berbeda sedikit dari angka tetap sebelumnya.
- Run A2 dan reverse berbagi hasil antara tab Damais & Zodiak dan tab Audit Damais: hasil yang sudah ada langsung ditampilkan tanpa hitung ulang. Tombol **Recompute** (Audit) dan **Hitung ulang** (Damais & Zodiak) memaksa hitung ulang. Hasil tersimpan selama berkas terbuka; setelah dimuat ulang, run perlu diulang.
- Ukuran berkas sekitar 7,9 MB. Nama berkas berubah menjadi `OSS_OLDJAVA_R2026_11.html`; `APP_FILE` di `sw.js` dan `index.html` disesuaikan, dan nama cache service worker menjadi `oss-oldjava-v2` agar salinan lama dibersihkan.

## [R2026_10, revisi] — 2026-10-30
### Ditambahkan
- Tab **Unit Waktu**: sub-tab **Saka**, kalender lunisolar Saka rata-rata (Caitra-initial, amānta) dari Kali Ahargaṇa. Tiga mode masukan (tanggal, KA, tanggal Saka), tujuh aturan (Kali, Varāhamihira dua aturan, Khaṇḍakhādyaka, Karaṇaprakāśa, Karaṇakutūhala, Grahalāghava), empat set parameter, dan koreksi interkalasi k.
- 19 uji mandiri Saka di sub-tab **Audit** (epok KA, contoh Bag 2003, contoh Uma & Rao 2018).
- `CITATIONS.md`: bagian satuan waktu dan kalender Saka India (Hayashi 2017; Bag 2003; Uma & Rao 2018).

### Diubah
- Ukuran berkas sekitar 7,7 MB. Nama berkas tetap, sehingga `sw.js` dan `index.html` tidak berubah.

## [R2026_10] — 2026-10-28
### Ditambahkan
- **PWA**: dapat dipasang di layar utama dan berjalan offline (`manifest.webmanifest`, `sw.js`, `index.html`), beserta logo dan set ikon baru.
- Lapisan **EOP IERS**: DUT1 (UT1 − UTC) dan gerak kutub (xp, yp) diterapkan pada vektor pengamat dan alt/az; DUT1 manual opsional.
- Kartu **Orientasi Bumi (EOP)** di halaman Referensi: cakupan data C04, Bulletin A rapid, dan Bulletin A prediksi (MJD dan tanggal), serta keterangan pembaruan terakhir.
- Tab **Tanggal**: ΔT ditampilkan sebagai TT − UT1. Di dalam rentang tabel EOP juga tampil TT − UTC, UT1 − UTC, dan sumber UT1; di luar rentang tampil ΔT model.
- `update_eop.py`: skrip (Python 3 / Pydroid 3) untuk memperbarui blok data EOP di dalam berkas HTML dari berkas IERS EOP 20 C04 dan Bulletin A, tanpa membangun ulang aplikasi.

### Diubah
- Data EOP diperbarui: C04 sampai MJD 61309 (2026-09-26); Bulletin A No. 043 (22 Oktober 2026) rapid sampai MJD 61335, prediksi sampai MJD 61700.

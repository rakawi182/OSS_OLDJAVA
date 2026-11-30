# Sitasi dan sumber

Daftar pustaka dan sumber data yang mendasari OSS ΩLDJAVA-astro. Kutipan lengkap dan peran tiap sumber di dalam aplikasi ada di halaman **Referensi**.

Untuk mengutip aplikasi ini, lihat [`CITATION.cff`](CITATION.cff).

## Ephemeris dan astronomi modern

- Moisson, X. & Bretagnon, P. (2001). Analytical planetary solution VSOP2000. *Celestial Mechanics and Dynamical Astronomy*, 80, 205–213. Sumber seri **IPS2000** (Bumi–Bulan barycenter, 3.607 suku) yang dipakai untuk Matahari pada 500–2498 M.
- Bretagnon, P. & Francou, G. (1988). Planetary theories in rectangular and spherical variables: VSOP87 solutions. *Astronomy & Astrophysics*, 202, 309–315.
- Chapront, J. & Francou, G. (2002). *Lunar solution ELP, version ELP/MPP02*. Observatoire de Paris, SYRTE (UMR 8630/CNRS); catatan `elpmpp02.pdf`, berkas deret `ELP_MAIN.S1–S3`, `ELP_PERT.S1–S3`, dan `ELPMPP02.for`. Mesin Bulan OSS saat ini.
- Chapront, J. & Francou, G. (2003). The lunar theory ELP revisited. Introduction of new planetary perturbations. *Astronomy & Astrophysics*, 404, 735–742.
- Bidart, P. (2001). Perturbasi planet MPP01 (perturbasi planet langsung dan tak langsung yang dipakai ELP/MPP02), dikutip melalui Chapront & Francou (2002, 2003).
- Chapront-Touzé, M. & Chapront, J. (1983). The lunar ephemeris ELP 2000 (mesin lama OSS, kini hanya sebagai pembanding). *Astronomy & Astrophysics*, 124(1), 50–62.
- Chapront-Touzé, M., Chapront, J. & Francou, G. (1985; cetak ulang 2001). *Lunar solution ELP, version ELP 2000-82B*. Observatoire de Paris – SYRTE.
- Chapront-Touzé, M. & Chapront, J. (1987). ELP2000-85 : une solution du mouvement de la Lune couvrant la période historique. *Notes Scientifiques et Techniques du Bureau des Longitudes*, S021.
- Chapront, J., Chapront-Touzé, M. & Francou, G. (2002). A new determination of lunar orbital parameters, precession constant and tidal acceleration from LLR measurements. *Astronomy & Astrophysics*, 387, 700–709.
- Williams, J.G. & Boggs, D.H. (2016). Secular tidal changes in lunar orbit and Earth rotation. *Celestial Mechanics and Dynamical Astronomy*, 126, 89–129. DOI: [10.1007/s10569-016-9702-3](https://doi.org/10.1007/s10569-016-9702-3)
- Park, R.S., Folkner, W.M., Williams, J.G. & Boggs, D.H. (2021). The JPL Planetary and Lunar Ephemerides DE440 and DE441. *The Astronomical Journal*, 161, 105. DOI: [10.3847/1538-3881/abd414](https://doi.org/10.3847/1538-3881/abd414)
- Giorgini, J.D. et al. (1996). JPL's On-Line Solar System Data Service. *Bulletin of the American Astronomical Society*, 28, 1158. Layanan JPL Horizons (API), sumber data acuan uji silang DE441.
- Petit, G. & Luzum, B. (eds.) (2010). *IERS Conventions (2010)*. IERS Technical Note No. 36. Verlag des Bundesamts für Kartographie und Geodäsie, Frankfurt am Main.
- Meeus, J. (1998). *Astronomical Algorithms* (2nd ed.). Willmann-Bell, Richmond.
- Bennett, G.G. (1982). The calculation of astronomical refraction in marine navigation. *Journal of Navigation*, 35(2), 255–259.
- Laskar, J. (1986). Secular terms of classical planetary theories using the results of general theory (presesi akumulasi pA).

## Presesi, nutasi, dan kerangka acuan

- Wallace, P.T. & Capitaine, N. (2006). Precession-nutation procedures consistent with IAU 2006 resolutions. *Astronomy & Astrophysics*, 459, 981.
- Capitaine, N., Wallace, P.T. & Chapront, J. (2003). Expressions for IAU 2000 precession quantities (model P03). *Astronomy & Astrophysics*, 412, 567.
- Capitaine, N., Wallace, P.T. & Chapront, J. (2005). *Astronomy & Astrophysics*, 432, 355 (koreksi konsistensi IAU 2006).
- Mathews, P.M., Herring, T.A. & Buffett, B.A. (2002). Nutasi IAU 2000A.
- Herring, T.A., Mathews, P.M. & Buffett, B.A. (2002). Modeling of nutation-precession: Very long baseline interferometry results. *Journal of Geophysical Research*, 107(B4), 2069. Sumber koreksi Δp = −0,29965″/abad pada bujur Bulan.

## Rotasi Bumi, ΔT, dan eklips

- Morrison, L.V., Stephenson, F.R., Hohenkerk, C.Y. & Zawilski, M. (2021). Addendum 2020 to "Measurement of the Earth's rotation: 720 BC to AD 2015". *Proceedings of the Royal Society A*, 477, 20200776. DOI: [10.1098/rspa.2020.0776](https://doi.org/10.1098/rspa.2020.0776)
- IERS Earth Orientation Centre. EOP (IERS) C01, berkas `eopc01_iau2000.1846-now` (UT1−TAI). Dipakai untuk ΔT = 32,184 − (UT1−TAI) pada 1956–1972.
- Stephenson, F.R., Morrison, L.V. & Hohenkerk, C.Y. (2016). Measurement of the Earth's rotation: 720 BC to AD 2015. *Proceedings of the Royal Society A*, 472, 20160404. DOI: [10.1098/rspa.2016.0404](https://doi.org/10.1098/rspa.2016.0404)
- Morrison, L.V. & Stephenson, F.R. (2004). Historical values of the Earth's clock error ΔT and the calculation of eclipses. *Journal for the History of Astronomy*, 35(3), 327–336.
- Espenak, F. & Meeus, J. (2006). *Five Millennium Canon of Solar Eclipses: −1999 to +3000*. NASA/TP-2006-214141.
- Espenak, F. & Meeus, J. (2008). *Five Millennium Catalog of Solar Eclipses: −1999 to +3000*. NASA/TP-2008-214170.
- Espenak, F. & Meeus, J. (2009). *Five Millennium Canon of Lunar Eclipses: −1999 to +3000*. NASA/TP-2009-214172; *Five Millennium Catalog of Lunar Eclipses*, NASA/TP-2009-214173.
- Herald, D. & Gault, D. (2012). Lunar Occultation Archive VI/132B. Centre de Données astronomiques de Strasbourg (CDS).
- Huber, P.J. & De Meis, S. (2004). *Babylonian Eclipse Observations from 750 BC to 1 BC*. Mimesis, Milano.
- Hunger, H. (2001, 2006). Lunar and Planetary Texts; Goal Year Texts, dalam *Astronomical Diaries and Related Texts from Babylonia*, vol. V dan VI. Sachs, A.J. & Hunger, H. (1996), vol. III. Austrian Academy of Sciences, Wien.

## Data EOP (orientasi Bumi)

- IERS, **EOP (IERS) 20 C04 time series**, konsisten dengan ITRF 2020, cuplikan 0h UTC. <https://hpiers.obspm.fr/eoppc/eop/eopc04/>, <https://datacenter.iers.org/eop.php>
- IERS Rapid Service/Prediction Center, **IERS Bulletin A**. <https://datacenter.iers.org/eop.php>, <https://maia.usno.navy.mil>

## Gnomon dan astronomi India

- Ohashi, Y. (1994). Astronomical Instruments in Classical Siddhāntas. *Indian Journal of History of Science*, 29(2), 155–313.
- Kolachana, A., Mahesh, K., Montelle, C. & Ramasubramanian, K. (2018). Determination of ascensional difference in the Lagnaprakaraṇa. *Indian Journal of History of Science*, 53(3), 302–316. DOI: [10.16943/ijhs/2018/v53i3/49462](https://doi.org/10.16943/ijhs/2018/v53i3/49462)
- Kolachana, A., Mahesh, K. & Ramasubramanian, K. (2019). Determination of kālalagna in the Lagnaprakaraṇa. *Indian Journal of History of Science*, 54(1), 1–12. DOI: [10.16943/ijhs/2019/v54i1/49593](https://doi.org/10.16943/ijhs/2019/v54i1/49593)
- Kolachana, A., Mahesh, K. & Ramasubramanian, K. (2019). Precise Determination of the Ascendant in the Lagnaprakaraṇa – I. *Indian Journal of History of Science*, 54(3), 304–316. DOI: [10.16943/ijhs/2019/v54i3/49741](https://doi.org/10.16943/ijhs/2019/v54i3/49741)
- Pingree, D. (1981). *Jyotiḥśāstra: Astral and Mathematical Literature*. A History of Indian Literature. Harrassowitz, Wiesbaden.

Teks primer yang dirujuk lewat Ohashi (1994): Sūryasiddhānta; Brahmagupta, *Brahmasphuṭasiddhānta*; Sphujidhvaja, *Yavana-jātaka*; Varāhamihira, *Pañcasiddhāntikā*; Mahāvīra, *Gaṇita-sāra-saṅgraha*; Śrīpati, *Siddhānta-śekhara*; Bhāskara II, *Siddhānta-śiromaṇi*.

## Satuan waktu dan kalender Saka India

- Subbarayappa, B.V. & Sarma, K.V. (1985). *Indian Astronomy: A Source-Book*. Nehru Centre, Bombay.
- Hayashi, T. (2017). The Units of Time in Ancient and Medieval India. *History of Science in South Asia*, 5.1, 1–116 (CC BY-SA 4.0). Sumber tabel rasio satuan waktu di tab Unit Waktu.
- Bag, A.K. (2003). Luni-solar calendar, Kali Ahargana and Julian days. *Indian Journal of History of Science*, 38(1), 17–37. Sumber aturan Kali Ahargaṇa dan contoh uji panel Saka.
- Uma, S.K. & Rao, S.B. (2018). Ahargaṇa in Makarandasāriṇī and other Indian astronomical texts. *Indian Journal of History of Science*, 53(1), 16–32. DOI: [10.16943/ijhs/2018/v53i1/49361](https://doi.org/10.16943/ijhs/2018/v53i1/49361). Sumber aturan dan contoh Grahalāghava.

Teks primer yang dirujuk lewat Hayashi (2017) dan Bag (2003): Vedāṅgajyotiṣa; Śatapathabrāhmaṇa; Abhidharmakośa; Āryabhaṭīya; Bhāskara I, *Mahābhāskarīya*; Brahmagupta, *Brahmasphuṭasiddhānta* dan *Khaṇḍakhādyaka*; Sūryasiddhānta; Varāhamihira, *Pañcasiddhāntikā*; Vaṭeśvara, *Vaṭeśvarasiddhānta*; Bhāskara II, *Siddhāntaśiromaṇi* dan *Karaṇakutūhala*; Brahmadeva, *Karaṇaprakāśa*; Gaṇeśa Daivajña, *Grahalāghava*.

## Bintang, nakṣatra, dan yogatārā

- van Leeuwen, F. (2007). *Hipparcos, the New Reduction of the Raw Data*. Astrophysics and Space Science Library 350. Springer, Dordrecht. Katalog CDS I/311 (`hip2.dat`).
- van Leeuwen, F. (2007). Validation of the new Hipparcos reduction. *Astronomy & Astrophysics*, 474, 653–664. DOI: [10.1051/0004-6361:20078357](https://doi.org/10.1051/0004-6361:20078357)
- Brandt, T.D. (2021). The Hipparcos–Gaia Catalog of Accelerations: Gaia EDR3 edition. *The Astrophysical Journal Supplement Series*, 254, 42. Katalog CDS J/ApJS/254/42.
- ESA (1997). *The Hipparcos and Tycho Catalogues*. ESA SP-1200. ESA Publications Division, Noordwijk (magnitudo V dan Variability Annex, Vol. 11).
- Samus, N.N. et al. (2017). *General Catalogue of Variable Stars*, GCVS 5.1. Katalog CDS B/gcvs.
- Delporte, E. (1930), batas konstelasi IAU, ditabulasikan oleh Roman, N.G. (1987). Katalog CDS VI/42.
- Lieske, J.H., Lederle, T., Fricke, W. & Morando, B. (1977). Expressions for the precession quantities based upon the IAU (1976) system of astronomical constants. *Astronomy & Astrophysics*, 58, 1–16.
- Ballesteros, F.J. (2012). New insights into black bodies. *EPL*, 97, 34008 (perkiraan warna dari B−V).
- Mukherji, K. (1969; bagian pertama 1905). *Popular Hindu Astronomy, Tārā-maṇḍalas and Nakṣatras*. Pengantar N.C. Lahiri. Nirmal Mukherjea, Calcutta.
- Roy, R.R. (2019). Sidereal Ecliptic Coordinate System of Sūryasiddhānta. *Indian Journal of History of Science*, 54(3), 287–303. DOI: [10.16943/ijhs/2019/v54i3/49740](https://doi.org/10.16943/ijhs/2019/v54i3/49740)
- Burgess, E. (1860). Translation of the Surya-Siddhanta. *Journal of the American Oriental Society*, 6, 141–498 (dikutip melalui Mukherji dan Roy).
- Schaefer, B.E. (1993). *Vistas in Astronomy*, 36, 311 (model visibilitas heliacal rising dan setting; judul dan halaman akhir perlu dilengkapi dari sumber aslinya).
- Schaefer, B.E. (1987). *Journal for the History of Astronomy*, 18, S19 (konstanta ekstingsi k dan batas mata m_z; judul dan halaman akhir perlu dilengkapi dari sumber aslinya).
- IAU Working Group on Star Names (WGSN). *Catalog of Star Names (IAU-CSN)*.
- MacRobert, A. (*Sky & Telescope*), melalui Krzywinski, M. *Constellation figures* (garis figur konstelasi).

## Kalender Jawa-Bali dan epigrafi

- Damais, L.-C. (1955). Études d'épigraphie indonésienne IV: Discussion de la date des inscriptions. *BEFEO*, 47(1), 7–290. DOI: [10.3406/befeo.1955.5406](https://doi.org/10.3406/befeo.1955.5406)
- Damais, L.-C. (1945–1958). Études d'épigraphie indonésienne. *Bulletin de l'École française d'Extrême-Orient*. Paris.
- Eade, J.C. & Gislén, L. (2000). *Early Javanese Inscriptions: A New Dating Method*. Brill, Leiden.
- Friederich, R. (1850). Voorloopig verslag van het eiland Bali. *Verhandelingen van het Bataviaasch Genootschap*.
- Gomperts, A. (1998). Sanskrit Jyotiṣa terms and Indian astronomy in Old Javanese inscriptions.
- Proudfoot, I. (2007). In search of lost time: Javanese and Balinese understanding of the Indian calendar. *Bijdragen tot de Taal-, Land- en Volkenkunde (BKI)*.
- Pigeaud, T.G.Th. (1960–1963). *Javaanse Oorkonden*. Martinus Nijhoff, 's-Gravenhage.

## Catatan lisensi data pihak ketiga

Kode OSS ΩLDJAVA berlisensi MIT, tetapi data dan seri yang tertanam berasal dari penyedia lain (IMCCE / Observatoire de Paris untuk VSOP87D dan IPS2000, SYRTE / Observatoire de Paris untuk ELP/MPP02, IERS, NASA, ESA dan CDS untuk Hipparcos, HGCA, dan GCVS, IAU WGSN, serta publikasi ilmiah di atas). Tabel rasio satuan waktu disusun dari Hayashi (2017), yang berlisensi CC BY-SA 4.0; ikuti ketentuan atribusi dan pembagian-serupa lisensi itu bila tabelnya didistribusikan terpisah. Ketentuan penggunaan dan atribusi mengikuti penyedia masing-masing. Mohon periksa syarat terbaru mereka sebelum mendistribusikan ulang data tersebut secara terpisah dari aplikasi.

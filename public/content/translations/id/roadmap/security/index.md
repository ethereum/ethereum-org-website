---
title: Ethereum yang lebih aman
description: Peta jalan Ethereum memperkuat produksi blok dan ketahanan terhadap penyensoran saat ini, sekaligus mempersiapkan protokol untuk komputer kuantum, kemajuan AI, dan operasi yang andal selama puluhan tahun.
lang: id
image: /images/roadmap/roadmap-security.png
alt: Peta jalan Ethereum
template: roadmap
summaryPoints:
  - Peningkatan penguatan jangka pendek seperti pemisahan pengusul-pembangun (PBS) yang tertanam dan daftar inklusi sedang dalam pengembangan aktif
  - Para peneliti sedang mempersiapkan kriptografi dan perangkat lunak Ethereum untuk komputer kuantum dan kemajuan AI
  - Penyederhanaan protokol menghilangkan kompleksitas dan memperkecil permukaan serangan Ethereum
---

Ethereum sudah menjadi platform [kontrak pintar](/glossary/#smart-contract) yang sangat aman dan terdesentralisasi. Peta jalan ini bertujuan untuk mempertahankannya selama puluhan tahun dengan **memperkuat jaringan saat ini sambil bersiap menghadapi ancaman yang mungkin baru muncul bertahun-tahun dari sekarang**. Peningkatan jangka pendek dilacak di [forkcast.org](https://forkcast.org), dan draf peta jalan jangka panjang dipublikasikan di [strawmap.org](https://strawmap.org).

<ExpandableCard title="Apakah Ethereum aman saat ini?" eventCategory="/roadmap/security" eventName="clicked is ethereum secure today?">

Ya. Ethereum telah berjalan terus-menerus sejak 2015 tanpa waktu henti (downtime). Peningkatan di halaman ini membuat jaringan yang sudah aman menjadi lebih sulit untuk diserang, disensor, atau diganggu.

</ExpandableCard>

## Pembangunan blok tanpa kepercayaan {#trustless-block-building}

Sebagian besar blok Ethereum saat ini dirakit melalui pembagian kerja: pembangun khusus menyusun blok paling bernilai yang mereka bisa, dan [validator](/glossary/#validator) yang mendapat giliran akan mengusulkan penawaran terbaik. Hal ini mencegah pembangunan blok profesional memusatkan [stake](/glossary/#staking) di antara operator terbesar, tetapi sejak 2022 hal ini bergantung pada perangkat lunak di luar protokol yang tidak dapat diverifikasi oleh jaringan.

**Pemisahan pengusul-pembangun yang tertanam (ePBS, atau EIP-7732)** memindahkan pemisahan ini ke dalam protokol, menghilangkan kebutuhan untuk memercayai relai, perantara pihak ketiga yang saat ini meneruskan blok antara pembangun dan validator. ePBS adalah bagian dari peningkatan [Glamsterdam](/roadmap/glamsterdam/), yang telah aktif di testnet Sepolia sejak 6 Oktober 2026. Aktivasi di testnet Hoodi [dijadwalkan pada 15 Desember 2026 pukul 19:12:24 UTC](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule). Pengembang inti telah [menetapkan secara tentatif 26 Januari 2027 untuk Mainnet](https://forkcast.org/upgrade/glamsterdam), jika peningkatan Hoodi berjalan lancar.

<ButtonLink variant="outline" href="/roadmap/pbs/">Lebih lanjut tentang pemisahan pengusul-pembangun</ButtonLink>

## Ketahanan terhadap penyensoran {#censorship-resistance}

Jaringan yang tahan terhadap penyensoran berarti tidak ada yang dapat menghentikan transaksi yang valid untuk mencapai rantai. **Daftar inklusi yang ditegakkan oleh pilihan percabangan (FOCIL, atau EIP-7805)** memberi banyak validator hak suara dalam apa yang wajib disertakan dalam sebuah blok: mereka memublikasikan daftar transaksi tertunda yang diwajibkan untuk disertakan oleh pembangun blok. Tidak ada satu pun aktor yang dapat secara diam-diam mengabaikan transaksi Anda.

FOCIL diusulkan untuk [Hegotá](/roadmap/hegota/#focil), peningkatan yang direncanakan setelah Glamsterdam, tetapi pengembang inti [menolaknya untuk Hegotá pada 10 Desember 2026](https://forkcast.org/calls/acdc/193/). Penelitian tentang mempool terenkripsi, yang akan menyembunyikan isi transaksi yang menunggu hingga transaksi tersebut dimasukkan dengan aman ke dalam sebuah blok, terus berlanjut.

## Finalitas yang lebih cepat {#faster-finality}

Bagi pengguna, [finalitas](/glossary/#finality) adalah momen ketika sebuah transaksi menjadi permanen, ketika membalikkannya akan memakan biaya ETH yang di-stake dalam jumlah sangat besar bagi penyerang. Saat ini finalitas memakan waktu sekitar 15 menit, dan **para peneliti ingin menyusutkannya secara drastis**. Pekerjaan ini dimulai sebagai finalitas slot tunggal, berevolusi menjadi finalitas tiga slot, dan sekarang berlanjut sebagai Minimmit, protokol konsensus satu putaran dalam program Lean Ethereum yang diperkenalkan pada Juli 2025. Finalitas dalam hitungan detik adalah tujuan jangka panjang pada draf peta jalan, yang menargetkan sekitar tahun 2029. Ini tetap menjadi penelitian aktif, dan belum ada peningkatan finalitas yang ditetapkan untuk suatu percabangan.

<ButtonLink variant="outline" href="/roadmap/single-slot-finality/">Lebih lanjut tentang penelitian finalitas yang lebih cepat</ButtonLink>

## Validator yang tangguh {#resilient-validators}

Sebuah validator biasanya adalah satu mesin yang memegang satu kunci penandatanganan. **Teknologi validator terdistribusi (DVT)** menggantikan mesin tunggal tersebut dengan sebuah komite mesin yang berbagi kunci dan menandatangani bersama, sehingga satu komputer yang gagal atau satu kunci yang dicuri tidak membuat validator tersebut tumbang. DVT telah aktif di produksi dan digunakan oleh operator staking dalam skala besar. Pada Januari 2026, Vitalik Buterin mengajukan varian tingkat protokol yang disederhanakan yang disebut DVT-lite; ini adalah proposal awal tanpa jadwal percabangan.

Jaringan juga melindungi dirinya sendiri melalui [keragaman klien](/developers/docs/nodes-and-clients/client-diversity/): Ethereum berjalan pada beberapa implementasi perangkat lunak yang dibangun secara independen, sehingga bug pada satu klien membiarkan sisa jaringan tetap berdiri.

Dua ide penelitian sebelumnya, view-merge dan [pemilihan pemimpin rahasia](/roadmap/secret-leader-election/), tidak lagi menjadi item peta jalan yang aktif.

<ButtonLink variant="outline" href="/staking/dvt/">Lebih lanjut tentang teknologi validator terdistribusi</ButtonLink>

## Ketahanan kuantum {#quantum-resistance}

Ethereum menggunakan [kriptografi](/glossary/#cryptography) untuk menjaga jaringan tetap aman dan melindungi dana pengguna. Pada akhirnya, beberapa metode kriptografi ini akan **rentan terhadap komputer kuantum**, yang dapat memecahkan masalah matematika tertentu secara eksponensial lebih cepat daripada mesin klasik.

**Tidak ada komputer kuantum yang dapat memecahkan kriptografi Ethereum saat ini.** Perangkat keras yang dibutuhkan belum ada dalam skala besar. Namun, penelitian terbaru menunjukkan bahwa kesenjangan tersebut menutup lebih cepat dari yang diperkirakan sebelumnya. Pada Maret 2026, Google Quantum AI menerbitkan sebuah makalah yang memperkirakan bahwa memecahkan kriptografi kurva eliptik 256-bit (jenis yang digunakan Ethereum untuk tanda tangan akun) mungkin membutuhkan sekitar 1.200 qubit logis, sekitar 20 kali lebih sedikit dari perkiraan sebelumnya.

Transisi kriptografi membutuhkan waktu bertahun-tahun untuk direncanakan dan dieksekusi dengan aman, sehingga persiapan sedang dilakukan sekarang, jauh sebelum perangkat kerasnya ada. Empat area telah diidentifikasi membutuhkan peningkatan pascakuantum: tanda tangan konsensus validator (BLS), skema komitmen yang digunakan untuk ketersediaan data (KZG), tanda tangan akun (ECDSA), dan sistem Bukti tanpa pengetahuan (ZKP) yang digunakan oleh [rollup](/glossary/#rollups).

Yayasan Ethereum membentuk **tim Keamanan Pasca-Kuantum** khusus pada Januari 2026, dan pekerjaannya dilacak secara publik di [pq.ethereum.org](https://pq.ethereum.org). Pekerjaan aktif mencakup tanda tangan validator berbasis hash (leanXMSS) yang dipasangkan dengan zkVM minimal (leanVM) yang menggabungkan tanda tangan aman kuantum yang lebih besar secara efisien, dan, per Desember 2026, tiga jaringan pengujian pasca-kuantum.

[Frame Transactions (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) [dijadwalkan untuk disertakan dalam Hegotá](https://eips.ethereum.org/EIPS/eip-8081). Ini akan memungkinkan akun memilih cara memverifikasi transaksi melalui [abstraksi akun](/roadmap/account-abstraction/) bawaan, memberikan dompet jalur untuk mengadopsi tanda tangan yang aman dari kuantum. Itu adalah satu langkah, bukan migrasi di seluruh jaringan.

Per Desember 2026, [target dalam rencana pasca-kuantum Ethereum](https://pq.ethereum.org/plan/) adalah paruh pertama tahun 2027 untuk lapisan dasar Ethereum pasca-kuantum, dimulai dengan akun opsional yang aman dari kuantum di Hegotá. Bagaimana validator akan beralih ke tanda tangan yang aman dari kuantum, dan pada peningkatan mana, belum diputuskan. Ini adalah target, bukan tanggal peningkatan yang telah dikonfirmasi atau tenggat waktu bagi pengguna dompet.

<ExpandableCard title="Bisakah komputer kuantum mencuri ETH saya saat ini?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

Tidak. Tidak ada komputer kuantum saat ini yang dapat memecahkan kriptografi Ethereum. Tidak ada yang tahu kapan mesin yang mumpuni akan ada, jadi Ethereum bersiap jauh-jauh hari. Ketika dompet pasca-kuantum tersedia, perangkat lunak dompet akan memandu Anda melalui migrasi. Untuk saat ini, sebagian besar pemegang tidak perlu melakukan apa pun. Jika Anda memegang ETH dalam jumlah yang signifikan atau memegang kunci untuk orang lain, [periksa panduan pasca-kuantum terbaru untuk mengetahui apa yang harus dilakukan sekarang](https://pq.ethereum.org/for-you/).

</ExpandableCard>

<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">Lebih lanjut tentang ketahanan kuantum</ButtonLink>

## Ketahanan AI {#ai-resilience}

Model AI sekarang menemukan bug dalam perangkat lunak produksi lebih cepat daripada yang dapat ditinjau oleh manusia, dan mereka mulai meningkatkan algoritma yang telah berusia puluhan tahun. Hal itu memberi tekanan pada perangkat lunak Ethereum dan matematika di balik kriptografinya. Tidak seperti serangan kuantum, algoritma yang lebih baik tidak memerlukan jenis perangkat keras baru.

**Tidak ada teknik AI yang diketahui publik yang dapat memecahkan tanda tangan Ethereum saat ini.** Namun Yayasan Ethereum sekarang memperlakukan AI sebagai ancaman yang lebih mendesak dari keduanya, dan pada Desember 2026 mereka menjadikan keamanan pascakuantum dan AI sebagai prioritas utama bagi seluruh stafnya. Responsnya adalah penguatan: beralih ke kriptografi berbasis hash yang konservatif, verifikasi formal komponen inti, dan banyak tim klien independen, sehingga bug pada satu klien tidak menumbangkan jaringan.

<ButtonLink variant="outline" href="/roadmap/security/ai-resilience/">Lebih lanjut tentang ketahanan AI</ButtonLink>

## Protokol yang lebih sederhana dan lebih efisien {#simpler-and-more-efficient-protocol}

Kompleksitas menciptakan peluang untuk bug dan kerentanan. Bagian dari peta jalan berfokus pada **menyederhanakan Ethereum dan menghapus utang teknis** sehingga protokol lebih mudah dipelihara, diaudit, dan dipahami. Protokol yang lebih sederhana juga memberi penyerang lebih sedikit permukaan untuk diselidiki.

Telah dirilis sejauh ini:

- **[Pectra (Mei 2025)](/roadmap/pectra/)**: Memperkenalkan EIP-7702, yang memungkinkan akun yang dimiliki secara eksternal mendelegasikan ke kode kontrak pintar, sebuah batu loncatan menuju abstraksi akun penuh.
- **[Fusaka (Desember 2025)](/roadmap/fusaka/)**: Menerapkan PeerDAS (EIP-7594), yang mendistribusikan beban kerja ketersediaan data ke seluruh jaringan. Juga meningkatkan parameter blob, memperluas laju pemrosesan data untuk rollup.
- **[Dencun (Maret 2024)](/roadmap/dencun/)**: Memperkenalkan transaksi blob (EIP-4844) untuk data rollup yang lebih murah dan membatasi `SELFDESTRUCT` (EIP-6780) untuk menghilangkan sumber kompleksitas yang telah lama ada.
- **[Shapella (April 2023)](/staking/withdrawals/)**: Memungkinkan validator untuk menarik ETH yang di-stake (EIP-4895), menghilangkan kendala awal dari staking [Bukti Kepemilikan (PoS)](/glossary/#pos).
- **London (Agustus 2021)**: Merombak penetapan harga gas dengan EIP-1559, memperkenalkan biaya dasar dan mekanisme bakar untuk biaya transaksi yang lebih dapat diprediksi.

Sedang berlangsung:

- **Glamsterdam (aktif di Sepolia)**: Peningkatan ini mencakup ePBS (EIP-7732), daftar akses tingkat blok (EIP-7928), dan perubahan pada penetapan harga gas. Aktivasi Hoodi dijadwalkan pada 15 Desember 2026, dan Mainnet ditetapkan secara tentatif pada 26 Januari 2027.
- **Hegotá (dalam perencanaan)**: Transaksi bingkai (EIP-8141) dan pendaftaran kunci pasca-kuantum untuk validator (EIP-8483) adalah di antara perubahan yang dijadwalkan untuk disertakan. FOCIL (EIP-7805) ditolak untuk Hegotá pada Desember 2026.
- **Sedang berjalan**: Upaya untuk menyederhanakan [EVM](/developers/docs/evm/), menyelaraskan implementasi klien, dan menghapus fitur yang tidak lagi digunakan terus berlanjut di seluruh tim klien. Pekerjaan pada [ketiadaan state](/roadmap/statelessness/) (memungkinkan peserta memverifikasi rantai tanpa menyimpan semua datanya) sedang didesain ulang di sekitar pohon hash biner yang aman dari kuantum, yang akan menggantikan desain [pohon Verkle](/roadmap/verkle-trees/) sebelumnya. Pendekatan akhir belum dikonfirmasi.

## Kemajuan saat ini {#current-progress}

Per Desember 2026:

- **Pembuatan blok dan ketahanan terhadap penyensoran**: ePBS dan daftar akses tingkat blok telah aktif di Sepolia sebagai bagian dari Glamsterdam. FOCIL ditolak untuk Hegotá pada Desember 2026.
- **Finalitas**: Minimmit dan pekerjaan konsensus Lean Ethereum yang lebih luas tetap dalam penelitian aktif tanpa penetapan percabangan apa pun.
- **Ketahanan kuantum**: Pekerjaan pada tanda tangan validator pascakuantum dan bukti konsensus terus berlanjut. Lihat [kapan perubahan pascakuantum diharapkan tiba](/roadmap/security/quantum-resistance/#timeline).
- **Penyederhanaan**: Pectra dan Fusaka telah dirilis; Glamsterdam dan Hegotá membawa putaran pembersihan berikutnya.

Belum ada bagian dari pekerjaan ini yang selesai, dan semua garis waktu adalah perkiraan yang dapat bergeser.

## Bacaan lebih lanjut {#further-reading}

- [Forkcast: Pelacak peningkatan jaringan Ethereum](https://forkcast.org)
- [Strawmap: draf peta jalan L1 Ethereum](https://strawmap.org) - _Arsitektur EF_
- [Ethereum Pascakuantum](https://pq.ethereum.org) - _Yayasan Ethereum_
- [Pelacak peta jalan Lean Ethereum](https://leanroadmap.org) - _ReamLabs_
- [Bukti Kepemilikan (PoS) dan finalitas](/developers/docs/consensus-mechanisms/pos/#finality)
- [EVM](/developers/docs/evm/)

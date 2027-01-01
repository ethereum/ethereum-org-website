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

**Pemisahan pengusul-pembangun yang tertanam (ePBS, atau EIP-7732)** memindahkan pemisahan ini ke dalam protokol, menghilangkan kebutuhan untuk memercayai relai, perantara pihak ketiga yang saat ini meneruskan blok antara pembangun dan validator. ePBS adalah bagian dari peningkatan [Glamsterdam](/roadmap/glamsterdam/), yang telah aktif di testnet Sepolia sejak 6 Oktober 2026 dan di [testnet Hoodi](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule) sejak 15 Desember 2026. [Aktivasi Mainnet dijadwalkan pada 26 Januari 2027](https://forkcast.org/upgrade/glamsterdam).

<ButtonLink variant="outline" href="/roadmap/pbs/">Lebih lanjut tentang pemisahan pengusul-pembangun</ButtonLink>

## Ketahanan terhadap penyensoran {#censorship-resistance}

Jaringan yang tahan terhadap penyensoran berarti tidak ada yang dapat menghentikan transaksi yang valid untuk mencapai rantai. **Daftar inklusi yang ditegakkan oleh pilihan percabangan (FOCIL, atau EIP-7805)** memberi banyak validator hak suara dalam apa yang wajib disertakan dalam sebuah blok: mereka memublikasikan daftar transaksi tertunda yang diwajibkan untuk disertakan oleh pembangun blok. Tidak ada satu pun aktor yang dapat secara diam-diam mengabaikan transaksi Anda.

FOCIL diusulkan untuk [Hegotá](/roadmap/hegota/#focil), peningkatan gabungan yang awalnya direncanakan setelah Glamsterdam, tetapi pengembang inti [menolaknya untuk Hegotá pada 10 Desember 2026](https://forkcast.org/calls/acdc/193/). Penelitian tentang mempool terenkripsi, yang akan menyembunyikan isi transaksi yang menunggu hingga transaksi tersebut dimasukkan dengan aman ke dalam sebuah blok, terus berlanjut.

## Finalitas yang lebih cepat {#faster-finality}

Bagi pengguna, [finalitas](/glossary/#finality) adalah momen ketika sebuah transaksi menjadi permanen, ketika membalikkannya akan mensyaratkan penyerang untuk mengendalikan ETH yang di-stake dalam jumlah sangat besar. Saat ini finalitas memakan waktu sekitar 15 menit, dan **para peneliti ingin menyusutkannya secara drastis**. Penelitian telah mengeksplorasi beberapa desain, termasuk finalitas slot tunggal, finalitas tiga slot, dan Minimmit, sebuah protokol di mana sebuah blok dapat difinalisasi setelah satu putaran pemungutan suara. Pada September 2026, klaster Protokol EF menamai ["konsensus terpisah"](https://blog.ethereum.org/2026/09/07/protocol-priorities#fast-finality), yang memisahkan finalitas dari produksi blok, sebagai arah desainnya untuk finalitas yang lebih cepat. Keamanan pasca-kuantum sejak itu menjadi prioritas: pada Desember 2026, pengembang inti [mengesampingkan konsensus terpisah untuk jangka pendek](https://forkcast.org/calls/acdc/193/) dan [memilih perubahan pasca-kuantum sementara pada cara validator memberikan suara](https://forkcast.org/calls/acdc/194/) sebagai fitur utama dari peningkatan Izar yang akan datang. Finalitas dalam hitungan detik tetap menjadi tujuan jangka panjang pada [strawmap](https://strawmap.org/), dan belum ada peningkatan untuk mempercepat finalitas yang dijadwalkan.

Sebagai tindakan pencegahan terhadap tanda tangan validator yang dipalsukan, penalti otomatis (pemotongan) untuk validator yang menandatangani suara yang bertentangan dijadwalkan untuk dijeda di Mainnet dari 7 Januari 2027 hingga [peningkatan Izar](/roadmap/security/quantum-resistance/#timeline) memindahkan validator ke tanda tangan yang aman dari kuantum ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)). Jumlah ETH yang di-stake yang dibutuhkan untuk memfinalisasi blok yang bertentangan tidak berubah. Validator masih dapat kehilangan stake karena mengusulkan dua blok yang berbeda untuk slot yang sama, dan komunitas masih dapat menghukum penyerang melalui peningkatan terkoordinasi jika disetujui. [Validator perlu memperbarui klien mereka](/staking/#validator-notice) sebelum 7 Januari 2027.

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

Yayasan Ethereum membentuk **tim Keamanan Pasca-Kuantum** khusus pada Januari 2026, dan pekerjaannya dilacak secara publik di [pq.ethereum.org](https://pq.ethereum.org). Pekerjaan aktif mencakup tanda tangan validator berbasis hash (leanXMSS) yang dipasangkan dengan zkVM minimal (leanVM) yang menggabungkan tanda tangan aman kuantum yang lebih besar secara efisien, dan, per Desember 2026, beberapa jaringan pengujian pasca-kuantum.

[Frame Transactions (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) [dijadwalkan untuk peningkatan Bogotá yang direncanakan](/roadmap/hegota/#frame-transactions). Ini akan memungkinkan akun memilih cara memverifikasi transaksi melalui [abstraksi akun](/roadmap/account-abstraction/) bawaan, memberikan dompet jalur untuk mengadopsi tanda tangan yang aman dari kuantum. Itu adalah satu langkah, bukan migrasi di seluruh jaringan.

Validator direncanakan untuk menjadi yang pertama. Dengan Heze dan pendamping lapisan eksekusi, mereka dapat mendaftarkan kunci baru. Di Izar, mereka akan beralih ke tanda tangan tahan kuantum. Kedua peningkatan tersebut belum memiliki tanggal yang dikonfirmasi. Perubahan opsional untuk akun menyusul di Bogotá, yang sedang diupayakan oleh pengembang inti untuk akhir kuartal pertama atau awal kuartal kedua tahun 2027. Itu juga bukan tanggal yang dikonfirmasi. [Lihat linimasa pasca-kuantum selengkapnya](/roadmap/security/quantum-resistance/#timeline).

Ethlabs telah menetapkan [target paruh pertama tahun 2027](https://pq.ethereum.org/plan/) untuk transisi yang lebih luas. Ini bukan tenggat waktu bagi pengguna dompet, dan dompet, aplikasi, serta jaringan [lapisan 2](/layer-2/) akan mengadopsi metode baru dengan kecepatan mereka sendiri.

<ExpandableCard title="Bisakah komputer kuantum mencuri ETH saya saat ini?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

Tidak. Tidak ada komputer kuantum saat ini yang dapat memecahkan kriptografi Ethereum. Tidak ada yang tahu kapan mesin yang mumpuni akan ada, jadi Ethereum bersiap jauh-jauh hari. Untuk saat ini, sebagian besar pemegang ETH tidak perlu melakukan apa pun terkait komputasi kuantum. Cara baru untuk mengamankan akun sedang direncanakan, tetapi dukungan akan bervariasi menurut dompet, jadi ikuti pengumuman resmi dompet Anda. Jika Anda memegang ETH dalam jumlah yang signifikan atau memegang kunci untuk orang lain, [periksa panduan pasca-kuantum terbaru untuk mengetahui apa yang harus dilakukan sekarang](https://pq.ethereum.org/for-you/).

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

- **[Glamsterdam](/roadmap/glamsterdam/) (aktif di Sepolia dan Hoodi)**: Peningkatan ini mencakup ePBS (EIP-7732), daftar akses tingkat blok (EIP-7928), dan perubahan pada penetapan harga gas. Aktivasi Mainnet dijadwalkan pada 26 Januari 2027.
- **[Heze, Izar, dan Bogotá](/roadmap/hegota/#stages) (dalam perencanaan)**: Heze dan pendamping lapisan eksekusi membawa pendaftaran kunci pasca-kuantum (EIP-8483). Izar memindahkan validator ke tanda tangan pasca-kuantum. Transaksi bingkai (EIP-8141) menyusul di Bogotá. Pekerjaan ini awalnya direncanakan sebagai satu peningkatan yang disebut Hegotá. FOCIL (EIP-7805) ditolak untuk Hegotá pada Desember 2026.
- **Sedang berjalan**: Upaya untuk menyederhanakan [EVM](/developers/docs/evm/), menyelaraskan implementasi klien, dan menghapus fitur yang tidak lagi digunakan terus berlanjut di seluruh tim klien. Pekerjaan pada [ketiadaan state](/roadmap/statelessness/) (memungkinkan peserta memverifikasi rantai tanpa menyimpan semua datanya) sedang didesain ulang di sekitar pohon hash biner yang aman dari kuantum, yang akan menggantikan desain [pohon Verkle](/roadmap/verkle-trees/) sebelumnya. Pendekatan akhir belum dikonfirmasi.

## Kemajuan saat ini {#current-progress}

Per Desember 2026:

- **Pembuatan blok dan ketahanan terhadap penyensoran**: ePBS dan daftar akses tingkat blok telah aktif di testnet Sepolia dan Hoodi sebagai bagian dari Glamsterdam. FOCIL ditolak untuk Hegotá pada Desember 2026.
- **Finalitas**: Finalitas yang lebih cepat sekarang hadir setelah pekerjaan pasca-kuantum. Pengembang inti mengesampingkan konsensus terpisah untuk jangka pendek pada Desember 2026, dan belum ada peningkatan untuk mempercepat finalitas yang dijadwalkan.
- **Ketahanan kuantum**: Pekerjaan pada tanda tangan validator pascakuantum dan bukti konsensus terus berlanjut. Lihat [kapan perubahan pascakuantum diharapkan tiba](/roadmap/security/quantum-resistance/#timeline).
- **Penyederhanaan**: Pectra dan Fusaka telah dirilis; Glamsterdam dan Heze membawa putaran pembersihan berikutnya.

Belum ada bagian dari pekerjaan ini yang selesai, dan semua garis waktu adalah perkiraan yang dapat bergeser.

## Bacaan lebih lanjut {#further-reading}

- [Bagaimana komputasi kuantum dan AI dapat mengubah keamanan digital](/pqai/)
- [Forkcast: Pelacak peningkatan jaringan Ethereum](https://forkcast.org)
- [Strawmap: draf peta jalan L1 Ethereum](https://strawmap.org) - _Arsitektur EF_
- [Ethereum Pascakuantum](https://pq.ethereum.org) - _Yayasan Ethereum_
- [Pelacak peta jalan Lean Ethereum](https://leanroadmap.org) - _ReamLabs_
- [Bukti Kepemilikan (PoS) dan finalitas](/developers/docs/consensus-mechanisms/pos/#finality)
- [EVM](/developers/docs/evm/)

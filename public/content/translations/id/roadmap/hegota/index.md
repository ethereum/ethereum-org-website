---
title: "Hegotá: dari satu peningkatan menjadi beberapa peningkatan"
metaTitle: "Hegotá: rencana Heze, Izar, dan Bogotá yang direvisi"
description: "Hegotá adalah rencana awal untuk satu peningkatan Ethereum yang menggabungkan Heze dan Bogotá. Lihat mengapa pengembang inti memisahkan pekerjaan tersebut, dan apa yang direncanakan untuk dibawa oleh masing-masing Heze, Izar, dan Bogotá."
lang: id
template: upgrade
---

Hegotá pada awalnya direncanakan sebagai satu peningkatan jaringan [Ethereum](/) yang menggabungkan Heze dan Bogotá. Pada 29 Desember 2026, pengembang inti [sepakat untuk memisahkan registrasi kunci validator dari transaksi frame](https://forkcast.org/calls/acde/252/), sehingga validator dapat bertransisi terlebih dahulu. Rencana yang direvisi terdiri dari Heze dan pendamping lapisan eksekusi, diikuti oleh Izar dan kemudian Bogotá.

Nama "Hegotá" menggabungkan "Heze" (peningkatan lapisan konsensus, dinamai dari sebuah bintang) dan "Bogotá" (peningkatan lapisan eksekusi, dinamai dari lokasi Devcon sebelumnya). Nama ini sekarang mendeskripsikan rencana awal, bukan aktivasi jaringan yang akan datang. Semua peningkatan ini akan hadir setelah [Glamsterdam](/roadmap/glamsterdam/), yang dijadwalkan untuk Mainnet pada 26 Januari 2027.

## Rencana yang direvisi {#stages}

1. **Heze, dengan pendamping lapisan eksekusi**: memungkinkan validator dan pembangun blok [mendaftarkan kunci pasca-kuantum](#heze). Percabangan pendamping belum memiliki nama. Belum ada tanggal Mainnet yang ditetapkan: [Forkcast](https://forkcast.org/upgrade/heze/) memproyeksikan kuartal pertama 2027 sebagai perkiraan pengerjaan, bukan keputusan.
2. **Izar**: [memindahkan validator ke tanda tangan pasca-kuantum](/roadmap/security/quantum-resistance/#timeline) dengan desain sementara yang disebut PQ Orbit. Ini kemungkinan hanya akan mengubah lapisan konsensus. Belum ada tanggal Mainnet yang ditetapkan: [Forkcast](https://forkcast.org/upgrade/izar/) juga memproyeksikan kuartal pertama 2027, setelah Heze, sebagai perkiraan pengerjaan.
3. **Bogotá**: membawa [transaksi frame](#frame-transactions) dan perubahan akun terkait ke lapisan eksekusi. Pada panggilan 29 Desember, pengembang inti mempertahankan target pengerjaan pada akhir kuartal pertama atau awal kuartal kedua 2027. Itu bukan tanggal yang dikonfirmasi. Peningkatan lapisan konsensus yang cocok diharapkan, tetapi nama dan isinya belum diselesaikan.

## Perubahan yang direncanakan untuk Heze dan pendampingnya {#heze}

Registrasi kunci pasca-kuantum (EIP-8483) memerlukan perubahan pada kedua lapisan, dan merupakan satu-satunya EIP yang direncanakan untuk pendamping lapisan eksekusi. Perubahan lainnya ada pada lapisan konsensus.

- **Registrasi kunci pasca-kuantum ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483))**: Memberikan [validator](/glossary/#validator) dan pembangun blok cara untuk mendaftarkan kunci pasca-kuantum sebelum diperlukan. Ini adalah persiapan, bukan peralihan itu sendiri: mendaftarkan kunci tidak mengubah cara siapa pun menandatangani saat ini.
- **Tidak ada validator 0x00 baru ([EIP-8365](https://eips.ethereum.org/EIPS/eip-8365))**: Mencegah setoran membuat validator baru dengan [kredensial penarikan](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/) `0x00` asli. Aturan ini berlaku ketika setoran diproses, sehingga juga mencakup setoran yang masih menunggu ketika peningkatan diaktivasi. Di bawah spesifikasi saat ini, ETH dalam setoran yang ditolak tidak dapat dipulihkan. Validator `0x00` yang ada tidak terpengaruh: mereka dapat terus memvalidasi, menerima top-up, dan beralih ke kredensial penarikan eksekusi.
- **Pembersihan Rantai suar ([EIP-8015](https://eips.ethereum.org/EIPS/eip-8015))**: Menghapus bidang setoran lama dan `eth1data` dari Rantai suar yang tidak lagi diperlukan sejak setoran dipindahkan ke dalam protokol di [Pectra](/roadmap/pectra/).

### Siapa yang mendaftarkan kunci {#registration}

Dua peran terlibat, dan mereka dapat dimiliki oleh orang yang berbeda:

- **Operator** menjalankan validator, dan menyiapkan kunci pasca-kuantum baru.
- **Pengendali alamat penarikan** mengotorisasi registrasi. Ini harus dikirim dari alamat dalam kredensial penarikan validator.

Validator dengan kredensial penarikan `0x01` atau `0x02` dapat mendaftar. Validator yang masih memiliki kredensial `0x00` harus beralih ke kredensial penarikan eksekusi terlebih dahulu.

Apa yang terjadi pada validator yang tidak mendaftar diputuskan oleh Izar, bukan Heze. [Draf Izar saat ini (EIP-8558)](https://eips.ethereum.org/EIPS/eip-8558) hanya akan mempertahankan validator tetap aktif jika memiliki registrasi yang difinalisasi atau konsolidasi yang valid ke validator lain. Yang lain akan dikeluarkan. Validator yang dikeluarkan dengan kredensial `0x00` tidak memiliki alamat penarikan, sehingga dananya akan tetap terkunci. Batas waktu registrasi dan aturan untuk registrasi terlambat masih terbuka.

Registrasi belum aktif. [Periksa pemberitahuan untuk validator](/staking/#validator-notice).

## Transaksi frame, direncanakan untuk Bogotá {#frame-transactions}

<EipTag upgrade="bogota" id={8141} />

Transaksi frame (EIP-8141) memperkenalkan jenis transaksi yang memisahkan langkah-langkah pemeriksaan otorisasi, persetujuan pembayaran gas, dan pelaksanaan tindakan yang diminta.

Sebagian besar akun Ethereum saat ini bergantung pada tanda tangan dari satu kunci privat untuk mengirimkan transaksi. [Abstraksi akun](/roadmap/account-abstraction/) telah memungkinkan pengguna untuk mengadopsi aturan dompet yang lebih fleksibel melalui kontrak pintar dan alat lainnya. Transaksi frame dibangun di atas pekerjaan tersebut dengan memungkinkan akun untuk menentukan bagaimana transaksi disetujui dan bagaimana biaya dibayarkan di dalam protokol.

Hal ini memberikan pengembang dompet lebih banyak fleksibilitas untuk mendukung fitur-fitur seperti rotasi kunci, persetujuan ganda, pemrosesan batch tindakan, dan pembayaran biaya transaksi atas nama pengguna. Ini juga menyediakan jalur bagi akun untuk mengadopsi skema tanda tangan yang dirancang untuk menahan serangan kuantum.

Dompet dan transaksi yang ada tidak secara otomatis menjadi tahan kuantum ketika Bogotá diaktivasi. Akun harus ikut serta, dompet perlu mendukung jenis transaksi baru dan mekanisme migrasi, dan aplikasi yang bergantung pada tanda tangan akun asli mungkin memerlukan perubahan. Untuk transisi jaringan yang lebih luas, lihat [rencana pasca-kuantum Ethereum](https://pq.ethereum.org/plan/).

## Perubahan lain yang direncanakan untuk Bogotá {#other-scheduled-changes}

Mengadopsi jenis tanda tangan baru dan memensiunkan kunci lama adalah langkah yang terpisah. Kunci asli akun dapat digunakan dalam transaksi dan dalam kontrak yang memeriksa tanda tangan, dan setiap jalur memiliki proposalnya sendiri.

- **Memensiunkan kunci asli akun ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Memungkinkan akun yang menggunakan kode dompet yang didelegasikan untuk secara permanen mematikan kekuatan kunci aslinya untuk mengirim transaksi, sambil tetap dapat memperbarui pendelegasian tersebut.
- **Membatasi pemulihan tanda tangan lama ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Mengubah cara fungsi pemulihan tanda tangan protokol (`ecrecover`) memperlakukan akun yang bermigrasi, sehingga kunci lama mereka tidak dapat terus mengotorisasi tindakan dalam aplikasi yang bergantung padanya. Kontrak dengan kode verifikasi tanda tangan mereka sendiri tidak tercakup dan memerlukan perhatian terpisah.
- **Mencadangkan instruksi EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Mencadangkan kode instruksi untuk ekstensi yang digunakan oleh jaringan EVM di luar Mainnet Ethereum. Ini tidak menambahkan perilaku baru ke Mainnet.

Proposal lebih lanjut, VOUCH ([EIP-8565](https://eips.ethereum.org/EIPS/eip-8565)), akan memungkinkan akun yang bermigrasi untuk menyetujui tanda tangan tunggal untuk kontrak yang hanya menerima `ecrecover`. Ini sedang diuji di jaringan pengembangan, tetapi belum dikonfirmasi untuk peningkatan.

### Apa yang terjadi pada SELFDESTRUCT {#selfdestruct}

Perubahan ini tidak menghapus `SELFDESTRUCT`. Pengembang inti [membatalkan rencana untuk menonaktifkannya](https://forkcast.org/calls/acde/252/) (EIP-4758) dari peningkatan ini. Sebaliknya, [draf EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) menambahkan satu aturan yang lebih sempit, yang belum aktif: jika akun yang mengirim transaksi frame memanggil `SELFDESTRUCT`, akun tersebut akan mempertahankan nonce, kode, dan penyimpanannya, sementara saldonya akan tetap masuk ke penerima manfaat. Setiap akun lainnya akan berperilaku seperti saat ini.

## Keputusan cakupan dan pengujian {#scope}

Sumber-sumber lama masih mendeskripsikan Hegotá sebagai satu peningkatan, termasuk [Hegotá meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081), yang mendahului keputusan 29 Desember. Jika berbeda dari [rencana yang direvisi](#stages), panggilan pengembang inti adalah yang lebih baru. Forkcast sekarang melacak [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/), dan [Bogotá](https://forkcast.org/upgrade/bogota/) sebagai peningkatan yang terpisah.

Pada [panggilan All Core Devs Execution tanggal 17 Desember 2026](https://forkcast.org/calls/acde/251/), pengembang inti menjadwalkan EIP-7851, EIP-8151, dan EIP-8163 serta menolak sebagian besar kandidat lainnya, termasuk proposal ambang batas sapuan (sweep-threshold) validator (EIP-8148) dan dua perubahan EVM dari tinjauan keamanan Glamsterdam (EIP-8455 dan EIP-8456). Pemverifikasi tanda tangan tambahan masih didiskusikan dan tidak disertakan secara default. Pengembang inti telah mengusulkan pembekuan spesifikasi Bogotá di sekitar lokakarya pada 16–18 Januari 2027.

Jaringan pengembangan (devnet) lapisan eksekusi dan konsensus gabungan pertama (hegota-devnet-0) [diluncurkan pada 14 Desember 2026](https://forkcast.org/calls/acdt/107/). Ini menguji transaksi frame, registrasi kunci pasca-kuantum, pembersihan Rantai suar, perubahan validator `0x00`, EIP-7851, dan EIP-8151. Yang kedua, [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/), diluncurkan pada 29 Desember 2026. Keduanya dinamai sebelum rencana berubah.

Fitur yang dijadwalkan adalah rencana saat ini. Fitur tersebut masih dapat berubah selama pengujian sebelum aktivasi.

## FOCIL {#focil}

Daftar penyertaan yang dipaksakan oleh pilihan percabangan (Fork-choice enforced inclusion lists atau FOCIL, EIP-7805) sebelumnya diusulkan sebagai fitur utama lapisan konsensus Hegotá untuk meningkatkan [ketahanan sensor](/roadmap/security/#censorship-resistance). Pengembang inti [menolak FOCIL untuk Hegotá pada 10 Desember 2026](https://forkcast.org/calls/acdc/193/) setelah para pendukungnya menarik dukungan untuk menyertakannya dalam peningkatan ini.

## Bacaan lebih lanjut {#further-reading}

- [Panggilan All Core Devs Execution #252](https://forkcast.org/calls/acde/252/) — keputusan 29 Desember 2026 untuk memisahkan peningkatan
- [Spesifikasi teknis EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — registrasi materi pasca-kuantum
- [Spesifikasi teknis EIP-8558](https://eips.ethereum.org/EIPS/eip-8558) — PQ Orbit, draf desain untuk Izar
- [Spesifikasi teknis EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — transaksi frame
- Forkcast: [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/), dan [Bogotá](https://forkcast.org/upgrade/bogota/) — proposal dan pencapaian pengujian untuk setiap peningkatan
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — ruang lingkup peningkatan gabungan awal
- [Transisi pasca-kuantum Ethereum](https://pq.ethereum.org/transition/) — pekerjaan yang direncanakan di seluruh peningkatan di masa depan
- [Peta jalan Ethereum](/roadmap/)

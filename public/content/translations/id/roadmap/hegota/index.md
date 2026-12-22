---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá adalah peningkatan Ethereum yang direncanakan setelah Glamsterdam. Jelajahi perubahan yang direncanakan untuk dompet, validator, dan jaringan, serta ikuti perkembangan peningkatannya."
lang: id
template: upgrade
---

Hegotá adalah peningkatan jaringan [Ethereum](/) yang diharapkan mengikuti [Glamsterdam](/roadmap/glamsterdam/). Namanya menggabungkan "Bogotá" (peningkatan lapisan eksekusi, dinamai dari lokasi Devcon sebelumnya) dan "Heze" (peningkatan lapisan konsensus, dinamai dari sebuah bintang).

Hegotá berfokus pada memungkinkan akun untuk beralih ke autentikasi tahan kuantum dan mempersiapkan validator untuk perubahan pada tanda tangan mereka di kemudian hari. Transaksi frame (frame transactions) adalah fitur utama yang dijadwalkan untuk peningkatan ini. Jaringan pengembangan (devnet) lapisan eksekusi dan konsensus gabungan pertama (hegota-devnet-0) [diluncurkan pada 14 Desember 2026](https://forkcast.org/calls/acdt/107/). Pengujian sedang berlangsung, dan beberapa bagian dari spesifikasi serta ruang lingkup masih dalam tahap penyelesaian.

Hegotá belum memiliki tanggal aktivasi Mainnet yang dikonfirmasi. Dalam [pembaruan 8 Desember 2026](https://blog.ethereum.org/2026/12/08/pqai-2), Yayasan Ethereum menganjurkan rilis pada kuartal pertama 2027 untuk membawa perlindungan pasca-kuantum ke lapisan eksekusi. [Peta jalan](/roadmap/) menampilkan perkiraan pengerjaan saat ini dari [Forkcast](https://forkcast.org/upgrade/hegota/), yang dapat berbeda dari target tersebut. Peralihan ke tanda tangan konsensus pasca-kuantum sedang dirancang secara terpisah.

## Transaksi frame {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Transaksi frame (EIP-8141) memperkenalkan jenis transaksi yang memisahkan langkah-langkah pemeriksaan otorisasi, persetujuan pembayaran gas, dan pelaksanaan tindakan yang diminta.

Sebagian besar akun Ethereum saat ini bergantung pada tanda tangan dari satu kunci privat untuk mengirimkan transaksi. [Abstraksi akun](/roadmap/account-abstraction/) telah memungkinkan pengguna untuk mengadopsi aturan dompet yang lebih fleksibel melalui kontrak pintar dan alat lainnya. Transaksi frame dibangun di atas pekerjaan tersebut dengan memungkinkan akun untuk menentukan bagaimana transaksi disetujui dan bagaimana biaya dibayarkan di dalam protokol.

Hal ini memberikan pengembang dompet lebih banyak fleksibilitas untuk mendukung fitur-fitur seperti rotasi kunci, persetujuan ganda, pemrosesan batch tindakan, dan pembayaran biaya transaksi atas nama pengguna. Ini juga menyediakan jalur bagi akun untuk mengadopsi skema tanda tangan yang dirancang untuk menahan serangan kuantum.

Dompet dan transaksi yang ada tidak secara otomatis menjadi tahan kuantum ketika Hegotá diaktivasi. Dompet perlu mendukung jenis transaksi baru dan mekanisme migrasi, dan aplikasi yang bergantung pada tanda tangan akun asli mungkin memerlukan perubahan. Untuk transisi jaringan yang lebih luas, lihat [rencana pasca-kuantum Ethereum](https://pq.ethereum.org/plan/).

## Perubahan terjadwal lainnya {#other-scheduled-changes}

- **Registrasi kunci pasca-kuantum (EIP-8483)**: Memungkinkan [validator](/glossary/#validator) dengan kredensial penarikan lapisan eksekusi dan pembangun blok untuk mendaftarkan materi untuk autentikasi pasca-kuantum sebelum peningkatan konsensus di masa depan. Mendaftarkan kunci tidak mengubah cara validator atau pembangun blok menandatangani saat ini.
- **Tidak ada validator 0x00 baru (EIP-8365)**: Menghentikan pembuatan validator baru dengan [kredensial penarikan](/staking/withdrawals/) `0x00` asli. Di bawah spesifikasi saat ini, ETH yang disetorkan untuk membuat validator semacam itu tidak akan dapat dipulihkan. Validator `0x00` yang ada dapat terus memvalidasi, menerima top-up, dan memperbarui kredensial mereka.
- **Pembersihan Rantai suar (EIP-8015)**: Menghapus bidang setoran lama dan `eth1data` dari Rantai suar yang tidak lagi diperlukan sejak setoran dipindahkan ke dalam protokol di [Pectra](/roadmap/pectra/).
- **Memensiunkan kunci asli akun ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Memungkinkan akun yang menggunakan kode dompet yang didelegasikan untuk secara permanen mematikan kekuatan kunci aslinya untuk mengirim transaksi, sambil tetap dapat memperbarui pendelegasian tersebut.
- **Membatasi pemulihan tanda tangan lama ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Mengubah cara fungsi pemulihan tanda tangan protokol (`ecrecover`) memperlakukan akun yang bermigrasi, sehingga kunci lama mereka tidak dapat terus mengotorisasi tindakan dalam aplikasi kecuali kode akun menerima tanda tangan tersebut. Beberapa aplikasi yang bergantung pada fungsi ini mungkin memerlukan perubahan.
- **Mencadangkan instruksi EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Mencadangkan kode instruksi untuk ekstensi yang digunakan oleh jaringan EVM di luar Mainnet Ethereum. Ini tidak menambahkan perilaku baru ke Mainnet.

[Bagaimana tanda tangan validator melindungi jaringan](/roadmap/security/quantum-resistance/#protecting-the-network)

## Apa lagi yang ada di Hegotá {#scope}

Pada [panggilan All Core Devs Execution tanggal 17 Desember 2026](https://forkcast.org/calls/acde/251/), pengembang inti menjadwalkan EIP-7851, EIP-8151, dan EIP-8163 serta menolak sebagian besar kandidat lainnya, termasuk proposal ambang batas sapuan (sweep-threshold) validator (EIP-8148) dan dua perubahan EVM dari tinjauan keamanan Glamsterdam (EIP-8455 dan EIP-8456). Pemverifikasi tanda tangan tambahan masih didiskusikan dan tidak disertakan secara default.

Devnet Hegotá pertama menguji transaksi frame, registrasi kunci pasca-kuantum, pembersihan Rantai suar, perubahan validator `0x00`, EIP-7851, dan EIP-8151.

Ikuti [Hegotá di Forkcast](https://forkcast.org/upgrade/hegota/) untuk status penyertaan terbaru dan pencapaian pengujian. Fitur yang dijadwalkan adalah rencana saat ini; fitur tersebut masih dapat berubah selama pengujian sebelum aktivasi.

## FOCIL {#focil}

Daftar penyertaan yang dipaksakan oleh pilihan percabangan (Fork-choice enforced inclusion lists atau FOCIL, EIP-7805) sebelumnya diusulkan sebagai fitur utama lapisan konsensus Hegotá untuk meningkatkan [ketahanan sensor](/roadmap/security/#censorship-resistance). Pengembang inti [menolak FOCIL untuk Hegotá pada 10 Desember 2026](https://forkcast.org/calls/acdc/193/) setelah para pendukungnya menarik dukungan untuk menyertakannya dalam peningkatan ini.

## Bacaan lebih lanjut {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota/) — status langsung dari proposal dan pencapaian pengujian
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — ruang lingkup teknis peningkatan
- [Spesifikasi teknis EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — transaksi frame
- [Spesifikasi teknis EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — registrasi materi pasca-kuantum
- [Transisi pasca-kuantum Ethereum](https://pq.ethereum.org/transition/) — pekerjaan yang direncanakan di seluruh peningkatan di masa depan
- [Peta jalan Ethereum](/roadmap/)

---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá adalah peningkatan Ethereum yang direncanakan setelah Glamsterdam. Pelajari tentang transaksi frame, yang memungkinkan akun mengadopsi jenis tanda tangan baru, dan perubahan lain yang dijadwalkan sejauh ini."
lang: id
template: upgrade
---

Hegotá adalah peningkatan jaringan [Ethereum](/) yang diharapkan mengikuti [Glamsterdam](/roadmap/glamsterdam/). Ini dinamai dari kombinasi "Bogotá" (peningkatan lapisan eksekusi, dinamai dari lokasi Devcon sebelumnya) dan "Heze" (peningkatan lapisan konsensus, dinamai dari sebuah bintang).

Hegotá sedang dalam tahap perencanaan awal. Sejauh ini, empat perubahan dijadwalkan untuk disertakan, dipimpin oleh transaksi frame, tetapi cakupan penuh dan tanggal aktivasi belum diputuskan.

Dalam [pembaruan 8 Desember](https://blog.ethereum.org/2026/12/08/pqai-2), Yayasan Ethereum mengatakan bahwa mereka lebih memilih menargetkan kuartal pertama tahun 2027 untuk Hegotá di Mainnet, guna membawa perlindungan pasca-kuantum ke lapisan eksekusi Ethereum. Sebuah proposal terpisah untuk perlindungan pasca-kuantum pada lapisan konsensus di kuartal yang sama masih sedang dikembangkan. Ini adalah tujuan, bukan tanggal aktivasi yang dikonfirmasi.

## Transaksi frame {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Transaksi frame (EIP-8141) memungkinkan sebuah [akun](/glossary/#account) memutuskan sendiri apa yang dihitung sebagai transaksi yang valid, alih-alih protokol bersikeras pada satu skema tanda tangan yang tetap.

Saat ini setiap transaksi diotorisasi dengan cara yang sama: satu tanda tangan, dari satu kunci. [Akun kontrak pintar](/roadmap/account-abstraction/) mengakalinya dengan merutekan transaksi melalui infrastruktur tambahan, yang memakan biaya gas dan menambah bagian-bagian bergerak yang dapat gagal.

Sebuah transaksi frame memindahkan pemeriksaan ke dalam akun itu sendiri. Akun tersebut menjalankan logika verifikasinya sendiri, sehingga kemampuan yang saat ini membutuhkan infrastruktur tambahan tersebut — pemulihan sosial, batas pengeluaran, membutuhkan beberapa persetujuan, membiarkan orang lain membayar gas — menjadi hal-hal yang didukung secara langsung oleh protokol.

Karena akun memilih aturannya sendiri, ia juga dapat memilih skema tanda tangan yang tidak dapat dipecahkan oleh komputer kuantum. Hal ini menjadikannya sebuah langkah menuju [resistensi kuantum](/roadmap/security/#quantum-resistance) serta dompet yang lebih baik.

## Perubahan terjadwal lainnya {#other-scheduled-changes}

- **Pendaftaran kunci pasca-kuantum (EIP-8483)**: Memungkinkan [validator](/glossary/#validator) dan pembangun blok mendaftarkan kunci publik tahan kuantum sebelum beralih ke tanda tangan pasca-kuantum di masa mendatang. Mendaftarkan kunci tidak mengaktifkan apa pun dengan sendirinya.
- **Tidak ada validator 0x00 baru (EIP-8365)**: Menghentikan pembuatan validator baru dengan `0x00` [kredensial penarikan](/staking/withdrawals/) asli. Setelah peningkatan, setoran yang seharusnya membuat validator tidak akan membuat validator, dan pengembang inti [sepakat bahwa ETH-nya akan dibakar](https://forkcast.org/calls/acdc/193/). Validator `0x00` yang ada tetap berfungsi dan masih dapat memperbarui kredensial mereka.
- **Pembersihan Rantai suar (EIP-8015)**: Menghapus bidang setoran lama dan `eth1data` dari Rantai suar yang tidak lagi diperlukan sejak setoran dipindahkan ke dalam protokol di [Pectra](/roadmap/pectra/).

## Apa lagi yang ada di Hegotá {#scope}

Cakupan penuhnya belum diputuskan. Pengembang inti [bertujuan untuk menyelesaikannya pada bulan Desember 2026](https://forkcast.org/calls/acde/250/). Lihat sumber daya di bawah ini untuk status setiap proposal.

Proposal yang saat ini dipertimbangkan untuk disertakan meliputi EIP-3298, EIP-4758, EIP-5920, EIP-7668, EIP-7709, EIP-7906, EIP-7979, EIP-8077, EIP-8116, EIP-8131, EIP-8148, EIP-8151, EIP-8163, EIP-8250, EIP-8253, EIP-8272, EIP-8279, EIP-8298, dan EIP-8360. Dipertimbangkan berarti tim klien sedang mengevaluasi sebuah proposal, bukan berarti proposal tersebut akan dirilis di Hegotá.

## Fitur Utama: FOCIL {#focil}

Daftar penyertaan yang dipaksakan oleh pilihan percabangan (FOCIL, atau EIP-7805) diusulkan sebagai fitur utama lapisan konsensus Hegotá. Pengembang inti [menolak FOCIL untuk Hegotá pada 10 Desember 2026](https://forkcast.org/calls/acdc/193/) setelah para pendukungnya menarik dukungan mereka, sehingga ini tidak lagi menjadi bagian dari peningkatan ini.

FOCIL adalah tentang [resistensi penyensoran](/roadmap/security/#censorship-resistance): memastikan bahwa transaksi yang valid masuk ke dalam blok bahkan jika orang yang membangun blok lebih suka mengabaikannya. Ini akan menyebarkan keputusan tersebut ke banyak validator. Sebuah komite masing-masing akan mengusulkan daftar transaksi yang seharusnya disertakan, dan aturan protokol akan mewajibkan pembangun blok untuk menghormati daftar tersebut.

## Bacaan lebih lanjut {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota) — status terkini dari setiap proposal
- [Meta EIP Hegotá (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [Spesifikasi teknis EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)
- [Spesifikasi teknis EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)
- [Spesifikasi teknis EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)
- [Peta jalan Ethereum](/roadmap/)

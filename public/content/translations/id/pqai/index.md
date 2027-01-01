---
title: Bagaimana komputasi kuantum dan AI dapat mengubah keamanan digital
metaTitle: Komputasi kuantum dan AI, dijelaskan dengan sebuah pembayaran
description: Ikuti pembayaran dari dompet Anda ke jaringan Ethereum untuk melihat bagaimana komputasi kuantum dan AI menimbulkan tantangan yang berbeda bagi keamanan digital.
lang: id
---

Bayangkan Anda mengirimkan 0.1 ETH kepada seorang teman. Di balik pembayaran sederhana tersebut, dompet Anda membuktikan bahwa Anda mengotorisasinya dan Ethereum memeriksa bahwa itu mengikuti aturan.

Komputasi kuantum dan kecerdasan buatan (AI) dapat melemahkan beberapa asumsi keamanan di balik kedua langkah ini. Pertanyaan yang sama juga berlaku untuk bank, peramban, dan layanan digital lainnya.

## Siapa yang mengotorisasi pembayaran tersebut? {#authorization}

[Dompet](/wallets/) Anda menggunakan kunci privat untuk membuat tanda tangan digital untuk transaksi tersebut. Ubah jumlah atau penerimanya dan tanda tangan tersebut tidak akan cocok lagi. Komputer lain dapat memeriksanya tanpa mengetahui kunci privat Anda.

Untuk sebagian besar akun Ethereum, hal ini bergantung pada perhitungan yang mudah dilakukan dalam satu arah dan sangat sulit untuk dibalik. Komputer kuantum yang cukup kuat dapat memulihkan kunci privat dari kunci publik dan menggunakannya untuk memalsukan tanda tangan. Kunci publik akun menjadi terlihat setelah mengirimkan transaksi.

Tidak ada komputer kuantum yang didemonstrasikan secara publik yang dapat melakukan ini pada akun Ethereum saat ini. Yayasan Ethereum juga memperkirakan AI akan meningkatkan metode yang digunakan untuk menyerang kriptografi, tetapi tidak ada teknik AI yang diketahui dapat menembus tanda tangan Ethereum saat ini. Mengembangkan dan menguji metode penandatanganan baru membutuhkan waktu, itulah sebabnya pekerjaan ini sudah dimulai.

## Apakah perangkat lunak tersebut mengikuti aturan? {#software}

Misalkan sebuah aplikasi membagi tagihan makan malam. Anda menyetujui satu pembayaran dan sebuah [kontrak pintar](/smart-contracts/) membagi uang tersebut di antara tiga teman. Bagaimana jika kesalahan pembulatan membuat sejumlah uang tersangkut di dalam kontrak?

Alat AI dapat membantu orang mencari kesalahan seperti ini di ribuan baris kode. Tim aplikasi dapat menguji kasus yang tidak biasa sebelum merilis perangkat lunak. Penyerang dapat menggunakan alat serupa untuk menemukan kesalahan yang sama dalam aplikasi yang sudah digunakan orang.

Tanda tangan yang valid memberi tahu jaringan bahwa Anda menyetujui transaksi tersebut. Hal ini tidak dapat memberi tahu Anda apakah kode tersebut melakukan apa yang Anda harapkan.

## Mengapa ini membutuhkan koordinasi? {#coordination}

Ketika dompet Anda mulai menghasilkan jenis tanda tangan baru, komputer yang memeriksanya juga perlu memahaminya. Menambahkan tanda tangan baru juga tidak cukup dengan sendirinya: kunci asli akun harus dipensiunkan sehingga tidak dapat lagi menyetujui pembayaran.

Inilah sebabnya mengapa perubahan pada Ethereum, pembaruan dompet, dan perubahan pada akun Anda sendiri dapat terjadi pada waktu yang berbeda.

## Pelajari lebih lanjut {#learn-more}

<Grid balanced={2}>

<Card size="lg" title="Komputasi kuantum" description="Dapatkah seseorang memalsukan bukti bahwa Anda menyetujui pembayaran?" ctaLabel="Baca tentang ketahanan kuantum" href="/roadmap/security/quantum-resistance/" />

<Card size="lg" title="Kecerdasan buatan" description="Dapatkah seseorang menemukan kesalahan dalam perangkat lunak yang memproses pembayaran Anda?" ctaLabel="Baca tentang ketahanan AI" href="/roadmap/security/ai-resilience/" />

</Grid>

Keduanya adalah bagian dari [peta jalan keamanan Ethereum](/roadmap/security/).

## Di mana saya bisa mengikuti perkembangannya? {#follow}

Sebagian besar pemegang tidak punya alasan untuk memindahkan ETH karena komputasi kuantum saat ini. Jangan pernah membagikan frasa pemulihan Anda kepada siapa pun yang menawarkan peningkatan, dan [pelajari cara mengenali penipuan](/security/scams/).

<Card size="lg" title="Ikuti upaya keamanan pasca-kuantum dan AI Ethereum" description="Temukan panduan terbaru untuk peran Anda, rencana implementasi, penelitian, dan jawaban atas pertanyaan umum di pq.ethereum.org." ctaLabel="Temukan panduan untuk situasi Anda" href="https://pq.ethereum.org/for-you/" />

- [Rencana implementasi](https://pq.ethereum.org/plan/)
- [Pembaruan terbaru](https://pq.ethereum.org/updates/)
- [Tanya jawab](https://pq.ethereum.org/faq/)

---
title: Menskalakan Ethereum
description: Rollup mengumpulkan transaksi bersama-sama secara offchain, mengurangi biaya bagi pengguna. Blob, yang ditambahkan dengan Proto-Danksharding dan diperluas dengan PeerDAS, membuat data yang dikirimkan rollup ke Ethereum menjadi jauh lebih murah.
lang: id
image: /images/roadmap/roadmap-transactions.png
alt: "Peta jalan Ethereum"
template: roadmap
---

Ethereum diskalakan menggunakan [layer 2](/layer-2/learn/#how-does-layer-2-work) (juga dikenal sebagai rollup), yang mengumpulkan transaksi bersama-sama dan mengirimkan hasilnya ke Ethereum. Rollup telah membuat transaksi menjadi lebih murah daripada di Mainnet Ethereum, dan masih memungkinkan untuk mengoptimalkannya lebih lanjut guna mengurangi biaya bagi pengguna akhir. Rollup juga bergantung pada beberapa komponen terpusat yang dapat dihapus oleh pengembang seiring dengan semakin matangnya rollup tersebut.

## Membuat data menjadi lebih murah {#making-data-cheaper}

Rollup mengumpulkan sejumlah besar transaksi, mengeksekusinya, dan mengirimkan hasilnya ke Ethereum. Hal ini menghasilkan banyak data yang harus tersedia secara terbuka sehingga siapa pun dapat mengeksekusi transaksi tersebut sendiri dan memverifikasi bahwa operator rollup bertindak jujur. Jika seseorang menemukan ketidaksesuaian, mereka dapat mengajukan sanggahan.

### Proto-Danksharding {#proto-danksharding}

Secara historis, data rollup telah disimpan di Ethereum secara permanen, yang mana hal ini mahal. Lebih dari 90% biaya transaksi yang dibayar pengguna pada rollup disebabkan oleh penyimpanan data ini. Untuk mengurangi biaya transaksi, kita dapat memindahkan data ke dalam penyimpanan 'blob' sementara yang baru. Blob lebih murah karena tidak permanen; blob akan dihapus dari Ethereum setelah tidak lagi dibutuhkan. Menyimpan data rollup dalam jangka panjang menjadi tanggung jawab pihak-pihak yang membutuhkannya, seperti operator rollup, bursa, layanan pengindeksan, dll. Menambahkan transaksi blob ke Ethereum adalah bagian dari pembaruan yang dikenal sebagai "Proto-Danksharding".

Dengan Proto-Danksharding, dimungkinkan untuk menambahkan banyak blob ke dalam blok Ethereum. Hal ini memungkinkan peningkatan substansial lainnya (>100x) pada laju pemrosesan Ethereum dan penurunan biaya transaksi.

### Danksharding {#danksharding}

Tahap kedua dari perluasan data blob cukup rumit karena memerlukan metode baru untuk memeriksa ketersediaan data rollup di jaringan dan bergantung pada [validator](/glossary/#validator) yang memisahkan tanggung jawab pembangunan [blok](/glossary/#block) dan proposal blok mereka. Hal ini juga memerlukan cara untuk membuktikan secara kriptografis bahwa validator telah memverifikasi sebagian kecil dari data blob tersebut.

Langkah kedua ini dikenal sebagai ["danksharding"](/roadmap/danksharding/). Bentuk pertama dari [pencuplikan ketersediaan data (DAS)](/developers/docs/data-availability), yang memungkinkan jaringan mengonfirmasi bahwa data tersedia dengan mencuplik beberapa kilobita secara acak pada satu waktu, diluncurkan sebagai [PeerDAS](/roadmap/fusaka/peerdas/) pada bulan Desember 2025. [Pemisahan pengusul-pembangun yang tertanam](/roadmap/pbs/) dijadwalkan untuk Glamsterdam. Hal ini membawa pemisahan ke dalam protokol yang sebelumnya sudah ada di luarnya melalui MEV-Boost.

<ButtonLink variant="outline-color" href="/roadmap/danksharding/">Lebih lanjut tentang Danksharding</ButtonLink>

## Mendesentralisasikan rollup {#decentralizing-rollups}

[Rollup](/layer-2) telah menskalakan Ethereum. Sebuah [ekosistem proyek rollup yang kaya](https://ethbeat.org/layer2s/tvs) memungkinkan pengguna untuk bertransaksi dengan cepat dan murah, dengan berbagai jaminan keamanan. Namun, rollup telah dimulai menggunakan sekuenser terpusat (komputer yang melakukan semua pemrosesan dan agregasi transaksi sebelum mengirimkannya ke Ethereum). Hal ini rentan terhadap penyensoran, karena operator sekuenser dapat disanksi, disuap, atau disusupi. Pada saat yang sama, [rollup bervariasi](https://ethbeat.org/layer2s/summary) dalam cara mereka memvalidasi data yang masuk. Cara terbaik adalah agar "pembukti" mengirimkan [bukti penipuan](/glossary/#fraud-proof) atau bukti validitas, tetapi belum semua rollup mencapai tahap tersebut. Bahkan rollup yang menggunakan bukti validitas/penipuan menggunakan sekelompok kecil pembukti yang dikenal. Oleh karena itu, langkah penting berikutnya dalam menskalakan Ethereum adalah mendistribusikan tanggung jawab untuk menjalankan sekuenser dan pembukti ke lebih banyak orang.

<ButtonLink variant="outline-color" href="/developers/docs/scaling/">Lebih lanjut tentang rollup</ButtonLink>

## Menskalakan Mainnet Ethereum dengan zkEVM {#zkevm}

Rollup bukanlah satu-satunya jalan untuk menskalakan. Saat ini setiap [validator](/glossary/#validator) mengeksekusi ulang setiap transaksi di setiap blok, yang membatasi seberapa banyak yang dapat diproses oleh Mainnet Ethereum tanpa meningkatkan persyaratan perangkat keras. Dengan zkEVM, satu pembukti mengeksekusi blok dan menghasilkan [bukti tanpa pengetahuan](/zero-knowledge-proofs/) bahwa eksekusi tersebut benar, dan sebagai gantinya validator memeriksa bukti tersebut. Memeriksa bukti jauh lebih murah daripada mengeksekusi ulang, sehingga Mainnet dapat memproses lebih banyak transaksi tanpa memaksa validator menggunakan perangkat keras yang mahal.

<ButtonLink variant="outline" href="/roadmap/zkevm/">Lebih lanjut tentang zkEVM</ButtonLink>

## Kemajuan saat ini {#current-progress}

Proto-Danksharding berhasil diimplementasikan sebagai bagian dari pembaruan jaringan Cancun-Deneb ("Dencun") pada bulan Maret 2024. Sejak implementasinya, rollup telah mulai memanfaatkan penyimpanan blob, yang menghasilkan pengurangan biaya transaksi bagi pengguna dan jutaan transaksi yang diproses dalam blob.

PeerDAS, bentuk pertama dari DAS (pencuplikan ketersediaan data), diluncurkan bersama pembaruan Fusaka pada 3 Desember 2025. Dua percabangan blob-parameter-only (BPO) kemudian meningkatkan kapasitas blob: BPO1 pada 9 Desember 2025 (target 10, maks 15) dan BPO2 pada 7 Januari 2026 (target 14, maks 21). Pengerjaan danksharding penuh terus berlanjut, dan PBS (pemisahan pengusul-pembangun) yang tertanam dijadwalkan untuk [pembaruan Glamsterdam](/roadmap/glamsterdam/#epbs). Mendesentralisasikan infrastruktur rollup adalah proses yang bertahap - ada banyak rollup berbeda yang membangun sistem yang sedikit berbeda dan akan sepenuhnya terdesentralisasi pada tingkat kecepatan yang berbeda.

[Lebih lanjut tentang pembaruan jaringan Dencun dan dampaknya](/roadmap/dencun/)

<QuizWidget quizKey="scaling" />

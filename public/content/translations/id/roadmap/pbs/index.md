---
title: Pemisahan pengusul-pembangun
description: Pelajari bagaimana dan mengapa validator Ethereum memisahkan pembangunan blok dari pengusulan blok, dan bagaimana PBS yang tertanam (ePBS) membawanya ke dalam protokol.
lang: id
template: roadmap
---

Di [Ethereum](/), sebuah validator dipilih untuk mengusulkan sebuah blok di setiap slot. Seorang pengusul dapat membangun blok secara lokal atau mengambilnya dari pembangun khusus. Pemisahan ini disebut **pemisahan pengusul-pembangun (PBS)**. Di Mainnet saat ini, validator dapat menggunakan [MEV-Boost](https://github.com/flashbots/mev-boost) untuk menerima penawaran melalui relai di luar protokol Ethereum.

Membawa PBS ke dalam protokol (ePBS) penting karena beberapa alasan. Pertama, ini dapat bekerja sama dengan daftar inklusi untuk menolak penyensoran transaksi di tingkat protokol. Kedua, ini mencegah validator hobi kalah bersaing dengan pemain institusional yang dapat mengoptimalkan profitabilitas pembangunan blok mereka dengan lebih baik. Ketiga, ini membantu penskalaan Ethereum dengan memungkinkan peningkatan Danksharding.

## PBS dan ketahanan terhadap penyensoran {#pbs-and-censorship-resistance}

Memisahkan pembangunan blok dari pengusulan blok tidak mencegah penyensoran dengan sendirinya. Daftar inklusi adalah salah satu cara untuk mempersulit pembangun untuk mengabaikan transaksi yang valid.

Di bawah daftar inklusi yang ditegakkan oleh pilihan percabangan ([FOCIL](/roadmap/hegota/#focil), [EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)), sebuah komite validator menerbitkan daftar transaksi dari pool transaksi lokal mereka. Validator yang melakukan atestasi memeriksa bahwa blok tersebut menyertakan transaksi yang memenuhi syarat dari daftar yang mereka terima tepat waktu. FOCIL diusulkan untuk peningkatan Hegotá, tetapi pengembang inti menolaknya untuk Hegotá pada bulan Desember 2026.

[Mempool terenkripsi](https://www.youtube.com/watch?v=fHDjgFcha0M&list=PLpktWkixc1gUqkyc1-iE6TT0RWQTBJELe&index=3) juga dapat membuat pembangun dan pengusul tidak mungkin mengetahui transaksi mana yang mereka sertakan dalam sebuah blok sampai setelah blok tersebut disiarkan.

<ExpandableCard title="Jenis penyensoran apa yang diselesaikan oleh PBS?" eventCategory="/roadmap/pbs" eventName="clicked what kinds of censorship does PBS solve?">

Organisasi yang kuat dapat menekan validator untuk menyensor transaksi ke atau dari alamat tertentu. Validator mematuhi tekanan ini dengan mendeteksi alamat yang masuk daftar hitam di pool transaksi mereka dan menghilangkannya dari blok yang mereka usulkan. Setelah PBS, hal ini tidak akan mungkin lagi terjadi karena pengusul blok tidak akan mengetahui transaksi mana yang mereka siarkan di blok mereka. Mungkin penting bagi individu atau aplikasi tertentu untuk mematuhi aturan penyensoran, misalnya ketika hal itu dijadikan hukum di wilayah mereka. Dalam kasus ini, kepatuhan terjadi di tingkat aplikasi, sementara protokol tetap tanpa izin dan bebas dari penyensoran.

</ExpandableCard>

## PBS dan MEV {#pbs-and-mev}

**Nilai maksimal yang dapat diekstraksi (MEV)** mengacu pada validator yang memaksimalkan profitabilitas mereka dengan mengurutkan transaksi secara menguntungkan. Contoh umum termasuk melakukan arbitrase pertukaran di bursa terdesentralisasi (misalnya, mendahului (frontrunning) penjualan atau pembelian besar) atau mengidentifikasi peluang untuk melikuidasi posisi keuangan terdesentralisasi (DeFi). Memaksimalkan MEV membutuhkan pengetahuan teknis yang canggih dan perangkat lunak khusus yang ditambahkan ke validator normal, sehingga jauh lebih mungkin bagi operator institusional untuk mengungguli individu dan validator hobi dalam ekstraksi MEV. Ini berarti imbalan staking kemungkinan akan lebih tinggi dengan operator terpusat, menciptakan kekuatan sentralisasi yang mengurangi insentif untuk melakukan staking di rumah.

PBS memecahkan masalah ini dengan mengonfigurasi ulang ekonomi MEV. Alih-alih pengusul blok melakukan pencarian MEV mereka sendiri, mereka cukup memilih sebuah blok dari banyak blok yang ditawarkan kepada mereka oleh pembangun blok. Pembangun blok mungkin telah melakukan ekstraksi MEV yang canggih, tetapi imbalan untuk itu diberikan kepada pengusul blok. Ini berarti bahwa meskipun sekelompok kecil pembangun blok khusus mendominasi ekstraksi MEV, imbalan untuk itu dapat diberikan kepada validator mana pun di jaringan, termasuk staker rumahan individu.

<ExpandableCard title="Mengapa tidak masalah untuk mensentralisasi pembangunan blok?" eventCategory="/roadmap/pbs" eventName="clicked why is it OK to centralize block building?">

Individu dapat diberi insentif untuk melakukan staking dengan pool daripada melakukannya sendiri karena imbalan yang ditingkatkan yang ditawarkan oleh strategi MEV yang canggih. Memisahkan pembangunan blok dari proposal blok berarti bahwa MEV yang diekstraksi akan didistribusikan ke lebih banyak validator daripada terpusat pada pencari MEV yang paling efektif. Pada saat yang sama, mengizinkan pembangun blok khusus untuk ada akan menghilangkan beban pembangunan blok dari individu, dan juga mencegah individu mencuri MEV untuk diri mereka sendiri, sambil memaksimalkan jumlah validator independen individu yang dapat memeriksa bahwa blok tersebut jujur. Konsep pentingnya adalah "asimetri pembukti-pemverifikasi" yang mengacu pada gagasan bahwa produksi blok terpusat tidak masalah selama ada jaringan validator yang kuat dan terdesentralisasi secara maksimal yang mampu membuktikan bahwa blok tersebut jujur. Desentralisasi adalah sebuah cara, bukan tujuan akhir - apa yang kita inginkan adalah blok yang jujur.
</ExpandableCard>

## PBS dan Danksharding {#pbs-and-danksharding}

Danksharding adalah cara Ethereum akan menskalakan hingga >100.000 transaksi per detik dan meminimalkan biaya untuk pengguna rollup. Ini bergantung pada PBS karena ini menambah beban kerja untuk pembangun blok, yang harus menangani jumlah data blob yang jauh lebih besar di setiap slot. Ini mungkin akan membutuhkan pembangun khusus yang dapat mendedikasikan perangkat keras yang cukup besar untuk tugas tersebut. Namun, dalam situasi saat ini, pembangunan blok dapat menjadi semakin terpusat di sekitar operator yang lebih canggih dan kuat karena ekstraksi MEV. Pemisahan pengusul-pembangun adalah cara untuk merangkul kenyataan ini dan mencegahnya memberikan kekuatan sentralisasi pada validasi blok (bagian yang penting) atau distribusi imbalan staking. Manfaat sampingan yang besar adalah bahwa pembangun blok khusus juga bersedia dan mampu mengambil pekerjaan data ekstra yang diwajibkan oleh danksharding.

## Kemajuan saat ini {#current-progress}

Pemisahan pengusul-pembangun yang tertanam (ePBS, [EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)) membawa pemisahan ini ke dalam protokol. Ini adalah fitur utama dari [peningkatan Glamsterdam](/roadmap/glamsterdam/#epbs). Lihat [halaman Glamsterdam](/roadmap/glamsterdam/) untuk jadwal testnet dan Mainnet saat ini.

## Bacaan Lebih Lanjut {#further-reading}

- [Status penelitian: ketahanan terhadap penyensoran di bawah PBS](https://notes.ethereum.org/@vbuterin/pbs_censorship_resistance)
- [Desain pasar biaya yang ramah PBS](https://ethresear.ch/t/proposer-block-builder-separation-friendly-fee-market-designs/9725)
- [PBS dan ketahanan terhadap penyensoran](https://notes.ethereum.org/@fradamt/H1TsYRfJc#Secondary-auctions)
- [Daftar penyertaan](https://notes.ethereum.org/@fradamt/forward-inclusion-lists)
- [EIP-7732: Pemisahan Pengusul-Pembangun yang Tertanam (Enshrined Proposer-Builder Separation)](https://eips.ethereum.org/EIPS/eip-7732)
- [EIP-7805: Daftar Inklusi yang Ditegakkan oleh Pilihan Percabangan (FOCIL)](https://eips.ethereum.org/EIPS/eip-7805)

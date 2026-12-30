---
title: Mempersiapkan Ethereum untuk komputer kuantum
description: Apa arti komputer kuantum bagi Ethereum, bagaimana Ethereum bersiap dengan keamanan pascakuantum, kapan perubahan akan terjadi, dan apakah Anda perlu melakukan sesuatu.
lang: id
image: /images/roadmap/roadmap-future.png
alt: "Peta jalan Ethereum"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">Sebagian besar pemegang ETH tidak perlu memindahkan ETH mereka saat ini karena komputasi kuantum</AlertTitle>
<AlertDescription>

Tidak ada komputer kuantum yang didemonstrasikan secara publik yang dapat memecahkan kriptografi Ethereum. Mesin yang lebih kuat suatu hari nanti mungkin dapat memecahkan sebagian darinya, jadi Ethereum bersiap jauh-jauh hari.

Validator direncanakan untuk beralih lebih dulu, dan akun akan dapat memilih untuk ikut serta nanti. [Lihat urutan dan tanggal yang direncanakan](#timeline). Belum ada satu pun dari peningkatan ini yang menjadi tenggat waktu bagi pengguna dompet.

Ini hanya tentang komputer kuantum. Penipuan dan frasa pemulihan yang dicuri adalah risiko saat ini, jadi [tetap lindungi dompet Anda](/security/ethereum/).

</AlertDescription>
</AlertContent>
</Alert>

## Mengapa ketahanan kuantum itu penting? {#why-quantum-resistance-matters}

Ethereum menggunakan kriptografi untuk membuktikan siapa yang memiliki apa. Saat Anda mengirim transaksi, dompet Anda menandatanganinya dengan kunci rahasia. Siapa pun dapat memeriksa tanda tangan tersebut, tetapi hanya pemilik kunci yang dapat membuatnya. [Validator](/glossary/#validator), komputer yang mengamankan Ethereum, menandatangani suara mereka pada blok baru dengan cara yang sama.

Komputer kuantum yang cukup kuat dapat mengetahui kunci rahasia dari informasi publik dan memalsukan tanda tangan ini. Komputer kuantum saat ini terlalu kecil dan membuat terlalu banyak kesalahan untuk melakukan ini. Tidak ada yang tahu kapan mesin yang mumpuni akan ada, tetapi [perkiraan penelitian tentang mesin yang dibutuhkan untuk memecahkan tanda tangan saat ini](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) terus mengecil.

Meningkatkan lebih awal ibarat mengganti kunci sebelum ada yang memiliki kunci yang pas. Hal ini memberi Ethereum waktu untuk merancang, menguji, dan meluncurkan metode keamanan baru dengan hati-hati, alih-alih terburu-buru melakukan perubahan di bawah tekanan.

## Bagaimana Ethereum bersiap? {#the-plan}

Ethereum berencana untuk mengganti bagian-bagian yang berisiko dengan metode berdasarkan fungsi hash. Ini adalah jenis kriptografi yang sudah digunakan Ethereum, dan diharapkan tetap aman terhadap komputer kuantum jika digunakan dengan parameter yang cukup besar. Pekerjaan ini mencakup tiga area.

### Melindungi akun {#protecting-accounts}

Peningkatan yang direncanakan akan memungkinkan dompet menambahkan jenis tanda tangan baru, termasuk yang tahan kuantum. Salah satu tujuannya adalah agar orang-orang tetap menggunakan akun yang ada dan mengubah cara pengamanannya, alih-alih memindahkan setiap token ke alamat baru. Dukungan akan bervariasi antara dompet dan jenis akun. Menambahkan jenis tanda tangan baru saja tidak cukup: kunci asli akun juga harus dipensiunkan agar tidak dapat melewati kunci yang baru. Perubahan yang [direncanakan untuk peningkatan Bogotá](/roadmap/hegota/#other-scheduled-changes) dirancang untuk memungkinkan hal tersebut. Beberapa aplikasi, seperti protokol DeFi dan bridge, mungkin juga memerlukan pembaruan keamanan mereka sendiri.

### Melindungi jaringan {#protecting-the-network}

Validator akan beralih ke tanda tangan tahan kuantum. Tanda tangan ini jauh lebih besar daripada yang ada saat ini, dan validator terus-menerus menandatangani suara. Untuk menjaga jaringan tetap berjalan lancar, para peneliti sedang membangun cara untuk menggabungkan banyak tanda tangan menjadi satu bukti kecil yang dapat diperiksa oleh siapa pun. Sampai itu siap, rencananya adalah [lebih sedikit validator yang memilih pada satu waktu](#timeline).

### Melindungi jaringan penskalaan {#protecting-scaling-networks}

Jaringan [lapisan 2](/layer-2/) memublikasikan data ke Ethereum sehingga siapa pun dapat memeriksanya. Metode yang digunakan Ethereum untuk memverifikasi data tersebut, [komitmen KZG](/roadmap/danksharding/#what-is-kzg), dapat diretas oleh komputer kuantum, sehingga rencananya adalah untuk menggantinya. Setiap jaringan lapisan 2 juga perlu meningkatkan sistemnya sendiri, seperti bridge dan kunci admin.

## Kapan perubahan akan terjadi? {#timeline}

Perubahan akan tiba selangkah demi selangkah, melalui beberapa peningkatan jaringan. Peningkatan yang direncanakan masih dapat berubah sebelum ditayangkan.

Dua tanggal telah dijadwalkan:

- **7 Januari 2027**: Jeda sementara pada pemotongan pemberi atestasi ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)) mulai berlaku di Mainnet pada pukul 06:27:35 UTC. Ini adalah tindakan pencegahan yang menghentikan penggunaan tanda tangan validator palsu untuk menghukum banyak validator sekaligus. Operator node dan validator perlu [memperbarui klien mereka](/staking/#validator-notice) sebelum waktu tersebut.
- **26 Januari 2027**: [Peningkatan Glamsterdam](/roadmap/glamsterdam/) dijadwalkan untuk Mainnet.

Peningkatan setelah Glamsterdam belum memiliki tanggal pasti. Forkcast memproyeksikan kuartal pertama tahun 2027 untuk Heze dan Izar, tetapi itu adalah perkiraan kerja, bukan keputusan. Per [panggilan pengembang inti pada 29 Desember 2026](https://forkcast.org/calls/acde/252/), urutan yang direncanakan adalah:

- **Heze, dengan pendamping lapisan eksekusi (tanggal belum ditentukan)**: Validator dan pembangun blok dapat mendaftarkan kunci tahan kuantum, yang dikenal sebagai kunci leanXMSS ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Ini mempersiapkan peralihan, tetapi tidak mengubah cara siapa pun menandatangani. Percabangan pendamping belum memiliki nama.
- **Izar (tanggal belum ditentukan)**: Validator beralih ke tanda tangan tahan kuantum. Pengembang inti [menjadwalkan PQ Orbit untuk Izar](https://forkcast.org/calls/acdc/194/) pada 22 Desember 2026. PQ Orbit ([EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)) adalah desain sementara, dan masih berupa draf. Berdasarkan draf tersebut:
  - Validator menandatangani dengan tanda tangan leanXMSS berbasis hash, yang tidak digabungkan menjadi satu bukti. Untuk menjaga blok tetap dapat dikelola, hanya validator terbesar dan sampel bergilir dari sisanya yang memilih di setiap [Epok](/glossary/#epoch).
  - Kunci validator saat ini (BLS) dimatikan. Untuk tetap aktif, validator memerlukan pendaftaran kunci yang difinalisasi atau konsolidasi yang valid ke validator lain. Yang lain dikeluarkan. Batas waktu pendaftaran dan aturan untuk pendaftaran terlambat masih terbuka.
  - Komite sinkronisasi, yang diandalkan oleh klien ringan saat ini, dihapus. Penggantinya belum diputuskan.
- **Bogotá (target kerja: akhir kuartal pertama atau awal kuartal kedua tahun 2027)**: Transaksi bingkai ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)) memungkinkan akun memilih ikut serta dalam tanda tangan tahan kuantum. Akun tidak dipindahkan secara otomatis, dan dompet harus menambahkan dukungan terlebih dahulu. Pengembang inti mempertahankan target ini pada panggilan 29 Desember, tetapi ini bukan tanggal pasti.

Beberapa pekerjaan belum ditetapkan untuk peningkatan mana pun:

- **Menggabungkan tanda tangan**: Setelah leanVM, perangkat lunak yang menggabungkan banyak tanda tangan menjadi satu bukti, siap, tujuannya adalah agar semua validator memilih di setiap Epok lagi. Tim yang membangunnya memperkirakan bahwa leanVM akan siap pada akhir Juli 2027, setelah verifikasi formal dan audit. Itu bukan tanggal peningkatan.
- **Tanda tangan data dan pengguna**: Para peneliti juga berencana untuk mengganti komitmen KZG dengan komitmen data berbasis hash, dan untuk menggabungkan tanda tangan pengguna. Ini bisa tiba di peningkatan yang berbeda.

**Apa arti "paruh pertama tahun 2027"?** Ini adalah [target yang telah ditetapkan Ethlabs](https://pq.ethereum.org/plan/) untuk transisi pasca-kuantum Ethereum. Ini bukan jaminan bahwa setiap bagian jaringan akan tahan kuantum pada saat itu, dan ini bukan tenggat waktu bagi pengguna dompet. Dompet dan aplikasi akan mengadopsi metode baru secara bertahap, tergantung pada kapan masing-masing menambahkan dukungan.

## Apa yang perlu dilakukan pengguna? {#what-users-need-to-do}

**Sebagian besar pemegang belum perlu melakukan apa pun saat ini.** Tetap gunakan dompet Anda seperti biasa. Cara baru untuk mengamankan akun sedang direncanakan, tetapi dukungan akan bervariasi menurut dompet. Ikuti pengumuman resmi dompet Anda untuk mengetahui apa yang akan didukungnya dan kapan.

Jika Anda memegang ETH dalam jumlah yang signifikan, atau memegang kunci untuk orang lain, periksa panduan terbaru di bawah ini sebelum mengubah penyiapan Anda. Berhati-hatilah dengan apa pun yang dijual dengan klaim dapat membuat akun Anda aman dari kuantum sekarang.

**Jangan pernah membagikan frasa pemulihan Anda** kepada siapa pun yang mengatakan bahwa mereka dapat membuat dompet Anda aman dari kuantum. Itu adalah penipuan. Abaikan siapa pun yang meminta Anda untuk "memigrasikan" atau "mendaftarkan" kunci dompet Anda, atau mengirim ETH Anda ke suatu tempat untuk meningkatkannya.

<Card size="lg" title="Ikuti pekerjaan pascakuantum Ethereum" description="pq.ethereum.org melacak rencana, kemajuan, dan penelitian, dengan panduan untuk pemegang, pengembang, staker, dan tim infrastruktur." ctaLabel="Lihat apa artinya bagi Anda" href="https://pq.ethereum.org/for-you/" />

### Jika Anda menjalankan validator {#validators}

Ada pembaruan klien yang harus diinstal sebelum 7 Januari dan 26 Januari 2027: [periksa pemberitahuan untuk validator](/staking/#validator-notice).

Pendaftaran kunci pasca-kuantum belum aktif, jadi tidak ada yang perlu didaftarkan saat ini. Berdasarkan draf Izar saat ini, validator akan memerlukan kunci yang terdaftar atau konsolidasi yang valid untuk tetap aktif. [Lihat siapa yang mendaftarkan kunci dan apa yang masih terbuka](/roadmap/hegota/#registration).

### Jika Anda membangun di Ethereum {#developers}

- **Audit setiap tempat kontrak Anda memverifikasi tanda tangan**, termasuk `ecrecover`, izin, dan pemverifikasi kustom. [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151), yang direncanakan untuk Bogotá, mengubah cara `ecrecover` memperlakukan akun yang dimigrasikan dan biayanya, jadi jangan teruskan 3.000 gas tetap. Ini tidak mencakup pemverifikasi tanda tangan kustom, yang perlu Anda tinjau secara terpisah.
- **Uji izin token (EIP-2612) dan otorisasi transfer (EIP-3009)** terhadap akun yang dimigrasikan.
- **Jika kontrak Anda menggunakan `SELFDESTRUCT`**, periksa [aturan yang direncanakan untuk Bogotá](/roadmap/hegota/#selfdestruct). Berdasarkan draf EIP-8141, akun yang mengirimkan transaksi bingkai dan menghancurkan dirinya sendiri akan mempertahankan nonce, kode, dan penyimpanannya, sementara saldonya tetap ditransfer. Penggunaan lain akan tetap berfungsi seperti saat ini.

[Panduan lengkap untuk pengembang dan tim infrastruktur](https://pq.ethereum.org/for-you/)

## Kesalahpahaman umum {#misconceptions}

- **"Komputer kuantum sudah bisa mencuri kripto."** Tidak ada komputer kuantum yang didemonstrasikan secara publik yang dapat memecahkan tanda tangan yang melindungi akun Ethereum.
- **"Komputer kuantum akan menghancurkan seluruh Ethereum."** Hanya sebagian kriptografinya yang berisiko. Fungsi hash yang digunakan metode baru Ethereum belum diketahui dapat dipecahkan oleh komputer kuantum.
- **"Semua orang harus beralih dompet pada paruh pertama tahun 2027."** Tidak. Itu adalah [target Ethlabs untuk transisi jaringan](https://pq.ethereum.org/plan/), bukan tenggat waktu bagi dompet, aplikasi, atau pengguna untuk beralih. [Sebagian besar pemegang belum perlu bertindak hari ini](https://pq.ethereum.org/for-you/).
- **"Saya perlu membeli dompet atau token yang aman dari kuantum."** Tidak ada yang perlu Anda beli. Waspadalah terhadap siapa pun yang menjualnya.
- **"Saya harus memindahkan semua token saya ke alamat baru."** Belum tentu. Transaksi bingkai bertujuan untuk memungkinkan akun yang ada mengubah cara pengamanannya. Beberapa opsi, seperti akun pintar tertentu, menggunakan alamat baru, jadi periksa apa yang didukung dompet Anda.

## Pertanyaan yang sering diajukan {#faq}

<ExpandableCard title="Apa yang terjadi pada dompet yang tidak aktif?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

Ini masih menjadi pertanyaan terbuka. Beberapa akun belum digunakan selama bertahun-tahun. Pemiliknya mungkin tidak tahu bahwa mereka perlu beralih, atau mungkin telah kehilangan akses. Komunitas Ethereum belum menyepakati cara menanganinya. Jika Anda masih mengendalikan akun yang tidak aktif, Anda mungkin dapat mengalihkannya setelah metode baru tersedia dan dompet Anda mendukungnya.

</ExpandableCard>

<ExpandableCard title="Apakah beberapa akun lebih terekspos daripada yang lain?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Ya. Komputer kuantum di masa depan akan membutuhkan kunci publik akun untuk menyerangnya, dan tidak setiap akun telah mengungkapkannya.

Menerima ETH tidak mengungkapkan kunci publik dari akun Ethereum biasa. Hanya alamatnya yang terlihat. Mengirimkan transaksi mengungkapkan kunci publik onchain. Beberapa tanda tangan offchain, seperti masuk ke aplikasi atau menyetujui izin token, juga dapat mengungkapkannya kepada siapa pun yang melihat tanda tangan tersebut, bahkan jika akun tersebut tidak pernah mengirimkan transaksi.

Hanya akun yang kunci publiknya tidak pernah diungkapkan yang memiliki perlindungan ekstra ini. Ini bukan solusi permanen, karena menggunakan akun akan mengungkapkan kuncinya.

</ExpandableCard>

<ExpandableCard title="Bagaimana saya tahu kapan harus beralih?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Ikuti pengumuman resmi dompet Anda. Dukungan akan bervariasi, dan tidak setiap dompet akan menambahkannya pada saat yang sama. Anda juga dapat [mengikuti kemajuan dan panduan terbaru di pq.ethereum.org](https://pq.ethereum.org/for-you/). Waspadalah terhadap pesan tak terduga yang mendesak Anda untuk bertindak cepat.

</ExpandableCard>

<ExpandableCard title="Apakah EIP-7702 membuat akun saya aman dari kuantum?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Tidak dengan sendirinya. Pendelegasian EIP-7702 menambahkan kode kontrak pintar ke akun Anda, tetapi kunci asli Anda masih mengendalikannya. Akun yang aman dari kuantum memerlukan jenis tanda tangan baru dan cara untuk memensiunkan kunci lama.

</ExpandableCard>

<ExpandableCard title="Bagaimana dengan dana di aplikasi DeFi, bridge, atau jaringan lapisan 2?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Beralih akun akan melindungi apa yang dikendalikan oleh akun tersebut. Aplikasi, bridge, dan jaringan lapisan 2 memiliki keamanannya sendiri dan akan memperbaruinya secara terpisah. Ikuti pengumuman masing-masing proyek untuk rencananya.

</ExpandableCard>

## Bacaan lebih lanjut {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: rencana, kemajuan, dan penelitian tentang pekerjaan pascakuantum Ethereum
- [Pelacak transisi PQAI](https://forkcast.org/pqai/) - _Forkcast_: status peningkatan dan proposal
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: mengapa pekerjaan ini dilakukan sekarang
- [Mempersiapkan Ethereum untuk AI tingkat lanjut](/roadmap/security/ai-resilience/): bagaimana Ethereum memperkuat perangkat lunak dan kriptografinya terhadap kemajuan AI
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: perkiraan komputer kuantum yang dibutuhkan untuk memecahkan tanda tangan saat ini

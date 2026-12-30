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
<AlertTitle size="lg">ETH Anda aman saat ini. Sebagian besar pemegang belum perlu melakukan apa pun.</AlertTitle>
<AlertDescription>

Tidak ada komputer kuantum yang didemonstrasikan secara publik yang dapat memecahkan kriptografi Ethereum. Mesin yang lebih kuat suatu hari nanti mungkin dapat memecahkan sebagian darinya, jadi Ethereum bersiap jauh-jauh hari.

Per Desember 2026, [target dalam rencana pasca-kuantum Ethereum](https://pq.ethereum.org/plan/) adalah paruh pertama tahun 2027 untuk lapisan dasar Ethereum pasca-kuantum. Ini adalah target untuk jaringan, bukan tenggat waktu bagi pengguna dompet. Dompet, aplikasi, dan pengguna akan beralih seiring berjalannya waktu.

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

Peningkatan yang direncanakan akan memungkinkan dompet menambahkan jenis tanda tangan baru, termasuk yang tahan kuantum. Tujuannya adalah agar Anda tetap menggunakan akun yang ada dan mengubah cara pengamanannya, alih-alih memindahkan setiap token ke alamat baru. Menambahkan jenis tanda tangan baru saja tidak cukup: kunci asli akun juga harus dipensiunkan agar tidak dapat melewati kunci yang baru. Perubahan yang [dijadwalkan untuk peningkatan Hegotá](/roadmap/hegota/#other-scheduled-changes) dirancang untuk memungkinkan hal tersebut. Beberapa aplikasi, seperti protokol DeFi dan bridge, mungkin juga memerlukan pembaruan keamanan mereka sendiri.

### Melindungi jaringan {#protecting-the-network}

Validator akan beralih ke tanda tangan tahan kuantum. Tanda tangan ini jauh lebih besar daripada yang ada saat ini, dan validator terus-menerus menandatangani suara. Untuk menjaga jaringan tetap berjalan lancar, para peneliti sedang membangun cara untuk menggabungkan banyak tanda tangan menjadi satu bukti kecil yang dapat diperiksa oleh siapa pun.

### Melindungi jaringan penskalaan {#protecting-scaling-networks}

Jaringan [lapisan 2](/layer-2/) memublikasikan data ke Ethereum sehingga siapa pun dapat memeriksanya. Metode yang digunakan Ethereum untuk memverifikasi data tersebut, [komitmen KZG](/roadmap/danksharding/#what-is-kzg), dapat diretas oleh komputer kuantum, sehingga akan diganti. Setiap jaringan lapisan 2 juga perlu meningkatkan sistemnya sendiri, seperti bridge dan kunci admin.

## Kapan perubahan akan terjadi? {#timeline}

Perubahan akan tiba selangkah demi selangkah, melalui beberapa peningkatan jaringan. Peningkatan yang direncanakan masih dapat berubah sebelum ditayangkan.

Per Desember 2026, [rencana pasca-kuantum Ethereum](https://pq.ethereum.org/plan/) menetapkan langkah-langkah berikut:

- **Sekarang**: Tim riset dan klien sedang menguji metode baru di jaringan pengujian.
- **Kuartal pertama tahun 2027 (diunggulkan)**: [Peningkatan jaringan Hegotá](/roadmap/hegota/) disiapkan untuk memungkinkan akun memilih ikut serta dalam tanda tangan aman kuantum. Yayasan Ethereum lebih memilih untuk merilisnya pada kuartal ini, tetapi pengembang inti belum menetapkan tanggal. Dompet perlu mendukung metode baru sebelum orang dapat menggunakannya.
- **Tanda tangan validator (belum dipilih)**: Hegotá disiapkan untuk memungkinkan validator mendaftarkan kunci tahan kuantum bersama dengan kunci mereka saat ini ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Mendaftarkan kunci saja tidak mengubah apa pun, tetapi setiap validator perlu mendaftarkan satu kunci sebelum peralihan. Bagaimana validator kemudian beralih, dan apakah itu terjadi di Izar atau peningkatan selanjutnya, masih diputuskan.
- **Paruh pertama tahun 2027 (target)**: Lapisan dasar Ethereum pasca-kuantum, target yang ditetapkan Ethlabs pada 8 Desember 2026.
- **Setelah itu**: Dompet, aplikasi, dan pengguna beralih ke metode baru. Ini akan memakan waktu, dan tidak ada tanggal pasti.

Belum ada satu pun dari peningkatan ini yang memiliki tanggal pasti, dan tidak ada yang menjadi tenggat waktu bagi pengguna dompet.

## Apa yang perlu dilakukan pengguna? {#what-users-need-to-do}

**Sebagian besar pemegang belum perlu melakukan apa pun saat ini.** Tetap gunakan dompet Anda seperti biasa. Saat metode baru sudah siap, penyedia dompet diharapkan akan menjelaskan cara beralih.

Jika Anda memegang ETH dalam jumlah yang signifikan, atau memegang kunci untuk orang lain, periksa panduan terbaru di bawah ini sebelum mengubah penyiapan Anda. Berhati-hatilah dengan apa pun yang dijual dengan klaim dapat membuat akun Anda aman dari kuantum sekarang.

**Jangan pernah membagikan frasa pemulihan Anda** kepada siapa pun yang mengatakan bahwa mereka dapat membuat dompet Anda aman dari kuantum. Itu adalah penipuan. Abaikan siapa pun yang meminta Anda untuk "memigrasikan" atau "mendaftarkan" kunci dompet Anda, atau mengirim ETH Anda ke suatu tempat untuk meningkatkannya.

<Card size="lg" title="Ikuti pekerjaan pascakuantum Ethereum" description="pq.ethereum.org melacak rencana, kemajuan, dan penelitian, dengan panduan untuk pemegang, pengembang, staker, dan tim infrastruktur." ctaLabel="Lihat apa artinya bagi Anda" href="https://pq.ethereum.org/for-you/" />

## Kesalahpahaman umum {#misconceptions}

- **"Komputer kuantum sudah bisa mencuri kripto."** Tidak ada komputer kuantum yang didemonstrasikan secara publik yang dapat memecahkan tanda tangan yang melindungi akun Ethereum.
- **"Komputer kuantum akan menghancurkan seluruh Ethereum."** Hanya sebagian kriptografinya yang berisiko. Fungsi hash yang digunakan metode baru Ethereum belum diketahui dapat dipecahkan oleh komputer kuantum.
- **"Semua orang harus beralih dompet pada paruh pertama tahun 2027."** Tidak. [Rencana pasca-kuantum Ethereum](https://pq.ethereum.org/plan/) menetapkan target untuk lapisan dasar Ethereum, bukan tenggat waktu bagi semua dompet, aplikasi, atau pengguna untuk beralih. [Sebagian besar pemegang belum perlu bertindak hari ini](https://pq.ethereum.org/for-you/).
- **"Saya perlu membeli dompet atau token yang aman dari kuantum."** Tidak ada yang perlu Anda beli. Waspadalah terhadap siapa pun yang menjualnya.
- **"Saya harus memindahkan semua token saya ke alamat baru."** Rencananya adalah membiarkan Anda menyimpan akun Anda dan mengubah cara pengamanannya.

## Pertanyaan yang sering diajukan {#faq}

<ExpandableCard title="Apa yang terjadi pada dompet yang tidak aktif?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

Ini masih menjadi pertanyaan terbuka. Beberapa akun belum digunakan selama bertahun-tahun. Pemiliknya mungkin tidak tahu bahwa mereka perlu beralih, atau mungkin telah kehilangan akses. Komunitas Ethereum belum menyepakati cara menanganinya. Jika Anda memiliki akun tidak aktif yang masih Anda kendalikan, Anda akan dapat mengalihkannya setelah metode baru tersedia.

</ExpandableCard>

<ExpandableCard title="Apakah beberapa akun lebih terekspos daripada yang lain?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Ya, sedikit. Saat sebuah akun mengirimkan transaksi pertamanya, kunci publiknya menjadi terlihat onchain. Komputer kuantum di masa depan akan membutuhkan kunci publik tersebut untuk menyerang akun. Akun yang hanya menerima dana, dan tidak pernah memiliki tanda tangan yang dipublikasikan onchain (seperti izin token), hanya menampilkan alamatnya, yang memberikan perlindungan ekstra. Perlindungan tersebut berakhir saat pertama kali akun mengirimkan transaksi. Semua akun tetap harus beralih ke metode baru setelah tersedia.

</ExpandableCard>

<ExpandableCard title="Bagaimana saya tahu kapan harus beralih?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Penyedia dompet Anda diharapkan akan memberi tahu Anda setelah metode baru tersedia. Anda juga dapat [mengikuti kemajuan dan panduan terbaru di pq.ethereum.org](https://pq.ethereum.org/for-you/). Waspadalah terhadap pesan tak terduga yang mendesak Anda untuk bertindak cepat.

</ExpandableCard>

<ExpandableCard title="Apakah EIP-7702 membuat akun saya aman dari kuantum?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Tidak dengan sendirinya. Pendelegasian EIP-7702 menambahkan kode kontrak pintar ke akun Anda, tetapi kunci asli Anda masih mengendalikannya. Akun yang aman dari kuantum memerlukan jenis tanda tangan baru dan cara untuk memensiunkan kunci lama.

</ExpandableCard>

<ExpandableCard title="Bagaimana dengan dana di aplikasi DeFi, bridge, atau jaringan lapisan 2?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Beralih akun akan melindungi apa yang dikendalikan oleh akun tersebut. Aplikasi, bridge, dan jaringan lapisan 2 memiliki keamanannya sendiri dan akan memperbaruinya secara terpisah. Ikuti pengumuman masing-masing proyek untuk rencananya.

</ExpandableCard>

## Bacaan lebih lanjut {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: rencana, kemajuan, dan penelitian tentang pekerjaan pascakuantum Ethereum
- [Pelacak transisi PQAI](https://forkcast.org/pqai/) - _Forkcast_: status langsung dari setiap peningkatan dan proposal yang direncanakan
- [PQAI #0: Preparing Ethereum for a post-quantum, post-AI world](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: mengapa pekerjaan ini dilakukan sekarang
- [Mempersiapkan Ethereum untuk AI tingkat lanjut](/roadmap/security/ai-resilience/): bagaimana Ethereum memperkuat perangkat lunak dan kriptografinya terhadap kemajuan AI
- [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: perkiraan komputer kuantum yang dibutuhkan untuk memecahkan tanda tangan saat ini

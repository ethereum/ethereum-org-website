---
title: Mempersiapkan Ethereum untuk AI tingkat lanjut
description: Bagaimana kemajuan AI mengubah keamanan Ethereum, apa yang berisiko dan tidak berisiko, serta bagaimana protokol diperkuat sebagai tanggapannya.
lang: id
image: /images/roadmap/roadmap-security.png
alt: Peta jalan Ethereum
template: roadmap
summaryPoints:
  - Alat AI kini menemukan bug perangkat lunak lebih cepat daripada yang dapat ditinjau oleh manusia, dan alat ini membantu penyerang maupun pembela
  - Tanggapan Ethereum adalah perkuatan, melalui kriptografi konservatif, verifikasi formal, dan banyak tim independen
  - AI dan komputasi kuantum tidak mewajibkan sebagian besar pemegang ETH untuk melakukan apa pun saat ini
---

Hanya dalam beberapa tahun, model AI telah berkembang dari sekadar menyelesaikan satu baris kode menjadi menemukan kerentanan nyata di beberapa perangkat lunak yang paling banyak ditinjau di dunia. Untuk jaringan yang dibangun guna melindungi nilai selama beberapa dekade, hal itu mengubah gambaran keamanannya. Halaman ini menjelaskan apa yang diubah AI untuk Ethereum, apa yang tidak diubah, dan bagaimana protokol diperkuat sebagai tanggapannya.

Yayasan Ethereum sedang mempersiapkan AI tingkat lanjut dan [ancaman dari komputer kuantum](/roadmap/security/quantum-resistance/) secara bersamaan, karena sebagian besar pekerjaan yang sama mengatasi keduanya. Tujuannya adalah Ethereum yang "pasca-kuantum" dan "pasca-AI": dibangun agar tetap aman di dunia yang memiliki keduanya.

<ExpandableCard title="Apakah Ethereum terancam oleh AI saat ini?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

Tidak ada teknik AI yang diketahui publik yang dapat membobol tanda tangan yang melindungi akun Ethereum, dan sebagian besar pemegang ETH tidak perlu melakukan apa pun karena AI. Risiko yang lebih dekat ada pada perangkat lunak: AI membuat bug dalam kode lebih mudah ditemukan, itulah sebabnya tim yang membangun klien dan aplikasi Ethereum sedang memperkuat kode mereka sekarang. Para peneliti juga memperkirakan AI akan mempercepat penelitian yang pada akhirnya dapat melemahkan matematika di balik tanda tangan saat ini. Validator direncanakan untuk beralih ke tanda tangan aman-kuantum terlebih dahulu. Hingga mereka melakukannya, penalti otomatis untuk suara validator yang bertentangan dijeda mulai 7 Januari 2027, karena satu tanda tangan grup yang dipalsukan dapat digunakan untuk menghukum banyak validator sekaligus.&#x2060;<sup>[[12]](#further-reading)</sup>

</ExpandableCard>

## Apa yang diubah AI {#what-ai-changes}

AI memengaruhi keamanan Ethereum dengan dua cara berbeda: AI mempercepat pencarian bug dalam perangkat lunak, dan mungkin mempercepat penelitian tentang matematika di balik [kriptografi](/glossary/#cryptography).

### Menemukan bug dalam perangkat lunak {#finding-bugs}

Model AI telah menemukan bug dalam perangkat lunak produksi lebih cepat daripada yang dapat ditinjau oleh manusia. Yayasan Ethereum mencatat bahwa ini termasuk ribuan bug di kernel Linux, salah satu basis kode yang paling banyak diteliti di dunia.&#x2060;<sup>[[1]](#further-reading)</sup>

Segala sesuatu yang dibangun di Ethereum adalah perangkat lunak: klien yang menjalankan jaringan, [kontrak pintar](/glossary/#smart-contract) yang menjadi dasar pembuatan aplikasi, dan dompet yang digunakan orang-orang. Alat yang sama yang membantu penyerang menemukan celah juga membantu pembela. Yang terpenting adalah siapa yang sampai di sana lebih dulu, dan seberapa cepat celah tersebut diperbaiki.

### Melemahkan matematika di balik kriptografi {#weakening-the-math}

Kriptografi bergantung pada masalah matematika yang diyakini sangat sulit untuk dipecahkan. Tanda tangan Ethereum, misalnya, bergantung pada masalah yang melibatkan kurva eliptik. Model AI mulai menyempurnakan algoritma yang telah bertahan selama beberapa dekade, dan para peneliti Yayasan Ethereum tidak menganggap matematika di balik kriptografi sebagai pengecualian.&#x2060;<sup>[[1]](#further-reading)</sup>

Itu tidak berarti AI akan membobol kriptografi Ethereum. Seperti yang diungkapkan oleh para peneliti Yayasan Ethereum:

> Ini tidak serta merta menyiratkan bahwa AI dapat atau akan mematahkan asumsi kesulitan yang menjadi sandaran kriptografi kita.

Namun, hal ini menambah ketidakpastian tentang berapa lama asumsi saat ini akan bertahan. Tidak seperti serangan kuantum, algoritma yang lebih baik tidak akan membutuhkan jenis perangkat keras baru: algoritma tersebut dapat berjalan di komputer non-kuantum saat ini segera setelah seseorang menemukannya.

Asumsi kriptografi juga dapat melemah secara tiba-tiba. Pada bulan Desember 2026, para peneliti Yayasan Ethereum memperingatkan bahwa BN254, sebuah kurva eliptik yang digunakan oleh beberapa aplikasi privasi dan sistem bukti tanpa pengetahuan, "kini harus diperlakukan sebagai tidak aman, termasuk terhadap penyerang klasik non-kuantum."&#x2060;<sup>[[2]](#further-reading)</sup> Peringatan tersebut tidak menyebutkan bagaimana kelemahan itu ditemukan. Hal ini muncul beberapa hari setelah badan keamanan AS mengatakan bahwa perusahaan AI telah mengungkapkan penemuan yang memengaruhi beberapa kriptografi yang sedang digunakan, sembari menilai tidak ada ancaman yang meluas dan mendesak.&#x2060;<sup>[[3]](#further-reading)</sup> Peringatan ini tidak memengaruhi keamanan konsensus Ethereum atau akun biasa, dan ETH serta token di dompet biasa tidak memerlukan tindakan apa pun. Orang-orang yang menggunakan aplikasi yang bergantung pada BN254 harus mengikuti panduan aplikasi tersebut.

## Bagaimana Ethereum merespons {#how-ethereum-is-responding}

Jawaban Ethereum terhadap AI bukanlah fitur tunggal. Ini adalah komitmen terhadap **perkuatan**: membuat setiap lapisan lebih sulit dibobol, bahkan bagi penyerang dengan alat yang jauh lebih baik.

### Kriptografi konservatif {#conservative-cryptography}

Yayasan Ethereum menganjurkan peralihan ke **kriptografi berbasis hash**, yang bergantung pada beberapa matematika paling konservatif dan dipelajari dengan baik yang tersedia. Ethereum sudah bergantung pada keamanan fungsi hash. Skema tanda tangan yang baru masih memerlukan peninjauan yang cermat tentang bagaimana mereka menggunakan fungsi-fungsi tersebut dan bagaimana mereka diimplementasikan. Para peneliti Yayasan Ethereum merekomendasikan keluarga fungsi hash Keccak untuk semua pekerjaan ini, termasuk Keccak-256, fungsi hash yang telah digunakan Ethereum sejak peluncuran, karena Keccak telah bertahan dari upaya pembobolan selama bertahun-tahun dan masih memiliki margin keamanan yang luas.&#x2060;<sup>[[4]](#further-reading)</sup>

Langkah yang sama melindungi dari komputer kuantum, itulah sebabnya kedua ancaman tersebut berbagi satu rencana. Tanda tangan validator, akun pengguna, dan data yang dipublikasikan oleh [rollup](/glossary/#rollups) semuanya akan beralih, meskipun skema tanda tangan mana yang akan digunakan akun masih diputuskan. [Bagaimana Ethereum bersiap menghadapi komputer kuantum](/roadmap/security/quantum-resistance/#the-plan) menjelaskan setiap bagian secara lebih rinci.

### Verifikasi formal {#formal-verification}

Pengujian dapat menunjukkan bahwa kode berfungsi dalam kasus yang terpikirkan untuk diuji oleh seseorang. **Verifikasi formal** melangkah lebih jauh: ini menggunakan bukti matematis untuk menunjukkan bahwa kode berperilaku persis seperti yang tertulis dalam spesifikasinya, yang dapat menyingkirkan seluruh kelas bug yang dicakup oleh spesifikasi dan bukti tersebut. Hal itu menjadi lebih penting ketika penyerang dapat mencari bug dengan kecepatan mesin.

Para peneliti Ethereum ingin komponen inti diverifikasi secara formal. EthLib adalah salah satu contohnya: sebuah pustaka blok penyusun Ethereum, mulai dari fungsi hash dan tanda tangan hingga aturan konsensus, dengan bukti yang diperiksa oleh mesin.&#x2060;<sup>[[5]](#further-reading)</sup> Yayasan Ethereum juga mendukung verifikasi formal zkEVM, sistem yang membuktikan bahwa transaksi Ethereum dieksekusi dengan benar, bersama dengan sistem bukti yang menjadi sandarannya.&#x2060;<sup>[[6]](#further-reading)</sup>

### Keamanan sebelum fitur {#security-before-features}

Yayasan Ethereum telah menggandakan ukuran tim keamanan protokolnya, dan telah menarik salah satu proposalnya sendiri dari [peningkatan Hegotá](/roadmap/hegota/) yang awalnya direncanakan untuk meluangkan waktu rekayasa demi perkuatan.&#x2060;<sup>[[1]](#further-reading)</sup> Pada bulan Desember 2026, mereka menjadikan keamanan pasca-kuantum dan AI sebagai prioritas utama bagi semua stafnya, "bahkan dengan mengorbankan kemajuan pada peta jalan lainnya."&#x2060;<sup>[[7]](#further-reading)</sup>

Protokol yang lebih sederhana juga memberikan lebih sedikit celah bagi penyerang untuk beraksi. [Menyederhanakan Ethereum](/roadmap/security/#simpler-and-more-efficient-protocol) dan menghapus utang teknis adalah bagian dari upaya yang sama.

### Banyak tim independen {#independent-teams}

Ethereum berjalan pada [beberapa klien yang dibangun secara independen](/developers/docs/nodes-and-clients/client-diversity/), yang membantu membatasi kerusakan yang dapat ditimbulkan oleh bug pada salah satu klien tersebut. [Program bug bounty](/bug-bounty/) memberi imbalan kepada siapa saja yang menemukan masalah dan melaporkannya secara bertanggung jawab, dan alat AI dapat membantu setiap tim ini menemukan dan memperbaiki masalah dengan lebih cepat.

## Apa artinya ini bagi Anda {#what-this-means-for-you}

- **Jika Anda memegang ETH:** sebagian besar pemegang tidak perlu melakukan apa pun saat ini karena ancaman-ancaman ini. Jika peningkatan di kemudian hari memberi Anda cara baru untuk mengamankan akun Anda, dukungan akan bervariasi berdasarkan dompet, jadi ikuti pengumuman resmi dompet Anda. **Tidak ada peningkatan yang akan pernah mewajibkan Anda untuk mengirim ETH Anda kepada siapa pun atau membagikan frasa pemulihan Anda.** Waspadalah terhadap penipu yang menggunakan berita utama tentang AI dan kriptografi yang rusak untuk menciptakan kepanikan.
- **Jika Anda menjalankan validator:** perbarui perangkat lunak klien Anda dan [periksa pemberitahuan saat ini untuk validator](/staking/#validator-notice).
- **AI juga telah mengubah penipuan.** Video deepfake, kloning suara, dan chatbot AI yang mengarahkan ke situs web palsu semuanya digunakan saat ini. [Pelajari cara mengenali penipuan kripto](/security/scams/).
- **Jika Anda membiarkan agen AI menggunakan dompet Anda:** beri mereka akun terpisah yang hanya berisi dana yang mereka butuhkan, dan tetapkan batas pengeluaran. [Pelajari cara mengelola persetujuan dan delegasi](/security/ethereum/#manage-approvals-permits-and-delegations).
- **Jika Anda membangun di Ethereum:** asumsikan penyerang memiliki alat AI yang dapat membaca kode Anda lebih cepat daripada manusia mana pun. Gunakan audit, metode formal, dan bug bounty, serta gunakan alat AI yang sama untuk mencari masalah sebelum penyerang melakukannya. Jika aplikasi, rollup, atau jembatan Anda bergantung pada bukti BN254, periksa kembali pertahanannya sekarang.

## Linimasa {#timeline}

Ketahanan AI berbagi linimasanya dengan [peralihan ke kriptografi aman-kuantum](/roadmap/security/quantum-resistance/#timeline). Ini adalah target untuk jaringan, bukan komitmen atau tenggat waktu bagi pengguna dompet, dan dapat berubah.

- **Heze, kemudian Izar (tanggal belum ditentukan):** Heze dan pendamping lapisan eksekusi memungkinkan validator mendaftarkan kunci tahan kuantum. Izar direncanakan untuk mengalihkan validator ke kunci tersebut&#x2060;<sup>[[11]](#further-reading)</sup>
- **Bogotá (target pengerjaan: akhir kuartal pertama atau awal kuartal kedua 2027):** peningkatan ini direncanakan untuk memungkinkan akun ikut serta dalam tanda tangan tahan kuantum. Pengembang inti mempertahankan target ini pada 29 Desember 2026, tetapi ini bukan tanggal yang dikonfirmasi&#x2060;<sup>[[11]](#further-reading)</sup>
- **Paruh pertama 2027 (target Ethlabs):** target yang ditetapkan Ethlabs pada 8 Desember 2026 untuk lapisan dasar Ethereum yang pasca-kuantum dan memiliki ketahanan terhadap AI. Ini tidak berarti bahwa setiap dompet, aplikasi, dan jaringan lapisan 2 akan berpindah pada saat itu&#x2060;<sup>[[8]](#further-reading)</sup>

<LinkWithArrow href="https://pq.ethereum.org/plan/">Lihat informasi terbaru tentang rencana pasca-kuantum Ethereum</LinkWithArrow>

## Pertanyaan yang sering diajukan {#faq}

<ExpandableCard title="Bisakah AI memecahkan kriptografi Ethereum?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

Sejauh ini belum ada yang menunjukkannya. Tidak ada teknik AI yang diketahui publik dapat membobol tanda tangan yang melindungi akun dan validator Ethereum, dan banyak peneliti menganggap pembobolan mendadak tidak mungkin terjadi. Mereka tetap bersiap, karena algoritma yang lebih baik dapat muncul kapan saja. Beralih ke kriptografi berbasis hash yang konservatif mengurangi risiko tersebut.

</ExpandableCard>

<ExpandableCard title="Mengapa AI dan komputasi kuantum dianggap sebagai satu masalah?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

Keduanya dapat melemahkan matematika yang menjadi sandaran tanda tangan saat ini, dan mengganti kriptografi kurva eliptik dengan kriptografi berbasis hash mengatasi hal tersebut untuk keduanya. Memperlakukan keduanya sebagai satu program menghindari dua migrasi terpisah. Sisi perangkat lunak dari ancaman AI membutuhkan jawabannya sendiri: perkuatan dan verifikasi formal. Beberapa peneliti melihat kedua tujuan tersebut sebagai hal yang terpisah alih-alih saling melengkapi, dan menunjukkan bahwa menulis ulang perangkat lunak klien untuk kriptografi baru menambah kode baru untuk diamankan.&#x2060;<sup>[[9]](#further-reading)</sup>

</ExpandableCard>

<ExpandableCard title="Apakah 'pasca-AI' berarti Ethereum aman dari AI apa pun di masa depan?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

Tidak. "Pasca-AI" adalah sebuah tujuan, bukan jaminan. Para peneliti Ethlabs di balik rencana 2027 menggambarkannya sebagai kriptografi yang bersandar pada sesedikit mungkin asumsi, dan perangkat lunak klien yang diperkuat terhadap model AI yang menemukan bug dalam skala besar.&#x2060;<sup>[[10]](#further-reading)</sup> Tidak ada sistem yang dapat disertifikasi aman terhadap setiap kemampuan di masa depan. Tujuannya adalah membuat Ethereum sesulit mungkin untuk dibobol, dan untuk terus menyempurnakannya.

</ExpandableCard>

## Bacaan lebih lanjut {#further-reading}

1. [PQAI #0: Mempersiapkan Ethereum untuk dunia pasca-kuantum, pasca-AI](https://blog.ethereum.org/2026/11/23/pqai-0) - _Yayasan Ethereum_
2. [Peringatan keamanan tentang kurva BN254](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _Yayasan Ethereum_
3. [Pernyataan bersama tentang kemajuan terbaru dalam kemampuan kriptografi dan keamanan siber](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) - _CISA, NSA, dan ONCD_
4. [PQAI #1: Satu hash untuk menguasai semuanya: Keccak-256 untuk era pasca-kuantum, pasca-AI Ethereum](https://blog.ethereum.org/2026/11/24/pqai-1) - _Yayasan Ethereum_
5. [EthLib: primitif Ethereum yang diverifikasi secara formal](https://github.com/ethereum/EthLib) - _GitHub_
6. [Proyek zkEVM terverifikasi](https://verified-zkevm.org/) - _Yayasan Ethereum_
7. [PQAI #2: Mode Perang Kriptografi](https://blog.ethereum.org/2026/12/08/pqai-2) - _Yayasan Ethereum_
8. [Rencana pasca-kuantum Ethereum](https://pq.ethereum.org/plan/) - _Yayasan Ethereum_
9. [Pemikiran awal tentang pqai27](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
10. [Pandangan Ethlabs tentang linimasa pasca-kuantum dan pasca-AI](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_
11. [Panggilan All Core Devs Execution #252, 29 Desember 2026](https://forkcast.org/calls/acde/252/) - _Forkcast_
12. [Peningkatan lapisan konsensus untuk 7 Januari 2027: menjeda sementara pemotongan pemberi atestasi otomatis](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727) - _Yayasan Ethereum_

- [Mempersiapkan Ethereum untuk komputer kuantum](/roadmap/security/quantum-resistance/)
- [Mengapa keamanan itu penting](/security/)

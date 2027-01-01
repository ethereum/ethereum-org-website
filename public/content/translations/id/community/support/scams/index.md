---
title: Saya ditipu atau kehilangan dana
metaTitle: Bantuan & pelaporan penipuan
description: Apa yang harus dilakukan jika Anda telah ditipu, cara mengamankan aset Anda yang tersisa, dan ke mana harus melaporkan penipuan.
lang: id
---

Penipuan mata uang kripto menargetkan orang-orang dari semua tingkat pengalaman, termasuk para profesional di bidang keuangan dan teknologi. Anda tidak sendirian, dan berada di sini adalah langkah pertama yang tepat.

<Alert variant="error">
<AlertEmoji text=":rotating_light:"/>
<AlertContent>
<AlertDescription>

**Tidak ada yang dapat membatalkan transaksi rantai blok.** Jika seseorang menghubungi Anda dan mengklaim bahwa mereka dapat memulihkan dana Anda dengan imbalan biaya, itu hampir pasti merupakan penipuan kedua. Lihat [penipuan pemulihan](#recovery-scams) di bawah ini.

</AlertDescription>
</AlertContent>
</Alert>

## Apa yang terjadi? {#what-happened}

- [Saya mengirim kripto ke penipu, atau menandatangani sesuatu yang seharusnya tidak saya lakukan](#secure-assets)
- [Akun bursa saya diretas, atau saya tidak dapat menarik dana saya](#exchanges)
- [Saya membeli token yang tidak berharga atau yang tidak dapat saya jual](#worthless-tokens)
- [Saya membeli ETH atau token testnet](#testnet-tokens)
- [Seseorang menawarkan untuk memulihkan dana saya](#recovery-scams)

## Amankan aset Anda yang tersisa {#secure-assets}

Jika Anda berinteraksi dengan penipu atau mencurigai dompet Anda telah disusupi, segera ambil langkah-langkah ini. Jika akun Anda kosong, jangan kirim ETH ke akun tersebut untuk membayar biaya: akun yang disusupi dapat diatur untuk mengambil apa pun yang masuk secara instan.

1. **Pindahkan dana yang tersisa** ke dompet baru dengan **frasa pemulihan baru**, yang dibuat di perangkat yang Anda percayai. Akun baru di dalam dompet yang sama tidaklah aman
2. **Cabut persetujuan token.** Penipu sering kali mengelabui Anda untuk menyetujui pembelanjaan token tanpa batas. Mencabut izin ini mencegah pengurasan dompet Anda lebih lanjut. Jika frasa pemulihan atau kunci privat Anda terekspos, lewati langkah ini: penipu dapat memindahkan token Anda secara langsung, jadi anggaplah akun tersebut telah hilang
3. **Ubah kata sandi** pada akun bursa mana pun yang mungkin tertaut
4. **Aktifkan autentikasi dua faktor (2FA)** pada semua akun yang terkait dengan kripto
5. **Periksa apakah akun Anda tertaut ke kode orang lain.** Penipu dapat mengelabui Anda untuk menandatangani "pendelegasian akun" yang memungkinkan mereka mengontrol akun Anda. [Periksa dan hapus pendelegasian tersebut](/guides/how-to-check-and-remove-eip-7702-delegation/) jika Anda tidak mengaturnya sendiri. Seperti halnya mencabut persetujuan, ini hanya membantu jika frasa pemulihan Anda masih aman

Jika dana sedang dikuras saat ini, [SEAL 911](https://securityalliance.org/our-work/seal-911) menghubungkan Anda dengan peneliti keamanan sukarela yang merespons peretasan aktif. Hubungi mereka hanya melalui situs web resmi mereka, karena penipu juga menyamar sebagai penolong pemulihan.

### Cara mencabut persetujuan token {#revoke-approvals}

Saat Anda berinteraksi dengan aplikasi terdesentralisasi (dapp) atau kontrak pintar, Anda mungkin telah memberikannya izin untuk membelanjakan token Anda. Jika penipu mengelabui Anda untuk menyetujui kontrak berbahaya, mereka dapat terus menguras token Anda bahkan setelah penipuan awal.

Gunakan alat-alat ini untuk memeriksa dan mencabut persetujuan:

- [Revoke.cash](https://revoke.cash/): hubungkan dompet Anda untuk melihat semua persetujuan yang aktif dan mencabutnya
- [Revokescout](https://eth.blockscout.com/essential-dapps/revoke): periksa dan cabut persetujuan melalui Blockscout
- [Pemeriksa Persetujuan Token Etherscan](https://etherscan.io/tokenapprovalchecker): periksa dan cabut persetujuan melalui Etherscan

<DocLink href="/guides/how-to-revoke-token-access/">
  Panduan langkah demi langkah: Cara mencabut akses token
</DocLink>

## Jika Anda menggunakan bursa terpusat {#exchanges}

Bursa seperti Coinbase, Kraken, atau Binance menyimpan kripto atas nama Anda. Tidak seperti dompet yang Anda kontrol, mereka terkadang dapat membekukan atau memulihkan dana yang masih ada di dalam platform mereka, jadi hubungi mereka dengan cepat.

- **Jika akun bursa Anda diretas,** segera hubungi tim dukungan bursa, tetapi hanya melalui situs web atau aplikasi resminya. Akun dukungan palsu di media sosial dan iklan pencarian menargetkan orang-orang yang berada dalam situasi ini. Kemudian ubah kata sandi Anda, atur kembali autentikasi dua faktor, dan periksa alamat penarikan, kunci API, atau perangkat yang tidak Anda kenali
- **Jika Anda mengirim kripto dari bursa ke penipu,** bursa tidak dapat membatalkan penarikan tersebut. Tetap laporkan hal ini ke bursa dan penegak hukum. Jika dana tersebut mendarat di bursa lain, bursa tersebut mungkin dapat membekukannya
- **Jika sebuah "platform" tidak mengizinkan Anda melakukan penarikan** kecuali Anda membayar biaya, pajak, atau deposit terlebih dahulu, itu adalah penipuan. Berhentilah mengirim uang. Bursa asli memotong biaya dari saldo Anda; mereka tidak pernah meminta Anda untuk mengirim lebih banyak uang terlebih dahulu
- **Jika bursa ditutup atau membekukan penarikan,** mendapatkan uang kembali biasanya melalui proses hukum resmi, seperti klaim kebangkrutan. Penipu mengirim email "klaim dana Anda" palsu yang menampilkan nama bursa tetapi berasal dari alamat yang berbeda, jadi periksa alamat email lengkap pengirim, bukan hanya namanya, dan hanya ikuti tautan dari situs web resmi bursa atau administrator yang ditunjuk pengadilan

## Jika Anda membeli token yang tidak berharga {#worthless-tokens}

Siapa pun dapat membuat token, memberinya nama apa pun, dan membuatnya terlihat berharga, termasuk salinan dari token asli. Jika Anda membeli token yang nilainya anjlok menjadi nol, tidak dapat dijual, atau ternyata palsu:

- **Jangan kirim lebih banyak uang** atau menyetujui apa pun untuk "membuka kunci" atau menjualnya. Token yang dibuat sedemikian rupa sehingga hanya pembuatnya yang dapat menjual adalah jebakan umum
- **Abaikan token yang tidak Anda harapkan.** Jika ada token yang masuk ke dompet Anda, jangan kunjungi tautan atas namanya atau mencoba menjualnya
- **Periksa alamat kontrak** dengan yang tercantum di situs web resmi proyek sebelum Anda membeli apa pun lagi
- **Laporkan alamat kontrak token** di Chainabuse atau Etherscan untuk memperingatkan orang lain

Kerugian dari token yang kehilangan nilai biasanya tidak dapat dipulihkan, dan pembuat anonim yang meninggalkan proyek dengan membawa uang investor ("rug pull") jarang tertangkap.

<DocLink href="/guides/how-to-id-scam-tokens/">
  Cara mengidentifikasi token penipuan
</DocLink>

## Jika Anda membeli ETH atau token testnet {#testnet-tokens}

Testnet adalah jaringan latihan untuk pengembang. ETH dan token mereka, seperti Sepolia ETH, dimaksudkan untuk gratis dan **tidak memiliki nilai nyata**. Jika seseorang menjual token testnet kepada Anda seolah-olah itu asli, atau berjanji untuk mengubahnya menjadi ETH asli, itu adalah penipuan.

Jika dompet Anda menunjukkan saldo yang tidak Anda harapkan, periksa di jaringan mana saldo tersebut berada. Pengembang yang membutuhkan ETH testnet bisa mendapatkannya secara gratis dari [faucet](/developers/docs/networks/#sepolia).

## Laporkan alamat dan situs web penipuan {#report}

Pelaporan membantu memperingatkan pengguna lain dan dapat membantu penyelidikan penegak hukum. Dokumentasikan semuanya: hash transaksi, alamat dompet, tangkapan layar, dan komunikasi apa pun dengan penipu.

### Laporkan alamat penipuan {#report-address}

- [Chainabuse](https://www.chainabuse.com/): basis data pelaporan penipuan dan kecurangan yang digerakkan oleh komunitas. Kirimkan laporan dan cari alamat penipuan yang diketahui
- [Laporan Etherscan](https://info.etherscan.com/report-address/): tandai alamat di penjelajah blok Ethereum yang paling banyak digunakan
- [CryptoScamDB](https://cryptoscamdb.org/): basis data sumber terbuka yang melacak penipuan mata uang kripto

### Laporkan situs web atau akun media sosial penipuan {#report-website}

- [PhishTank](https://phishtank.org/): kirimkan dan verifikasi URL phishing
- [Google Safe Browsing](https://safebrowsing.google.com/safebrowsing/report_phish/): laporkan situs phishing ke Google agar diblokir di Chrome dan peramban lainnya
- [Netcraft](https://report.netcraft.com/report): laporkan situs web berbahaya dan curang
- Laporkan langsung di platform media sosial tempat penipuan terjadi (Twitter/X, Discord, Telegram semuanya memiliki fitur pelaporan)

### Laporkan ke penegak hukum {#report-law-enforcement}

- **Amerika Serikat:** [Pusat Pengaduan Kejahatan Internet FBI (IC3)](https://www.ic3.gov/)
- **Inggris Raya:** [Laporkan Penipuan](https://www.reportfraud.police.uk/) (Inggris, Wales, dan Irlandia Utara; di Skotlandia, hubungi Kepolisian Skotlandia di 101)
- **Uni Eropa:** [Europol](https://www.europol.europa.eu/report-a-crime)
- **Negara lain:** ajukan laporan ke polisi setempat Anda. Penipuan mata uang kripto adalah kejahatan di sebagian besar yurisdiksi

## Analisis apa yang terjadi {#analyze}

Memahami ke mana dana Anda pergi dapat membantu pelaporan dan mungkin mendukung upaya pemulihan jika dana tersebut mendarat di bursa terpusat.

- [Blockscout](https://eth.blockscout.com/): penjelajah blok sumber terbuka untuk mencari hash transaksi atau alamat dompet apa pun untuk melihat ke mana dana dikirim
- [Etherscan](https://etherscan.io/): cari hash transaksi atau alamat dompet apa pun untuk melihat ke mana dana dikirim
- [Pencarian Chainabuse](https://www.chainabuse.com/): periksa apakah suatu alamat telah dilaporkan oleh korban lain
- [MetaSleuth](https://metasleuth.io/) oleh BlockSec: alat pelacakan transaksi visual yang memetakan aliran dana

**Jika dana dikirim ke bursa terpusat** (seperti Coinbase, Binance, Kraken), segera hubungi tim dukungan mereka dengan detail transaksi. Bursa terkadang dapat membekukan akun yang ditandai karena penipuan.

## Kenyataan pahit {#hard-truth}

Karena Ethereum terdesentralisasi, tidak ada otoritas pusat yang dapat membatalkan transaksi atau memulihkan dana yang dicuri. Setelah transaksi dikonfirmasi di rantai blok, transaksi tersebut bersifat final.

Pelaporan tetap berharga. Laporan membantu penegak hukum melacak sindikat penipuan terorganisir, dan menandai alamat di Chainabuse dan Etherscan akan memperingatkan calon korban di masa mendatang.

## Waspadai penipuan pemulihan {#recovery-scams}

Penipuan pemulihan secara khusus menargetkan orang-orang yang telah kehilangan dana. Penipu memantau media sosial untuk mencari orang-orang yang berbicara tentang penipuan, lalu menghubungi mereka dengan menyamar sebagai "penyelidik rantai blok" atau "pakar pemulihan kripto."

Mereka berjanji untuk melacak dan memulihkan kripto Anda yang dicuri dengan imbalan biaya di muka. Setelah Anda membayar, mereka menghilang. Beberapa menyamar sebagai polisi atau lembaga pemerintah, atau mengarahkan Anda ke situs web pelaporan kejahatan palsu, jadi ketik sendiri alamat situs pelaporan resmi ke peramban Anda.

**Tidak ada layanan sah yang dapat membatalkan transaksi rantai blok.** Siapa pun yang menjanjikan hal ini berbohong. Ini adalah salah satu penipuan lanjutan yang paling umum.

## Pelajari cara mengenali penipuan lainnya {#scam-types}

Penipu menggunakan kembali beberapa trik yang sama, mulai dari giveaway palsu dan peniru identitas hingga jebakan tanda tangan. Mempelajarinya adalah cara terbaik untuk menghindari menjadi target lagi: lihat [cara mengenali penipuan kripto](/security/scams/).

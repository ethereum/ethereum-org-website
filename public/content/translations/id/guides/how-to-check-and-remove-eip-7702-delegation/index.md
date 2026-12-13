---
title: Cara memeriksa dan menghapus pendelegasian EIP-7702
description: "Panduan langkah demi langkah untuk pendelegasian EIP-7702: periksa apakah akun Ethereum Anda menjalankan kode kontrak pintar, putuskan apakah itu aman, dan hapus pendelegasian tersebut."
lang: id
---

Sejak [pembaruan Pectra](/roadmap/pectra/) pada Mei 2025, akun Ethereum biasa dapat menyerahkan perilakunya kepada [kontrak pintar](/glossary/#smart-contract). Itu disebut **pendelegasian EIP-7702**. Dompet menggunakannya untuk fitur-fitur yang berguna, seperti pemrosesan batch beberapa tindakan ke dalam satu transaksi atau membiarkan orang lain membayar [gas](/glossary/#gas) Anda. Namun, satu tanda tangan juga dapat memberikan kontrol kepada kontrak atas segala hal di akun Anda.

Panduan ini menunjukkan kepada Anda cara memeriksa apakah akun Anda memiliki pendelegasian, cara memutuskan apakah itu pendelegasian yang Anda harapkan, dan cara menghapusnya.

## Apa sebenarnya pendelegasian itu {#what-a-delegation-is}

Anggap saja seperti surat kuasa. Akun Anda tetap menyimpan alamat, saldo, dan kunci privatnya, tetapi setiap kali dipanggil, atau menerima ETH, akun tersebut menjalankan kode kontrak yang Anda delegasikan.

Tiga hal yang perlu diketahui di awal:

- **Pendelegasian bersifat tetap.** Pendelegasian tidak memiliki masa berlaku. Pendelegasian akan tetap ada sampai Anda mengganti atau menghapusnya.
- **Pendelegasian dapat berlaku di lebih dari satu jaringan.** Beberapa pendelegasian ditandatangani untuk berfungsi di setiap jaringan yang mendukung EIP-7702, bukan hanya jaringan yang sedang Anda gunakan.
- **Kunci privat Anda masih berfungsi.** Mendelegasikan tidak akan mengunci Anda. Kunci Anda masih dapat mengganti atau menghapus pendelegasian, selama tidak ada orang lain yang memilikinya.

## Langkah 1: Periksa akun Anda {#step-1-check-your-account}

1. Cari alamat Anda di penjelajah blok, seperti [Blockscout](https://eth.blockscout.com/) atau [Etherscan](https://etherscan.io/). [Revoke.cash](https://revoke.cash/) juga mencantumkan pendelegasian di banyak jaringan pada tab "Delegations" miliknya, tetapi tidak dapat menghapusnya.
2. Di halaman alamat, cari baris yang menunjukkan alamat yang didelegasikan atau "EIP-7702". Jika ada, akun Anda telah didelegasikan, dan nama atau alamat yang ditampilkan adalah kontrak yang sekarang dijalankan oleh akun Anda.
3. **Ulangi langkah ini di setiap jaringan yang Anda gunakan**, termasuk jaringan yang saldonya sedang kosong saat ini. Pendelegasian di sana dapat mengambil apa pun yang Anda kirimkan berikutnya. Pendelegasian di satu jaringan tidak akan muncul di penjelajah jaringan lain.

Jika tidak ada pendelegasian, tidak ada yang perlu dihapus di jaringan tersebut.

Jika Anda tidak ingin bergantung pada label penjelajah: kode akun yang didelegasikan memiliki panjang 23 bita, `0xef0100` diikuti oleh alamat 20 bita dari kontrak yang didelegasikannya. Akun biasa tanpa pendelegasian tidak memiliki kode sama sekali. Pengembang dapat membaca kode ini secara langsung dengan metode JSON-RPC [`eth_getCode`](/developers/docs/apis/json-rpc/#eth-getcode).

## Langkah 2: Putuskan apakah Anda mengharapkannya {#step-2-decide-whether-you-expect-it}

Tanyakan pada diri Anda:

- **Apakah Anda secara sadar mengaktifkan fitur "akun pintar" di dompet Anda?** Jika ya, dompet Anda seharusnya mengenali kontrak yang disiapkannya.
- **Apakah penjelajah menamainya sesuai dengan dompet Anda?** Penjelajah melabeli kontrak dompet umum berdasarkan nama. Nama yang cocok dengan dompet Anda adalah pertanda baik. Kontrak yang tidak bernama atau tidak terverifikasi bukanlah pertanda baik. ethereum.org juga menyimpan daftar singkat [implementasi yang diketahui](/roadmap/pectra/7702/#known-implementations) yang telah diaudit.
- **Apakah ada situs web yang meminta Anda untuk menandatanganinya?** Di bawah standar EIP-7702, aplikasi tidak seharusnya meminta Anda untuk menandatangani pendelegasian, dan dompet tidak seharusnya membiarkan mereka melakukannya. Situs web yang memintanya adalah tanda bahaya.

Setiap pendelegasian memerlukan tanda tangan kunci privat Anda. Jika Anda tidak mengenali kontrak tersebut dan Anda tidak menyiapkannya melalui dompet Anda, entah Anda menandatangani sesuatu tanpa menyadari apa itu, atau orang lain memiliki kunci Anda. **Jika Anda tidak dapat mengesampingkan kemungkinan kedua, langsung ke Langkah 4.** Menghapus pendelegasian tidak akan membantu selama penyerang masih memiliki kunci Anda.

## Langkah 3: Hapus pendelegasian {#step-3-remove-the-delegation}

Anda menghapus pendelegasian dengan menandatangani pendelegasian baru yang mengarah ke **alamat nol** (`0x0000000000000000000000000000000000000000`). Hal itu akan menghapus kode akun Anda dan menjadikannya akun biasa lagi.

1. **Gunakan opsi di dompet Anda.** Beberapa dompet menyebutnya "hapus pendelegasian", "cabut", atau "beralih ke akun standar". Jika dompet Anda tidak menawarkannya, tanyakan kepada penyedia dompet Anda. Hanya hapus pendelegasian dari dalam dompet Anda: situs web yang menawarkan untuk melakukannya dengan meminta tanda tangan adalah penipuan.
2. **Jangan mengisi ulang akun yang disusupi untuk membayar biaya.** Kontrak delegasi berbahaya berjalan setiap kali akun Anda menerima ETH, sehingga dapat ditulis untuk mengambil ETH tersebut secara langsung. Jika akun tidak memiliki ETH untuk biaya dan Anda tidak dapat menambahkannya dengan aman, anggap saja akun tersebut hilang dan lanjutkan ke Langkah 4.
3. **Konfirmasikan bahwa itu berhasil.** Cari alamat Anda lagi. Alamat yang didelegasikan seharusnya sudah hilang.
4. **Ulangi di setiap jaringan yang terpengaruh.**

## Langkah 4: Ketika menghapusnya saja tidak cukup {#step-4-when-removing-it-isnt-enough}

Menghapus pendelegasian hanya memperbaiki pendelegasian tersebut. Pindahkan dana Anda ke **dompet baru dengan frasa pemulihan baru** jika:

- Anda tidak ingat pernah menandatangani apa pun yang akan menyiapkan pendelegasian ini,
- Anda mengetikkan frasa pemulihan atau kunci privat Anda ke situs web atau aplikasi mana pun,
- dana terus keluar dari akun Anda setelah pendelegasian hilang, atau
- Anda tidak dapat menghapus pendelegasian.

Kemudian periksa juga persetujuan token di akun lama Anda, menggunakan panduan kami tentang [cara mencabut akses kontrak pintar](/guides/how-to-revoke-token-access/).

## Cara menghindari hal ini di masa mendatang {#how-to-avoid-this}

- **Jangan pernah menandatangani pendelegasian yang diminta oleh situs web.** Gunakan fitur akun pintar milik dompet Anda sendiri sebagai gantinya.
- **Baca setiap permintaan tanda tangan.** Jika dompet Anda menampilkan kontrak yang tidak Anda kenali, atau mengatakan bahwa Anda sedang mengubah kode akun Anda, berhentilah.
- **Gunakan dompet perangkat keras untuk aset dalam jumlah besar.** [Panduan dompet perangkat keras](/roadmap/pectra/7702/#hardware-wallet-guidelines) ethereum.org menyatakan bahwa dompet perangkat keras tidak boleh mengekspos pendelegasian sewenang-wenang dan harus menggunakan daftar kontrak delegator tepercaya.

<br />

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
<div>Ingin mempelajari lebih lanjut?</div>
<ButtonLink href="/guides/">
Lihat panduan kami yang lain
</ButtonLink>
</AlertContent>
</Alert>

## Pertanyaan yang sering diajukan {#frequently-asked-questions}

### Apakah menghapus pendelegasian memerlukan biaya? {#does-removing-a-delegation-cost-money}

Ya, biaya jaringan yang kecil, seperti transaksi lainnya. Siapa pun yang mengirimkan transaksi tersebut yang membayarnya.

### Apakah menghapus pendelegasian akan memengaruhi token atau NFT saya? {#will-removing-a-delegation-affect-my-assets}

Tidak. Aset Anda tetap berada di akun Anda. Anda hanya kehilangan fitur yang disediakan oleh kontrak yang didelegasikan.

### Saya telah menghapus pendelegasian. Apakah saya masih perlu mencabut persetujuan token? {#do-i-still-need-to-revoke-approvals}

Mungkin saja. Pendelegasian dan persetujuan token adalah dua hal yang berbeda, jadi periksa keduanya.

### Dapatkah seseorang mendelegasikan akun saya tanpa tanda tangan saya? {#can-someone-delegate-without-my-signature}

Tidak. Setiap pendelegasian harus ditandatangani dengan kunci privat akun Anda. Jika Anda menemukan pendelegasian yang tidak Anda harapkan, entah Anda menandatangani sesuatu tanpa menyadari apa itu, atau kunci Anda telah terekspos.

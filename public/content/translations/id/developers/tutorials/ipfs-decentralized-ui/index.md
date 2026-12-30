---
title: IPFS untuk antarmuka pengguna terdesentralisasi
description: Tutorial ini mengajarkan pembaca cara menggunakan IPFS untuk menyimpan antarmuka pengguna untuk sebuah aplikasi terdesentralisasi (dapp). Meskipun data dan logika bisnis aplikasi terdesentralisasi, tanpa antarmuka pengguna yang tahan sensor, pengguna mungkin tetap akan kehilangan akses ke aplikasi tersebut.
author: Ori Pomerantz
tags:
  - ipfs
  - dapp
  - frontend
skill: beginner
breadcrumb: IPFS untuk UI dapp
lang: id
published: 2024-06-29
---

Anda telah menulis dapp baru yang luar biasa. Anda bahkan telah menulis [antarmuka pengguna](/developers/tutorials/creating-a-wagmi-ui-for-your-contract/) untuknya. Namun sekarang Anda khawatir seseorang akan mencoba menyensornya dengan mematikan antarmuka pengguna Anda, yang hanya berupa satu server di cloud. Dalam tutorial ini, Anda akan mempelajari cara menghindari sensor dengan menempatkan antarmuka pengguna Anda di **[interplanetary file system (IPFS)](https://docs.ipfs.tech/)** sehingga siapa pun yang tertarik akan dapat menyematkannya di server untuk akses di masa mendatang.

Anda dapat menggunakan layanan hosting pihak ketiga untuk melakukan semua pekerjaan tersebut. Tutorial ini ditujukan bagi orang-orang yang ingin melakukan cukup banyak hal untuk memahami apa yang mereka lakukan meskipun itu membutuhkan lebih banyak pekerjaan.

## Memulai secara lokal {#getting-started-locally}

Ada beberapa [penyedia IPFS pihak ketiga](https://docs.ipfs.tech/how-to/work-with-pinning-services/#use-a-third-party-pinning-service), tetapi sebaiknya mulai dengan menjalankan IPFS secara lokal untuk pengujian.

1. Instal [antarmuka pengguna IPFS](https://docs.ipfs.tech/install/ipfs-desktop/#install-instructions).

2. Buat direktori dengan situs web Anda. Jika Anda menggunakan [Vite](https://vite.dev/), bangun situs dengan jalur aset relatif. Gateway menyajikan situs Anda di bawah `/ipfs/<CID>/`, sehingga jalur absolut bawaan (`/assets/...`) tidak akan dimuat. Jalankan perintah ini di proyek Vite Anda:

   ```sh
   pnpm vite build --base=./
   ```

   Outputnya ada di direktori `dist`. Sebagai alternatif, atur `base: './'` di `vite.config.ts`.

3. Di IPFS Desktop, klik **Import > Folder** dan pilih direktori yang Anda buat pada langkah sebelumnya.

4. Pilih folder yang baru saja Anda unggah dan klik **Rename**. Berikan nama yang lebih bermakna.

5. Pilih lagi dan klik **Share link**. Salin URL ke papan klip. Tautannya akan mirip dengan `https://ipfs.io/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Gateway publik seperti `ipfs.io` dibatasi kecepatannya dan mungkin memblokir beberapa konten, jadi gunakan gateway lokal Anda untuk pengujian.

6. Klik **Status**. Perluas tab **Advanced** untuk melihat alamat gateway. Misalnya, pada sistem saya alamatnya adalah `http://127.0.0.1:8080`.

7. Gabungkan jalur dari langkah tautan dengan alamat gateway untuk menemukan alamat Anda. Misalnya, untuk contoh di atas, URL-nya adalah `http://127.0.0.1:8080/ipfs/QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`. Buka URL tersebut di peramban untuk melihat situs Anda.

## Mengunggah {#uploading}

Jadi sekarang Anda dapat menggunakan IPFS untuk menyajikan file secara lokal, yang mana tidak terlalu menarik. Langkah selanjutnya adalah membuatnya tersedia untuk dunia saat Anda sedang luring.

Ada sejumlah [layanan penyematan](https://docs.ipfs.tech/concepts/persistence/#pinning-services) yang terkenal. Pilih salah satunya. Layanan mana pun yang Anda gunakan, Anda perlu membuat akun dan memberikannya **pengidentifikasi konten (CID)** di IPFS desktop Anda.

Secara pribadi, saya merasa [4EVERLAND](https://docs.4everland.org/storage/4ever-pin/guides) paling mudah digunakan. Berikut adalah petunjuk untuk menggunakannya:

1. Telusuri ke [dasbor](https://dashboard.4everland.org/overview) dan masuk dengan dompet Anda.

2. Di bilah sisi kiri, klik **Storage > 4EVER Pin**.

3. Klik **Upload > Selected CID**. Beri nama konten Anda dan berikan CID dari IPFS desktop. CID dapat berupa CID versi 0, yang dimulai dengan `Qm` (misalnya, `QmaCuQ7yN6iyBjLmLGe8YiFuCwnePoKfVu6ue8vLBsLJQJ`), atau [CID versi 1](https://docs.ipfs.tech/concepts/content-addressing/#version-1-v1), yang biasanya dimulai dengan `bafy` (misalnya, `bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im`).

4. Status awalnya adalah **Queued**. Muat ulang hingga berubah menjadi **Pinned**.

5. Klik CID Anda untuk mendapatkan tautan. Anda dapat melihat aplikasi saya [di sini](https://bafybeifqka2odrne5b6l5guthqvbxu4pujko2i6rx2zslvr3qxs6u5o7im.ipfs.dweb.link/).

6. Akun gratis memiliki penyimpanan dan durasi penyematan yang terbatas. Periksa [harga 4EVERLAND](https://docs.4everland.org/get-started/billing-and-pricing) untuk ketentuan saat ini.

## Menggunakan dari IPFS {#using-from-ipfs}

Pada titik ini Anda memiliki tautan ke gateway terpusat yang menyajikan konten IPFS Anda. Singkatnya, antarmuka pengguna Anda mungkin sedikit lebih aman tetapi masih belum tahan sensor. Untuk ketahanan sensor yang sesungguhnya, pengguna perlu menggunakan IPFS [langsung dari peramban](https://docs.ipfs.tech/install/ipfs-companion/#prerequisites).

Setelah Anda menginstalnya (dan IPFS desktop berfungsi), Anda dapat membuka `/ipfs/<CID>` di gateway mana pun (misalnya, `http://127.0.0.1:8080/ipfs/<CID>`) dan Anda akan mendapatkan konten tersebut, disajikan dengan cara yang terdesentralisasi.

## Kekurangan {#drawbacks}

Anda tidak dapat menghapus file IPFS dengan andal, jadi selama Anda memodifikasi antarmuka pengguna Anda, mungkin yang terbaik adalah membiarkannya terpusat, atau menggunakan [interplanetary name system (IPNS)](https://docs.ipfs.tech/concepts/ipns/#mutability-in-ipfs), sebuah sistem yang menyediakan mutabilitas di atas IPFS. Tentu saja, apa pun yang dapat diubah dapat disensor, dalam kasus IPNS dengan menekan orang yang memiliki kunci privat yang sesuai dengannya.

Selain itu, beberapa paket memiliki masalah dengan IPFS, jadi jika situs web Anda sangat rumit, itu mungkin bukan solusi yang baik. Dan tentu saja, apa pun yang bergantung pada integrasi server tidak dapat didesentralisasi hanya dengan menempatkan sisi klien di IPFS.

## Keterlihatan melalui ENS {#discoverability}

Anda dapat mengatur [hash konten](https://docs.ens.domains/ensip/7) dari nama ENS (seperti vitalik.eth) ke CID IPFS Anda. Pengguna kemudian dapat menjangkau situs Anda melalui gateway yang mendukung ENS seperti [eth.limo](https://eth.limo/) (misalnya, `https://vitalik.eth.limo`), atau langsung di peramban yang menyelesaikan nama ENS. Ingatlah bahwa memperbarui hash konten adalah transaksi onchain, jadi setiap versi baru dari antarmuka pengguna Anda memerlukannya.

## Kesimpulan {#conclusion}

Sama seperti Ethereum yang memungkinkan Anda mendesentralisasi aspek basis data dan logika bisnis dari aplikasi terdesentralisasi (dapp) Anda, IPFS memungkinkan Anda mendesentralisasi antarmuka pengguna. Hal ini memungkinkan Anda menutup satu lagi vektor serangan terhadap dapp Anda.

[Lihat di sini untuk karya saya yang lain](https://cryptodocguy.pro/).

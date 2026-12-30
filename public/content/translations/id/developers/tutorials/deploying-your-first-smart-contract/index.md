---
title: Menyebarkan kontrak pintar pertama Anda
description: Pengantar untuk menyebarkan kontrak pintar pertama Anda di rantai blok Ethereum yang disimulasikan di Remix
author: "jdourlens"
tags: ["kontrak pintar", "Remix", "Solidity", "menyebarkan"]
skill: beginner
breadcrumb: Menyebarkan kontrak pertama
lang: id
published: 2020-04-03
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

Saya rasa Anda sama antusiasnya dengan kami untuk [menyebarkan](/developers/docs/smart-contracts/deploying/) dan berinteraksi dengan [kontrak pintar](/developers/docs/smart-contracts/) pertama Anda di rantai blok Ethereum.

Jangan khawatir, karena ini adalah kontrak pintar pertama kita, kita akan menyebarkannya di rantai blok yang disimulasikan yang berjalan di dalam peramban Anda, sehingga tidak ada biaya apa pun bagi Anda untuk menyebarkan dan bermain sebanyak yang Anda inginkan dengannya. Ini bukanlah [jaringan](/developers/docs/networks/) yang sebenarnya: tidak ada yang Anda lakukan di sana yang dibagikan dengan orang lain.

## Menulis kontrak kita {#writing-our-contract}

Langkah pertama adalah [mengunjungi Remix](https://remix.ethereum.org/) dan membuat berkas baru. Di bagian kiri atas antarmuka Remix, tambahkan berkas baru dan masukkan nama berkas yang Anda inginkan.

![Menambahkan berkas baru di antarmuka Remix](./remix.png)

Di berkas baru tersebut, kita akan menempelkan kode berikut.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {

    // Variabel publik bertipe unsigned int untuk menyimpan jumlah hitungan
    uint256 public count = 0;

    // Fungsi yang menaikkan penghitung kita
    function increment() public {
        count += 1;
    }

    // Getter yang tidak diperlukan untuk mendapatkan nilai hitungan
    function getCount() public view returns (uint256) {
        return count;
    }

}
```

Jika Anda terbiasa dengan pemrograman, Anda dapat dengan mudah menebak apa yang dilakukan program ini. Berikut adalah penjelasan baris demi baris:

- Baris 4: Kita mendefinisikan sebuah kontrak dengan nama `Counter`.
- Baris 7: Kontrak kita menyimpan satu bilangan bulat tak bertanda (unsigned integer) bernama `count` yang dimulai dari 0.
- Baris 10: Fungsi pertama akan memodifikasi state dari kontrak dan `increment()` variabel `count` kita.
- Baris 15: Fungsi kedua hanyalah sebuah getter untuk dapat membaca nilai dari variabel `count` di luar kontrak pintar. Perhatikan bahwa, karena kita mendefinisikan variabel `count` kita sebagai publik, ini tidak diperlukan tetapi ditampilkan sebagai contoh.

Inilah semua untuk kontrak pintar sederhana pertama kita. Seperti yang mungkin Anda ketahui, ini terlihat seperti sebuah kelas dari bahasa OOP (Pemrograman Berorientasi Objek) seperti Java atau C++. Sekarang saatnya untuk bermain dengan kontrak kita.

## Menyebarkan kontrak kita {#deploying-our-contract}

Karena kita telah menulis kontrak pintar pertama kita, kita sekarang akan menyebarkannya ke rantai blok untuk dapat bermain dengannya.

[Menyebarkan kontrak pintar di rantai blok](/developers/docs/smart-contracts/deploying/) sebenarnya hanyalah mengirimkan sebuah transaksi yang berisi kode dari kontrak pintar yang telah dikompilasi tanpa menentukan penerima apa pun.

Pertama-tama kita akan [mengkompilasi kontrak](/developers/docs/smart-contracts/compiling/) dengan mengeklik ikon kompilasi di sisi kiri:

![Ikon kompilasi di bilah alat Remix](./remix-compile-button.png)

Kemudian klik tombol kompilasi:

![Tombol kompilasi di kompiler Solidity Remix](./remix-compile.png)

Anda dapat memilih opsi "Auto compile" sehingga kontrak akan selalu dikompilasi saat Anda menyimpan konten di editor teks.

Kemudian navigasikan ke layar "deploy and run transactions":

![Ikon penyebaran di bilah alat Remix](./remix-deploy.png)

Setelah Anda berada di layar "deploy and run transactions", periksa kembali apakah nama kontrak Anda muncul dan klik Deploy. Seperti yang dapat Anda lihat di bagian atas panel, lingkungan saat ini adalah "Remix VM" (diikuti oleh nama peningkatan jaringan, misalnya "Remix VM (Fusaka)"). Itu berarti kita akan menyebarkan dan berinteraksi dengan kontrak pintar kita di rantai blok yang disimulasikan di peramban Anda, untuk dapat menguji lebih cepat dan tanpa biaya apa pun. Untuk menyebarkan ke jaringan nyata, seperti testnet, Anda akan memilih lingkungan yang berbeda, misalnya dompet peramban.

![Tombol penyebaran di kompiler Solidity Remix](./remix-deploy-button.png)

Setelah Anda mengeklik tombol "Deploy", Anda akan melihat kontrak Anda muncul di bagian bawah. Klik panah di sebelah kiri untuk memperluasnya sehingga kita akan melihat konten kontrak kita. Ini adalah variabel `count` kita, fungsi `increment()` kita, dan getter `getCount()`.

Jika Anda mengeklik tombol `count` atau `getCount`, itu sebenarnya akan mengambil konten dari variabel `count` kontrak dan menampilkannya. Karena kita belum memanggil fungsi `increment`, itu akan menampilkan 0.

![Tombol fungsi di kompiler Solidity Remix](./remix-function-button.png)

Sekarang mari kita panggil fungsi `increment` dengan mengeklik tombolnya. Anda akan melihat Log dari transaksi yang dibuat muncul di bagian bawah jendela. Anda akan melihat bahwa Log berbeda saat Anda menekan tombol untuk mengambil data alih-alih tombol `increment`. Itu karena membaca data di rantai blok tidak memerlukan transaksi (penulisan) atau biaya apa pun. Karena hanya memodifikasi state dari rantai blok yang memerlukan pembuatan transaksi:

![Log transaksi](./transaction-log.png)

Setelah menekan tombol increment yang akan menghasilkan transaksi untuk memanggil fungsi `increment()` kita, jika kita mengeklik kembali tombol count atau getCount, kita akan membaca state yang baru diperbarui dari kontrak pintar kita dengan variabel count menjadi lebih besar dari 0.

![State kontrak pintar yang baru diperbarui](./updated-state.png)

Di tutorial berikutnya, kita akan membahas [cara Anda dapat menambahkan kejadian ke kontrak pintar Anda](/developers/tutorials/logging-events-smart-contracts/). Mencatat kejadian ke dalam Log adalah cara yang mudah untuk men-debug kontrak pintar Anda dan memahami apa yang terjadi saat memanggil sebuah fungsi.

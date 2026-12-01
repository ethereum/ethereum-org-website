---
title: Cara mengimplementasikan pasar ERC-721
description: Cara menjual barang yang ditokenisasi di papan iklan baris terdesentralisasi
author: "Alberto Cuesta Cañada"
tags: ["kontrak pintar", "erc-721", "Solidity", "token"]
skill: intermediate
breadcrumb: Pasar ERC-721
lang: id
published: 2020-03-19
source: Hackernoon
sourceUrl: https://hackernoon.com/how-to-implement-an-erc721-market-1e1a32j9
---

Dalam artikel ini, saya akan menunjukkan kepada Anda cara memprogram Craigslist untuk rantai blok Ethereum.

Sebelum Gumtree, Ebay, dan Craigslist, papan iklan baris sebagian besar terbuat dari gabus atau kertas. Ada papan iklan baris di koridor sekolah, surat kabar, lampu jalan, dan etalase toko.

Semua itu berubah dengan adanya internet. Jumlah orang yang dapat melihat papan iklan baris tertentu berlipat ganda hingga beberapa kali lipat. Dengan demikian, pasar yang mereka wakili menjadi jauh lebih efisien dan berskala global. Ebay adalah bisnis besar yang menelusuri asal-usulnya dari papan iklan baris fisik ini.

Dengan rantai blok, pasar-pasar ini akan berubah sekali lagi, izinkan saya menunjukkan caranya.

## Monetisasi {#monetization}

Model bisnis dari papan iklan baris rantai blok publik harus berbeda dari Ebay dan kawan-kawan.

Pertama, ada [sudut pandang desentralisasi](/developers/docs/web2-vs-web3/). Platform yang ada saat ini perlu memelihara server mereka sendiri. Sebuah platform terdesentralisasi dipelihara oleh para penggunanya, sehingga biaya untuk menjalankan platform inti turun menjadi nol bagi pemilik platform.

Kemudian ada *front-end*, situs web atau antarmuka yang memberikan akses ke platform. Di sini ada banyak pilihan. Pemilik platform dapat membatasi akses dan memaksa semua orang untuk menggunakan antarmuka mereka, dengan mengenakan biaya. Pemilik platform juga dapat memutuskan untuk membuka akses (Kekuatan untuk Rakyat!) dan membiarkan siapa saja membangun antarmuka ke platform tersebut. Atau pemilik dapat memutuskan pendekatan apa pun di antara kedua ekstrem tersebut.

_Pemimpin bisnis dengan visi yang lebih luas dari saya akan tahu cara memonetisasi ini. Yang saya lihat hanyalah bahwa ini berbeda dari status quo dan mungkin menguntungkan._

Selanjutnya, ada sudut pandang otomatisasi dan pembayaran. Beberapa hal dapat [ditokenisasi dengan sangat efektif](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s) dan diperdagangkan di papan iklan baris. Aset yang ditokenisasi mudah ditransfer dalam sebuah rantai blok. Metode pembayaran yang sangat kompleks dapat dengan mudah diimplementasikan dalam sebuah rantai blok.

Saya hanya mencium peluang bisnis di sini. Papan iklan baris tanpa server untuk dijalankan (setiap pengguna membayar gas untuk transaksi mereka sendiri) dapat dengan mudah diimplementasikan, dengan jalur pembayaran kompleks yang disertakan dalam setiap transaksi. Saya yakin seseorang akan menemukan ide tentang untuk apa ini digunakan.

Saya hanya senang membangunnya. Mari kita lihat kodenya.

## Implementasi {#implementation}

Kode asli untuk papan iklan baris ini berada di repositori [HQ20/contracts](https://github.com/HQ20/contracts/tree/master/contracts/classifieds). Repositori tersebut tidak lagi dipelihara: repositori itu menargetkan Solidity 0.6 dan tidak dapat dikompilasi dengan OpenZeppelin Contracts saat ini. Gunakan cuplikan dalam tutorial ini sebagai referensi. Cuplikan tersebut telah diperbarui untuk Solidity 0.8 dan [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/5.x/) v5, dan jika disatukan akan membentuk kontrak yang lengkap. Perlu disadari bahwa kode tersebut belum diaudit dan Anda perlu melakukan uji tuntas sendiri sebelum memasukkan uang ke dalamnya.

Kontrak dimulai dengan impornya, sebuah kejadian untuk mencatat Log perubahan status perdagangan, dan referensi ke dua token yang bekerja dengannya. Struct, pemetaan (mapping), konstruktor, dan fungsi-fungsi di sisa tutorial ini semuanya masuk ke dalam badan kontrak.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {IERC721} from "@openzeppelin/contracts/token/ERC721/IERC721.sol";

contract Classifieds {
  using SafeERC20 for IERC20;

  event TradeStatusChange(uint256 ad, bytes32 status);

  IERC20 currencyToken;
  IERC721 itemToken;
  uint256 tradeCounter;

  // Kode dari sisa tutorial ini diletakkan di sini
}
```

Dasar-dasar dari papan ini tidaklah rumit. Semua iklan di papan hanya akan berupa struct dengan beberapa bidang:

```solidity
struct Trade {
  address poster;
  uint256 item;
  uint256 price;
  bytes32 status; // Terbuka, Dieksekusi, Dibatalkan
}
```

Jadi ada seseorang yang memasang iklan. Sebuah barang untuk dijual. Harga untuk barang tersebut. Status perdagangan yang bisa berupa terbuka (open), dieksekusi (executed), atau dibatalkan (cancelled).

Semua perdagangan ini akan disimpan dalam sebuah pemetaan. Karena segala sesuatu di Solidity tampaknya berupa pemetaan. Juga karena ini praktis.

```solidity
mapping(uint256 => Trade) public trades;
```

Menggunakan pemetaan hanya berarti bahwa kita harus membuat id untuk setiap iklan sebelum memasangnya, dan kita perlu mengetahui id dari sebuah iklan sebelum kita dapat mengoperasikannya. Ada banyak cara untuk menangani hal ini baik di dalam kontrak pintar maupun di *front-end*. Silakan bertanya jika Anda membutuhkan beberapa petunjuk.

Selanjutnya muncul pertanyaan tentang apa barang-barang yang kita tangani ini, dan apa mata uang yang digunakan untuk membayar transaksi tersebut.

Untuk barang-barang tersebut, kita hanya akan meminta agar mereka mengimplementasikan antarmuka [ERC-721](https://docs.openzeppelin.com/contracts/5.x/api/token/erc721), yang sebenarnya hanyalah sebuah cara untuk merepresentasikan barang-barang dunia nyata dalam sebuah rantai blok, meskipun ini [berfungsi paling baik dengan aset digital](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s). Kita akan menentukan kontrak ERC-721 kita sendiri di dalam konstruktor, yang berarti bahwa aset apa pun di papan iklan baris kita harus sudah ditokenisasi sebelumnya.

Untuk pembayaran, kita akan melakukan hal yang serupa. Sebagian besar proyek rantai blok mendefinisikan mata uang kripto [ERC-20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20) mereka sendiri. Beberapa yang lain lebih suka menggunakan yang umum seperti DAI. Di papan iklan baris ini, Anda hanya perlu memutuskan pada saat konstruksi apa mata uang Anda nantinya. Mudah.

Tidak setiap token ERC-20 dikembalikan (revert) ketika transfer gagal. Beberapa malah mengembalikan `false`, dan kontrak yang mengabaikan nilai kembalian tersebut dapat menyerahkan barang tanpa dibayar. Itulah sebabnya kontrak ini menggunakan pembungkus [`SafeERC20`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) dari OpenZeppelin, yang akan dikembalikan (revert) pada setiap transfer yang gagal.

```solidity
constructor (
  address _currencyTokenAddress, address _itemTokenAddress
) {
  currencyToken = IERC20(_currencyTokenAddress);
  itemToken = IERC721(_itemTokenAddress);
  tradeCounter = 0;
}
```

Kita hampir sampai. Kita sudah memiliki iklan, barang untuk diperdagangkan, dan mata uang untuk pembayaran. Membuat iklan berarti menempatkan barang di eskro (escrow) untuk menunjukkan bahwa Anda memilikinya dan bahwa Anda belum memasangnya dua kali, mungkin di papan yang berbeda.

Kode di bawah ini melakukan hal tersebut. Menempatkan barang di eskro, membuat iklan, melakukan beberapa pembersihan (housekeeping). Agar transfer ke eskro berhasil, penjual harus terlebih dahulu mengizinkan kontrak `Classifieds` untuk memindahkan barang, dengan memanggil `approve(classifiedsAddress, itemId)` (atau `setApprovalForAll`) pada kontrak ERC-721.

```solidity
function openTrade(uint256 _item, uint256 _price)
  public
{
  itemToken.transferFrom(msg.sender, address(this), _item);
  trades[tradeCounter] = Trade({
    poster: msg.sender,
    item: _item,
    price: _price,
    status: "Open"
  });
  tradeCounter += 1;
  emit TradeStatusChange(tradeCounter - 1, "Open");
}
```

Menerima perdagangan berarti memilih sebuah iklan (perdagangan), membayar harganya, menerima barangnya. Kode di bawah ini mengambil sebuah perdagangan. Memeriksa ketersediaannya. Memperbarui iklan. Membayar barang. Mengambil barang. Iklan ditandai sebagai telah dieksekusi sebelum token apa pun berpindah, sehingga token yang memanggil kembali ke dalam kontrak tidak dapat mengeksekusi perdagangan yang sama dua kali. Sebelum memanggil `executeTrade`, pembeli harus melakukan `approve` pada kontrak `Classifieds` untuk membelanjakan setidaknya `price` dari token mata uang.

```solidity
function executeTrade(uint256 _trade)
  public
{
  Trade memory trade = trades[_trade];
  require(trade.status == "Open", "Trade is not Open.");
  trades[_trade].status = "Executed";
  currencyToken.safeTransferFrom(msg.sender, trade.poster, trade.price);
  itemToken.transferFrom(address(this), msg.sender, trade.item);
  emit TradeStatusChange(_trade, "Executed");
}
```

Terakhir, kita memiliki opsi bagi penjual untuk mundur dari perdagangan sebelum pembeli menerimanya. Dalam beberapa model, iklan justru akan tayang selama jangka waktu tertentu sebelum kedaluwarsa. Pilihan Anda, tergantung pada desain pasar Anda.

Kodenya sangat mirip dengan yang digunakan untuk mengeksekusi perdagangan, hanya saja tidak ada mata uang yang berpindah tangan dan barang kembali ke pemasang iklan.

```solidity
function cancelTrade(uint256 _trade)
  public
{
  Trade memory trade = trades[_trade];
  require(
    msg.sender == trade.poster,
    "Trade can be cancelled only by poster."
  );
  require(trade.status == "Open", "Trade is not Open.");
  trades[_trade].status = "Cancelled";
  itemToken.transferFrom(address(this), trade.poster, trade.item);
  emit TradeStatusChange(_trade, "Cancelled");
}
```

Itu saja. Anda berhasil mencapai akhir implementasi. Cukup mengejutkan betapa ringkasnya beberapa konsep bisnis ketika diekspresikan dalam kode, dan ini adalah salah satu kasus tersebut. Jika disatukan, cuplikan-cuplikan di atas adalah kontrak yang lengkap.

## Kesimpulan {#conclusion}

Papan iklan baris adalah konfigurasi pasar umum yang berskala masif dengan adanya internet, menjadi model bisnis yang sangat populer dengan beberapa pemenang monopolistik.

Papan iklan baris juga kebetulan merupakan alat yang mudah direplikasi dalam lingkungan rantai blok, dengan fitur-fitur yang sangat spesifik yang akan memungkinkan adanya tantangan terhadap raksasa yang sudah ada.

Dalam artikel ini, saya mencoba menjembatani realitas bisnis dari bisnis papan iklan baris dengan implementasi teknologinya. Pengetahuan ini seharusnya membantu Anda untuk menciptakan visi dan peta jalan untuk implementasi jika Anda memiliki keterampilan yang tepat.

Seperti biasa, jika Anda ingin membangun sesuatu yang menyenangkan dan membutuhkan saran, silakan [hubungi saya](https://github.com/alcueca)! Saya selalu senang membantu.

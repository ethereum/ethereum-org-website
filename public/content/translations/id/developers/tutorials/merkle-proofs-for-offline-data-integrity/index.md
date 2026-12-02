---
title: Bukti Merkle untuk integritas data offline
description: Memastikan integritas data onchain untuk data yang sebagian besar disimpan secara offchain
author: Ori Pomerantz
tags: ["penyimpanan"]
skill: advanced
breadcrumb: Bukti Merkle
lang: id
published: 2021-12-30
---

## Pengantar {#introduction}

Idealnya kita ingin menyimpan semuanya di penyimpanan Ethereum, yang disimpan di ribuan komputer dan memiliki ketersediaan yang sangat tinggi (data tidak dapat disensor) dan integritas (data tidak dapat dimodifikasi dengan cara yang tidak sah), tetapi menyimpan kata 32-byte biasanya membutuhkan biaya 20.000 gas. Dengan lebih dari 600 gas per byte, ini terlalu mahal untuk banyak penggunaan.

Untuk menyelesaikan masalah ini, ekosistem Ethereum mengembangkan [banyak cara alternatif untuk menyimpan data secara terdesentralisasi](/developers/docs/storage/). Biasanya cara-cara ini melibatkan pertukaran antara ketersediaan dan harga. Namun, integritas biasanya terjamin.

Dalam artikel ini Anda akan mempelajari **cara** memastikan integritas data tanpa menyimpan data di rantai blok, menggunakan [bukti Merkle](https://en.wikipedia.org/wiki/Merkle_tree).

## Bagaimana cara kerjanya? {#how-does-it-work}

Secara teori kita bisa saja menyimpan hash dari data secara onchain, dan mengirimkan semua data dalam transaksi yang mewajibkannya. Namun, ini masih terlalu mahal. Satu byte data ke sebuah transaksi membutuhkan biaya sekitar 16 gas, atau sekitar 16.000 gas per kilobyte. Pada sekitar 16 juta gas per megabyte, ini masih terlalu mahal untuk banyak penggunaan, bahkan tanpa biaya tambahan dari proses hash data.

Solusinya adalah melakukan proses hash berulang kali pada subset data yang berbeda, sehingga untuk data yang tidak perlu Anda kirim, Anda cukup mengirimkan sebuah hash. Anda melakukan ini menggunakan pohon Merkle, sebuah struktur data pohon di mana setiap node adalah hash dari node-node di bawahnya:

<MerkleProofDiagram />

Hash akar adalah satu-satunya bagian yang perlu disimpan secara onchain. Untuk membuktikan nilai tertentu, Anda menyediakan semua hash yang perlu digabungkan dengannya untuk mendapatkan akar. Sebagai contoh, untuk membuktikan `C` Anda menyediakan `D`, `H(A-B)`, dan `H(E-H)`.

## Implementasi {#implementation}

[Kode sampel disediakan di sini](https://github.com/qbzzt/merkle-proofs-for-offline-data-integrity). Perhatikan bahwa repositori sampel menggunakan toolchain yang lebih lama (Hardhat 2, Waffle, dan ethers v5). Kode dalam artikel ini telah diperbarui untuk [ethers v6](https://docs.ethers.org/v6/getting-started/), yang merupakan apa yang diinstal oleh `npm install ethers` saat ini.

### Kode offchain {#offchain-code}

Dalam artikel ini kita menggunakan JavaScript untuk komputasi offchain. Sebagian besar aplikasi terdesentralisasi (dapp) memiliki komponen offchain mereka dalam JavaScript.

#### Membuat akar Merkle {#creating-the-merkle-root}

Pertama kita perlu menyediakan akar Merkle ke rantai.

```javascript
const ethers = require("ethers")
```

[Kita menggunakan fungsi hash dari paket ethers](https://docs.ethers.org/v6/api/crypto/#keccak256).

```javascript
// Data mentah yang integritasnya harus kita verifikasi. Dua byte pertama a
// adalah pengidentifikasi pengguna, dan dua byte terakhir adalah jumlah token yang
// dimiliki pengguna saat ini.
const dataArray = [
  0x0bad0010, 0x60a70020, 0xbeef0030, 0xdead0040, 0xca110050, 0x0e660060,
  0xface0070, 0xbad00080, 0x060d0091,
]
```

Mengodekan setiap entri menjadi bilangan bulat 256-bit tunggal menghasilkan kode yang kurang dapat dibaca dibandingkan menggunakan JSON, misalnya. Namun, ini berarti pemrosesan yang jauh lebih sedikit untuk mengambil data dalam kontrak, sehingga biaya gas jauh lebih rendah. [Anda dapat membaca JSON secara onchain](https://github.com/chrisdotn/jsmnSol), hanya saja itu adalah ide yang buruk jika bisa dihindari.

```javascript
// Array nilai hash, sebagai BigInts
const hashArray = dataArray
```

Dalam kasus ini, data kita pada awalnya adalah nilai 256-bit, jadi tidak diperlukan pemrosesan. Jika kita menggunakan struktur data yang lebih rumit, seperti string, kita perlu memastikan kita menge-hash data terlebih dahulu untuk mendapatkan array hash. Perhatikan bahwa ini juga karena kita tidak peduli jika pengguna mengetahui informasi pengguna lain. Jika tidak, kita harus menge-hash sehingga pengguna 1 tidak akan mengetahui nilai untuk pengguna 0, pengguna 2 tidak akan mengetahui nilai untuk pengguna 3, dll.

```javascript
// Konversi antara string yang diharapkan oleh fungsi hash dan
// BigInt yang kita gunakan di tempat lain.
const hash = (x) =>
  BigInt(ethers.keccak256("0x" + x.toString(16).padStart(64, 0)))
```

Fungsi hash ethers mengharapkan untuk mendapatkan string JavaScript dengan angka heksadesimal, seperti `0x60A7`, dan merespons dengan string lain dengan struktur yang sama. Namun, untuk sisa kode, lebih mudah menggunakan `BigInt`, jadi kita mengonversinya ke string heksadesimal dan kembali lagi.

```javascript
// Hash simetris dari sebuah pasangan sehingga kita tidak akan peduli jika urutannya dibalik.
const pairHash = (a, b) => hash(hash(a) ^ hash(b))
```

Fungsi ini simetris (hash dari a [xor](https://en.wikipedia.org/wiki/Exclusive_or) b). Ini berarti bahwa ketika kita memeriksa bukti Merkle, kita tidak perlu khawatir tentang apakah akan meletakkan nilai dari bukti sebelum atau sesudah nilai yang dihitung. Pemeriksaan bukti Merkle dilakukan secara onchain, jadi semakin sedikit yang perlu kita lakukan di sana, semakin baik.

Peringatan:
Kriptografi lebih sulit daripada kelihatannya.
Versi awal artikel ini memiliki fungsi hash `hash(a^b)`.
Itu adalah ide yang **buruk** karena itu berarti jika Anda mengetahui nilai yang sah dari `a` dan `b` Anda dapat menggunakan `b' = a^b^a'` untuk membuktikan nilai `a'` apa pun yang diinginkan.
Dengan fungsi ini Anda harus menghitung `b'` sedemikian rupa sehingga `hash(a') ^ hash(b')` sama dengan nilai yang diketahui (cabang berikutnya dalam perjalanan ke akar), yang mana jauh lebih sulit.

```javascript
// Nilai untuk menunjukkan bahwa cabang tertentu kosong, tidak
// memiliki nilai
const empty = 0n
```

Ketika jumlah nilai bukan pangkat bilangan bulat dari dua, kita perlu menangani cabang yang kosong. Cara program ini melakukannya adalah dengan meletakkan nol sebagai penampung.

![Pohon Merkle dengan cabang yang hilang](merkle-empty-hash.png)

```javascript
// Hitung satu tingkat ke atas pada pohon dari array hash dengan mengambil hash dari
// setiap pasangan secara berurutan
const oneLevelUp = (inputArray) => {
  var result = []
  var inp = [...inputArray] // Untuk menghindari menimpa input

  // Tambahkan nilai kosong jika perlu (kita membutuhkan semua daun untuk
  // dipasangkan)

  if (inp.length % 2 === 1) inp.push(empty)

  for (var i = 0; i < inp.length; i += 2)
    result.push(pairHash(inp[i], inp[i + 1]))

  return result
} // oneLevelUp
```

Fungsi ini "memanjat" satu tingkat di pohon Merkle dengan menge-hash pasangan nilai pada lapisan saat ini. Perhatikan bahwa ini bukan implementasi yang paling efisien, kita bisa saja menghindari menyalin input dan hanya menambahkan `empty` jika sesuai dalam loop, tetapi kode ini dioptimalkan untuk keterbacaan.

```javascript
const getMerkleRoot = (inputArray) => {
  var result

  result = [...inputArray]

  // Naik ke atas pohon sampai hanya ada satu nilai, yaitu
  // akar.
  //
  // Jika sebuah lapisan memiliki jumlah entri ganjil,
  // kode di oneLevelUp menambahkan nilai kosong, jadi jika kita memiliki, misalnya,
  // 10 daun kita akan memiliki 5 cabang di lapisan kedua, 3
  // cabang di ketiga, 2 di keempat dan akar adalah yang kelima

  while (result.length > 1) result = oneLevelUp(result)

  return result[0]
}
```

Untuk mendapatkan akar, panjat sampai hanya tersisa satu nilai.

#### Membuat bukti Merkle {#creating-a-merkle-proof}

Bukti Merkle adalah nilai-nilai yang akan di-hash bersama dengan nilai yang sedang dibuktikan untuk mendapatkan kembali akar Merkle. Nilai yang akan dibuktikan sering kali tersedia dari data lain, jadi saya lebih suka menyediakannya secara terpisah daripada sebagai bagian dari kode.

```javascript
// Sebuah bukti Merkle terdiri dari nilai daftar entri untuk
// di-hash. Karena kita menggunakan fungsi hash simetris, kita tidak
// membutuhkan lokasi item untuk memverifikasi bukti, hanya untuk membuatnya
const getMerkleProof = (inputArray, n) => {
    var result = [], currentLayer = [...inputArray], currentN = n

    // Sampai kita mencapai puncak
    while (currentLayer.length > 1) {
        // Tidak ada lapisan dengan panjang ganjil
        if (currentLayer.length % 2)
            currentLayer.push(empty)

        result.push(currentN % 2
               // Jika currentN ganjil, tambahkan dengan nilai sebelumnya ke bukti
            ? currentLayer[currentN-1]
               // Jika genap, tambahkan nilai setelahnya
            : currentLayer[currentN+1])

```

Kita menge-hash `(v[0],v[1])`, `(v[2],v[3])`, dll. Jadi untuk nilai genap kita membutuhkan nilai berikutnya, untuk nilai ganjil kita membutuhkan nilai sebelumnya.

```javascript
        // Pindah ke lapisan berikutnya di atas
        currentN = Math.floor(currentN/2)
        currentLayer = oneLevelUp(currentLayer)
    } // while currentLayer.length > 1

    return result
} // getMerkleProof
```

### Kode onchain {#onchain-code}

Terakhir kita memiliki kode yang memeriksa bukti. Kode onchain ditulis dalam [Solidity](https://docs.soliditylang.org/en/latest/). Pengoptimalan jauh lebih penting di sini karena gas relatif mahal.

```solidity
//SPDX-License-Identifier: Public Domain
pragma solidity ^0.8.0;
```

Saya menulis ini menggunakan [lingkungan pengembangan Hardhat](https://hardhat.org/), yang memungkinkan kita untuk memiliki [output konsol dari Solidity](https://hardhat.org/docs/cookbook/debug-logs) saat mengembangkan. Kontrak itu sendiri tidak bergantung pada Hardhat, jadi Anda dapat mengompilasinya dengan toolchain Solidity apa pun.

```solidity
contract MerkleProof {
    uint merkleRoot;

    function getRoot() public view returns (uint) {
      return merkleRoot;
    }

    // Sangat tidak aman, dalam kode produksi akses ke
    // fungsi ini HARUS sangat dibatasi, mungkin hanya untuk
    // pemilik
    function setRoot(uint _merkleRoot) external {
      merkleRoot = _merkleRoot;
    }   // setRoot
```

Fungsi set dan get untuk akar Merkle. Membiarkan semua orang memperbarui akar Merkle adalah _ide yang sangat buruk_ dalam sistem produksi. Saya melakukannya di sini demi kesederhanaan untuk kode sampel. **Jangan lakukan itu pada sistem di mana integritas data benar-benar penting**.

```solidity
    function hash(uint _a) internal pure returns(uint) {
      return uint(keccak256(abi.encode(_a)));
    }

    function pairHash(uint _a, uint _b) internal pure returns(uint) {
      return hash(hash(_a) ^ hash(_b));
    }
```

Fungsi ini menghasilkan hash pasangan. Ini hanyalah terjemahan Solidity dari kode JavaScript untuk `hash` dan `pairHash`.

**Catatan:** Ini adalah kasus lain dari pengoptimalan untuk keterbacaan. Berdasarkan [definisi fungsi](https://docs.soliditylang.org/en/latest/units-and-global-variables.html#mathematical-and-cryptographic-functions), mungkin saja untuk menyimpan data sebagai nilai [`bytes32`](https://docs.soliditylang.org/en/latest/types.html#fixed-size-byte-arrays) dan menghindari konversi.

```solidity
    // Verifikasi sebuah bukti Merkle
    function verifyProof(uint _value, uint[] calldata _proof)
        public view returns (bool) {
      uint temp = _value;
      uint i;

      for(i=0; i<_proof.length; i++) {
        temp = pairHash(temp, _proof[i]);
      }

      return temp == merkleRoot;
    }

}  // MarkleProof
```

Dalam notasi matematika, verifikasi bukti Merkle terlihat seperti ini: `H(proof_n, H(proof_n-1, H(proof_n-2, ... H(proof_1, H(proof_0, value))...)))`. Kode ini mengimplementasikannya.

## Bukti Merkle dan rollup tidak bisa dicampur {#merkle-proofs-and-rollups}

Bukti Merkle tidak bekerja dengan baik dengan [rollup](/developers/docs/scaling/#rollups). Alasannya adalah bahwa rollup menulis semua data transaksi di L1, tetapi memprosesnya di L2. Setiap lapisan dari bukti Merkle menambahkan hash 32-byte ke data transaksi. Jika kita memiliki 1024 kata data, bukti Merkle membutuhkan sepuluh lapisan, atau 320 byte. Hash terlihat acak, sehingga kompresi rollup hampir tidak menyusutkannya.

Sejak [EIP-4844](https://eips.ethereum.org/EIPS/eip-4844) ([Proto-Danksharding](/roadmap/danksharding/)) ditayangkan pada bulan Maret 2024, rollup memposting data transaksi mereka ke L1 dalam blob, yang memiliki pasar biaya mereka sendiri dan jauh lebih murah daripada data panggilan. Meskipun demikian, memposting data ke L1 biasanya merupakan bagian utama dari biaya transaksi rollup, sementara pemrosesan dan penyimpanan L2 murah. Ini berarti bahwa pada rollup sering kali lebih murah untuk hanya menulis data ke penyimpanan L2 (dengan asumsi data tersebut dapat dihitung secara onchain sejak awal, daripada disediakan dalam sebuah transaksi) daripada mengirimkan bukti Merkle dengan setiap transaksi yang menggunakannya. Pertukaran pastinya bergantung pada harga ruang blob dan gas L2 saat ini, yang dapat Anda bandingkan di situs-situs seperti [ETHBEAT](https://ethbeat.org/layer2s/costs).

## Kesimpulan {#conclusion}

Dalam kehidupan nyata Anda mungkin tidak akan pernah mengimplementasikan pohon Merkle sendiri. Ada Pustaka yang terkenal dan telah diaudit yang dapat Anda gunakan, seperti kontrak [`MerkleProof`](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography#MerkleProof) dari OpenZeppelin dan Pustaka JavaScript pendampingnya [`@openzeppelin/merkle-tree`](https://github.com/OpenZeppelin/merkle-tree), dan secara umum yang terbaik adalah tidak mengimplementasikan primitif kriptografi sendiri. Namun saya harap sekarang Anda lebih memahami bukti Merkle dan dapat memutuskan kapan mereka layak digunakan.

Perhatikan bahwa meskipun bukti Merkle menjaga _integritas_, mereka tidak menjaga _ketersediaan_. Mengetahui bahwa tidak ada orang lain yang dapat mengambil aset Anda adalah hiburan kecil jika penyimpanan data memutuskan untuk tidak mengizinkan akses dan Anda juga tidak dapat membangun pohon Merkle untuk mengaksesnya. Jadi pohon Merkle paling baik digunakan dengan semacam penyimpanan terdesentralisasi, seperti IPFS.

[Lihat di sini untuk lebih banyak karya saya](https://cryptodocguy.pro/).

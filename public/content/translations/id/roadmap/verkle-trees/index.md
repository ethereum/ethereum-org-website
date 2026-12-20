---
title: Pohon Verkle
description: Deskripsi tingkat tinggi tentang pohon Verkle dan mengapa rencana pohon state Ethereum beralih ke pohon biner
lang: id
template: roadmap
summaryPoints:
  - Temukan apa itu pohon Verkle
  - Baca mengapa pohon Verkle dikesampingkan demi pohon biner
---

Pohon Verkle (lakuran dari "komitmen Vektor" dan "Pohon Merkle") adalah struktur data yang dapat digunakan untuk meningkatkan node [Ethereum](/) sehingga mereka dapat berhenti menyimpan data state dalam jumlah besar tanpa kehilangan kemampuan untuk memvalidasi blok.

Pohon Verkle diusulkan sebagai pohon state Ethereum berikutnya dalam [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), tetapi proposal tersebut sekarang mandek dan telah dikesampingkan demi pohon biner. Proposal saat ini adalah pohon biner terpartisi ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), yang dibangun di atas draf pohon biner sebelumnya ([EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)). Pohon biner mengejar tujuan yang sama yaitu saksi yang kecil untuk klien tanpa state. Halaman ini menjelaskan cara kerja pohon Verkle dan mengapa penelitian beralih ke pohon biner.

## Ketiadaan state {#statelessness}

Pohon Verkle dirancang sebagai langkah di jalur menuju klien Ethereum tanpa state. Klien tanpa state adalah klien yang tidak perlu menyimpan seluruh basis data state untuk memvalidasi blok yang masuk. Alih-alih menggunakan salinan lokal state Ethereum mereka sendiri untuk memverifikasi blok, klien tanpa state menggunakan "saksi" untuk data state yang tiba bersama blok tersebut. Saksi adalah kumpulan potongan individu dari data state yang diperlukan untuk mengeksekusi serangkaian transaksi tertentu, dan bukti kriptografi bahwa saksi tersebut benar-benar bagian dari data lengkap. Saksi digunakan _sebagai pengganti_ basis data state. Agar ini berfungsi, saksi harus sangat kecil, sehingga dapat disiarkan dengan aman ke seluruh jaringan tepat waktu bagi validator untuk memprosesnya dalam slot 12 detik. Struktur data state saat ini tidak cocok karena saksi terlalu besar. Pohon Verkle dirancang untuk memecahkan masalah ini dengan memungkinkan saksi yang kecil, menghilangkan salah satu hambatan utama bagi klien tanpa state.

<ExpandableCard title="Mengapa kita menginginkan klien tanpa state?" eventCategory="/roadmap/verkle-trees" eventName="clicked why do we want stateless clients?">

Klien Ethereum saat ini menggunakan struktur data yang dikenal sebagai [Trie Merkle Patricia](/developers/docs/data-structures-and-encoding/patricia-merkle-trie/) untuk menyimpan data state-nya. Informasi tentang akun individu disimpan di daun pada trie, dan setiap node cabang, yang dapat memiliki hingga 16 anak, di-hash bersama dengan hash anak-anaknya, tingkat demi tingkat, hingga hanya tersisa satu hash. Hash akhir ini dikenal sebagai "akar" (root). Untuk memverifikasi blok, klien Ethereum mengeksekusi semua transaksi dalam sebuah blok dan memperbarui trie keadaan lokal mereka. Blok dianggap valid jika akar dari pohon lokal identik dengan yang disediakan oleh pengusul blok, karena setiap perbedaan dalam komputasi yang dilakukan oleh pengusul blok dan node yang memvalidasi akan menyebabkan hash akar menjadi sama sekali berbeda. Masalahnya adalah memverifikasi rantai blok mengharuskan setiap full node untuk memelihara seluruh state Ethereum, bersama dengan catatan perubahan terbaru sehingga dapat menangani reorganisasi rantai (reorg). Hal ini mengharuskan klien untuk memiliki akses ke ruang disk dalam jumlah besar, yang merupakan hambatan untuk menjalankan full node pada perangkat keras yang murah dan berdaya rendah. Solusi untuk ini adalah memperbarui trie keadaan ke struktur yang lebih efisien (seperti pohon Verkle atau pohon biner) yang dapat diringkas menggunakan "saksi" kecil untuk data yang dapat dibagikan sebagai pengganti data state lengkap. Memformat ulang data state ke dalam struktur pohon baru adalah batu loncatan untuk beralih ke klien tanpa state.

</ExpandableCard>

## Apa itu saksi dan mengapa kita membutuhkannya? {#what-is-a-witness}

Memverifikasi sebuah blok berarti mengeksekusi ulang transaksi yang terkandung dalam blok tersebut, menerapkan perubahan pada trie keadaan Ethereum, dan menghitung hash akar yang baru. Blok yang diverifikasi adalah blok yang hash akar state hasil komputasinya sama dengan yang disediakan bersama blok tersebut (karena ini berarti pengusul blok benar-benar melakukan komputasi yang mereka katakan telah mereka lakukan). Pada klien Ethereum saat ini, memperbarui state memerlukan akses ke seluruh trie keadaan, yang merupakan struktur data besar yang harus disimpan secara lokal. Sebuah saksi hanya berisi fragmen data state yang diperlukan untuk mengeksekusi transaksi di dalam blok. Seorang validator kemudian hanya dapat menggunakan fragmen tersebut untuk memverifikasi bahwa pengusul blok telah mengeksekusi transaksi blok dan memperbarui state dengan benar. Namun, ini berarti bahwa saksi perlu ditransfer antar peer di jaringan Ethereum dengan cukup cepat agar dapat diterima dan diproses oleh setiap node dengan aman dalam slot 12 detik. Jika saksi terlalu besar, mungkin butuh waktu terlalu lama bagi beberapa node untuk mengunduhnya dan mengikuti rantai. Ini adalah kekuatan sentralisasi karena itu berarti hanya node dengan koneksi internet cepat yang dapat berpartisipasi dalam memvalidasi blok. Dengan saksi yang cukup kecil, seperti yang dirancang untuk dihasilkan oleh pohon Verkle, klien tanpa state tidak perlu menyimpan basis data state lengkap di hard drive-nya. Klien tersebut dapat memverifikasi blok menggunakan blok itu sendiri, saksi state yang menyertainya, dan akar state yang telah diverifikasi sebelumnya. Sayangnya, saksi yang dapat dihasilkan dari Trie Merkle Patricia heksari saat ini terlalu besar untuk mendukung klien tanpa state.

## Mengapa pohon Verkle memungkinkan saksi yang lebih kecil? {#why-do-verkle-trees-enable-smaller-witnesses}

Struktur Trie Merkle Patricia heksari saat ini membuat ukuran saksi menjadi sangat besar - terlalu besar untuk disiarkan dengan aman antar peer dalam slot 12 detik. Hal ini karena saksi adalah jalur yang menghubungkan data, yang disimpan di daun, ke hash akar. Untuk memverifikasi data, tidak hanya diperlukan semua hash perantara yang menghubungkan setiap daun ke akar, tetapi juga semua node "saudara" (sibling). Setiap node dalam bukti memiliki saudara yang di-hash bersamanya untuk membuat hash berikutnya di atas trie. Ini adalah data yang sangat banyak. Pohon Verkle dirancang untuk mengurangi ukuran saksi dengan memperpendek jarak antara daun pohon dan akarnya serta dengan menghilangkan kebutuhan untuk menyediakan node saudara untuk memverifikasi hash akar. Mereka melakukan ini dengan mengganti hash dalam pohon Merkle dengan [komitmen vektor](https://blog.ethereum.org/2021/12/02/verkle-tree-structure), yang membuat node yang jauh lebih lebar menjadi efisien. Desain yang diusulkan dalam [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) menggunakan komitmen Pedersen, yang didasarkan pada kurva eliptik, dan satu [multiproof](https://dankradfeist.de/ethereum/2021/06/18/pcs-multiproofs.html) ringkas dapat mencakup banyak nilai yang diakses sekaligus.

Bukti pembukaan (opening proof) hanyalah salah satu bagian dari saksi. Sebuah saksi juga berisi nilai-nilai yang diakses itu sendiri dan komitmen di sepanjang jalurnya menuju akar, sehingga ukurannya tetap bertambah seiring dengan jumlah state yang diakses oleh sebuah blok. EIP-6800 memperkirakan sekitar 200 byte per akun yang diakses pada kasus rata-rata, dibandingkan dengan hampir 3 kB untuk Trie Merkle Patricia heksari saat ini, yang akan membuat saksi klien tanpa state menjadi cukup kecil dan dapat diterima.

<ExpandableCard title="Seberapa besar tepatnya Pohon Verkle dapat mengurangi ukuran Saksi?" eventCategory="/roadmap/verkle-trees" eventName="clicked exactly how much can Verkle trees reduce witness size?">

Ukuran saksi bervariasi tergantung pada jumlah daun yang disertakannya. Dengan asumsi saksi mencakup 1000 daun, saksi untuk Trie Merkle Patricia heksari saat ini akan menjadi sekitar 3,5 MB (dengan asumsi 7 tingkat pada trie). Saksi untuk data yang sama dalam pohon Verkle (dengan asumsi 4 tingkat pada pohon) akan menjadi sekitar 150 kB - **sekitar 23x lebih kecil**. Pengurangan ukuran saksi ini akan membuat saksi klien tanpa state menjadi cukup kecil dan dapat diterima.

</ExpandableCard>

## Apa struktur dari pohon Verkle? {#what-is-the-structure-of-a-verkle-tree}

Pohon Verkle adalah pasangan `(key,value)` di mana kunci adalah elemen 32-byte yang terdiri dari _batang_ (stem) 31-byte dan _akhiran_ (suffix) satu byte. Kunci-kunci ini diatur ke dalam node _ekstensi_ dan node _dalam_ (inner). Node ekstensi mewakili satu batang untuk 256 anak dengan akhiran yang berbeda. Node dalam juga memiliki 256 anak, tetapi mereka bisa berupa node ekstensi lainnya. Perbedaan utama antara pohon Verkle dan struktur Trie Merkle Patricia adalah bahwa pohon Verkle jauh lebih datar, yang berarti ada lebih sedikit node perantara yang menghubungkan daun ke akar, dan oleh karena itu lebih sedikit data yang diperlukan untuk menghasilkan bukti.

<VerkleTreeDiagram />

[Baca lebih lanjut tentang struktur pohon Verkle](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)

## Kemajuan saat ini {#current-progress}

[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), proposal untuk memindahkan state Ethereum ke dalam pohon Verkle terpadu, sekarang mandek. Proposal pohon state saat ini adalah pohon biner terpartisi, yang ditentukan dalam [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297). Ini dibangun di atas [EIP-7864](https://eips.ethereum.org/EIPS/eip-7864), draf sebelumnya untuk pohon biner terpadu. Kedua EIP tersebut adalah draf.

Proposal pohon biner memberikan dua alasan utama untuk beralih dari pohon Verkle. Pohon Verkle bergantung pada kriptografi kurva eliptik yang tidak aman terhadap komputer kuantum, sehingga pada akhirnya perlu diganti, sementara pohon biner hanya bergantung pada fungsi hash. Kemajuan dalam sistem pembuktian juga mengurangi kebutuhan akan bukti yang kecil dan cepat dihasilkan yang merupakan keuntungan utama dari pohon Verkle. Karena setiap node dalam pohon biner hanya memiliki dua anak, buktinya juga jauh lebih kecil daripada bukti dari Trie Merkle Patricia heksari saat ini.

Dalam pohon biner terpartisi, data akun, penyimpanan, dan kode kontrak semuanya berada dalam satu pohon biner. Ruang kunci dibagi menjadi zona-zona untuk header akun, kode kontrak, dan penyimpanan, dan kode kontrak dipecah menjadi potongan-potongan kecil yang disimpan di dalam pohon. Tidak seperti perubahan gas saksi era Verkle yang diusulkan dalam [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), EIP-8297 tidak mengubah jadwal gas.

Tim klien telah mengikuti perubahan ini. Geth telah menghapus kode era Verkle-nya, termasuk pohon biner terpadu sebelumnya dan perubahan gas saksi dari [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), dan sekarang memiliki implementasi eksperimental dari pohon biner terpartisi. Implementasi eksperimental untuk Erigon sedang dalam pengembangan.

Beralih ke pohon baru berarti mengonversi semua state Ethereum yang ada. [EIP-8347](https://eips.ethereum.org/EIPS/eip-8347) mengusulkan migrasi offline: klien mengonversi state pada blok jangkar yang difinalisasi ke dalam pohon baru, lalu mengejar ketertinggalan dengan memutar ulang perubahan yang tercatat dalam daftar akses tingkat blok ([EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)). Peningkatan jaringan di masa mendatang kemudian akan mengalihkan akar state dari trie saat ini ke pohon biner.

Belum ada peningkatan jaringan yang dijadwalkan untuk peralihan ini. Proposal pohon state tidak tercantum dalam [meta EIP Hegotá](https://eips.ethereum.org/EIPS/eip-8081).

## Bacaan lebih lanjut {#further-reading}

- [EIP-8297: Partitioned Binary Tree](https://eips.ethereum.org/EIPS/eip-8297)
- [EIP-8347: Offline State Migration to the PBT](https://eips.ethereum.org/EIPS/eip-8347)
- [EIP-7864: Ethereum state using a unified binary tree](https://eips.ethereum.org/EIPS/eip-7864)
- [How Hegotá can influence the state roadmap](https://ethresear.ch/t/how-hegota-can-influence-the-state-roadmap/25895)
- [The Future of Ethereum's State](https://blog.ethereum.org/2025/12/16/future-of-state)
- ["Completing the Circle: Transitioning from Verkle to Binary Trees in Ethereum" oleh Guillaume Ballet di EthCC[8]](https://ethcc.io/archives/completing-the-circle-transitioning-from-verkle-to-binary-trees-in-ethereum)

Verkle (historis):

- [Verkle Trees for Statelessness](https://verkle.info/)
- [Dankrad Feist menjelaskan pohon Verkle di PEEPanEIP](https://www.youtube.com/watch?v=RGJOQHzg3UQ)
- [Verkle Trees For The Rest Of Us](https://web.archive.org/web/20250124132255/https://research.2077.xyz/verkle-trees)
- [Anatomy of A Verkle Proof](https://ihagopian.com/posts/anatomy-of-a-verkle-proof)
- [Guillaume Ballet menjelaskan pohon Verkle di ETHGlobal](https://www.youtube.com/watch?v=f7bEtX3Z57o)
- ["How Verkle trees make Ethereum lean and mean" oleh Guillaume Ballet di Devcon 6](https://www.youtube.com/watch?v=Q7rStTKwuYs)
- [Piper Merriam tentang klien tanpa state dari ETHDenver 2020](https://www.youtube.com/watch?v=0yiZJNciIJ4)
- [Dankrad Fiest menjelaskan pohon Verkle dan ketiadaan state di podcast Zero Knowledge](https://zeroknowledge.fm/podcast/202/)
- [Vitalik Buterin tentang pohon Verkle](https://vitalik.eth.limo/general/2021/06/18/verkle.html)
- [Dankrad Feist tentang pohon Verkle](https://dankradfeist.de/ethereum/2021/06/18/verkle-trie-for-eth1.html)
- [Dokumentasi EIP pohon Verkle](https://notes.ethereum.org/@vbuterin/verkle_tree_eip#Illustration)
- [EIP-6800: Ethereum state using a unified verkle tree](https://eips.ethereum.org/EIPS/eip-6800)

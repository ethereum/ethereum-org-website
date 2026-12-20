---
title: Danksharding
description: Pelajari tentang Proto-Danksharding dan Danksharding - dua pembaruan berurutan untuk menskalakan Ethereum.
lang: id
template: roadmap
summaryPoints:
  - Danksharding adalah pembaruan multi-fase untuk meningkatkan skalabilitas dan kapasitas Ethereum.
  - Tahap pertama, Proto-Danksharding, menambahkan blob data ke dalam blok.
  - Blob data menawarkan cara yang lebih murah bagi rollup untuk memposting data ke Ethereum dan biaya tersebut dapat diteruskan kepada pengguna dalam bentuk biaya transaksi yang lebih rendah.
  - Nantinya, Danksharding penuh akan menyebarkan tanggung jawab untuk memverifikasi blob data di seluruh subset node, yang selanjutnya menskalakan Ethereum hingga lebih dari 100.000 transaksi per detik.
---

**Danksharding** adalah cara [Ethereum](/) menjadi rantai blok yang benar-benar dapat diskalakan, tetapi ada beberapa pembaruan protokol yang diperlukan untuk mencapainya. **Proto-Danksharding** adalah langkah menengah dalam proses tersebut. Keduanya bertujuan untuk membuat transaksi di Lapisan 2 semurah mungkin bagi pengguna dan seharusnya menskalakan Ethereum hingga >100.000 transaksi per detik.

## Apa itu Proto-Danksharding? {#what-is-protodanksharding}

Proto-Danksharding, juga dikenal sebagai [EIP-4844](https://eips.ethereum.org/EIPS/eip-4844), adalah cara bagi [rollup](/layer-2/learn/#how-does-layer-2-work) untuk menambahkan data yang lebih murah ke dalam blok. Nama ini berasal dari dua peneliti yang mengusulkan ide tersebut: Protolambda dan Dankrad Feist. Secara historis, rollup telah dibatasi dalam seberapa murah mereka dapat membuat transaksi pengguna oleh fakta bahwa mereka memposting transaksi mereka di `CALLDATA`.

Ini mahal karena diproses oleh semua node Ethereum dan hidup onchain selamanya, meskipun rollup hanya membutuhkan data tersebut untuk waktu yang singkat. Proto-Danksharding memperkenalkan blob data yang dapat dikirim dan dilampirkan ke blok. Data dalam blob ini tidak dapat diakses oleh EVM dan secara otomatis dihapus setelah periode waktu tertentu (ditetapkan ke 4096 epoch pada saat penulisan, atau sekitar 18 hari). Ini berarti rollup dapat mengirim data mereka dengan jauh lebih murah dan meneruskan penghematan tersebut kepada pengguna akhir dalam bentuk transaksi yang lebih murah.

<ExpandableCard title="Mengapa blob membuat rollup menjadi lebih murah?" eventCategory="/roadmap/danksharding" eventName="clicked why do blocks make rollups cheaper?">

Rollup adalah cara untuk menskalakan Ethereum dengan melakukan pemrosesan batch transaksi secara offchain dan kemudian memposting hasilnya ke Ethereum. Sebuah rollup pada dasarnya terdiri dari dua bagian: data dan pemeriksaan eksekusi. Data adalah urutan penuh transaksi yang sedang diproses oleh rollup untuk menghasilkan perubahan state yang diposting ke Ethereum. Pemeriksaan eksekusi adalah eksekusi ulang dari transaksi tersebut oleh aktor yang jujur ("pembukti") untuk memastikan bahwa perubahan state yang diusulkan adalah benar. Untuk melakukan pemeriksaan eksekusi, data transaksi harus tersedia cukup lama agar siapa pun dapat mengunduh dan memeriksanya. Ini berarti setiap perilaku tidak jujur oleh sekuenser rollup dapat diidentifikasi dan ditantang oleh pembukti. Namun, data tersebut tidak perlu tersedia selamanya.

</ExpandableCard>

<ExpandableCard title="Mengapa tidak masalah menghapus data blob?" eventCategory="/roadmap/danksharding" eventName="clicked why is it OK to delete the blob data?">

Rollup memposting komitmen terhadap data transaksi mereka secara onchain dan juga membuat data aktual tersedia dalam blob data. Ini berarti pembukti dapat memeriksa apakah komitmen tersebut valid atau menantang data yang mereka anggap salah. Di tingkat node, blob data disimpan di klien konsensus. Klien konsensus membuktikan bahwa mereka telah melihat data tersebut dan bahwa data itu telah disebarkan ke seluruh jaringan. Jika data disimpan selamanya, klien ini akan membengkak dan menyebabkan persyaratan perangkat keras yang besar untuk menjalankan node. Sebaliknya, data secara otomatis dipangkas dari node setiap 18 hari. Bukti klien konsensus menunjukkan bahwa ada kesempatan yang cukup bagi pembukti untuk memverifikasi data. Data aktual dapat disimpan secara offchain oleh operator rollup, pengguna, atau pihak lain.

</ExpandableCard>

### Bagaimana data blob diverifikasi? {#how-are-blobs-verified}

Rollup memposting transaksi yang mereka eksekusi dalam blob data. Mereka juga memposting "komitmen" terhadap data tersebut. Mereka melakukan ini dengan menyesuaikan fungsi polinomial ke data. Fungsi ini kemudian dapat dievaluasi di berbagai titik. Misalnya, jika kita mendefinisikan fungsi yang sangat sederhana `f(x) = 2x-1` maka kita dapat mengevaluasi fungsi ini untuk `x = 1`, `x = 2`, `x = 3` yang memberikan hasil `1, 3, 5`. Seorang pembukti menerapkan fungsi yang sama ke data dan mengevaluasinya di titik yang sama. Jika data asli diubah, fungsinya tidak akan identik, dan oleh karena itu nilai yang dievaluasi di setiap titik juga tidak akan sama. Pada kenyataannya, komitmen dan bukti lebih rumit karena dibungkus dalam fungsi kriptografi.

### Apa itu KZG? {#what-is-kzg}

KZG adalah singkatan dari Kate-Zaverucha-Goldberg - nama dari tiga [penulis asli](https://link.springer.com/chapter/10.1007/978-3-642-17373-8_11) dari skema yang mereduksi blob data menjadi ["komitmen" kriptografi](https://dankradfeist.de/ethereum/2020/06/16/kate-polynomial-commitments.html) kecil. Blob data yang dikirimkan oleh rollup harus diverifikasi untuk memastikan rollup tidak berperilaku buruk. Ini melibatkan pembukti yang mengeksekusi ulang transaksi dalam blob untuk memeriksa apakah komitmen tersebut valid. Secara konseptual, ini sama dengan cara klien eksekusi memeriksa validitas transaksi Ethereum di lapisan 1 menggunakan bukti Merkle. KZG adalah bukti alternatif yang menyesuaikan persamaan polinomial ke data. Komitmen mengevaluasi polinomial di beberapa titik data rahasia. Seorang pembukti akan menyesuaikan polinomial yang sama pada data dan mengevaluasinya pada nilai yang sama, memeriksa apakah hasilnya sama. Ini adalah cara untuk memverifikasi data yang kompatibel dengan teknik zero-knowledge yang digunakan oleh beberapa rollup dan pada akhirnya bagian lain dari protokol Ethereum.

Komitmen KZG bergantung pada matematika yang dapat dipecahkan oleh komputer kuantum yang cukup kuat. Para peneliti Ethereum sedang mengeksplorasi [cara menjaga data blob agar tetap dapat diverifikasi](/roadmap/security/quantum-resistance/#protecting-scaling-networks) saat jaringan mengubah kriptografinya.

### Apa itu Upacara KZG? {#what-is-a-kzg-ceremony}

Upacara KZG adalah cara bagi banyak orang dari seluruh komunitas Ethereum untuk secara kolektif menghasilkan string angka acak rahasia yang dapat digunakan untuk memverifikasi beberapa data. Sangat penting bahwa string angka ini tidak diketahui dan tidak dapat dibuat ulang oleh siapa pun. Untuk memastikan hal ini, setiap orang yang berpartisipasi dalam upacara menerima string dari peserta sebelumnya. Mereka kemudian membuat beberapa nilai acak baru (misalnya, dengan membiarkan peramban mereka mengukur pergerakan tetikus mereka) dan mencampurnya dengan nilai sebelumnya. Mereka kemudian mengirimkan nilai tersebut ke peserta berikutnya dan menghancurkannya dari mesin lokal mereka. Selama satu orang dalam upacara melakukan ini dengan jujur, nilai akhirnya tidak akan dapat diketahui oleh penyerang.

Upacara KZG EIP-4844 terbuka untuk umum dan puluhan ribu orang berpartisipasi untuk menambahkan entropi (keacakan) mereka sendiri. Secara total ada lebih dari 140.000 kontribusi, menjadikannya upacara terbesar di dunia dari jenisnya. Agar upacara tersebut dapat dirusak, 100% dari peserta tersebut harus secara aktif tidak jujur. Dari sudut pandang peserta, jika mereka tahu bahwa mereka jujur, tidak perlu memercayai orang lain karena mereka tahu bahwa mereka telah mengamankan upacara tersebut (mereka secara individu memenuhi persyaratan 1-dari-N peserta yang jujur).

<ExpandableCard title="Untuk apa angka acak dari upacara KZG digunakan?" eventCategory="/roadmap/danksharding" eventName="clicked why is the random number from the KZG ceremony used for?">

Ketika rollup memposting data dalam blob, mereka memberikan "komitmen" yang mereka posting secara onchain. Komitmen ini adalah hasil dari mengevaluasi kecocokan polinomial ke data pada titik-titik tertentu. Titik-titik ini ditentukan oleh angka acak yang dihasilkan dalam upacara KZG. Pembukti kemudian dapat mengevaluasi polinomial pada titik yang sama untuk memverifikasi data - jika mereka mendapatkan nilai yang sama maka datanya benar.

</ExpandableCard>

<ExpandableCard title="Mengapa data acak KZG harus tetap rahasia?" eventCategory="/roadmap/danksharding" eventName="clicked why does the KZG random data have to stay secret?">

Jika seseorang mengetahui lokasi acak yang digunakan untuk komitmen, mudah bagi mereka untuk menghasilkan polinomial baru yang cocok pada titik-titik spesifik tersebut (yaitu, "tabrakan"). Ini berarti mereka dapat menambah atau menghapus data dari blob dan tetap memberikan bukti yang valid. Untuk mencegah hal ini, alih-alih memberikan lokasi rahasia yang sebenarnya kepada pembukti, mereka sebenarnya menerima lokasi yang dibungkus dalam "kotak hitam" kriptografi menggunakan kurva eliptik. Ini secara efektif mengacak nilai sedemikian rupa sehingga nilai aslinya tidak dapat direkayasa balik, tetapi dengan beberapa aljabar yang cerdas, pembukti dan pemverifikasi masih dapat mengevaluasi polinomial pada titik yang diwakilinya.

</ExpandableCard>

<Alert variant="warning">
  Baik Danksharding maupun Proto-Danksharding tidak mengikuti model "sharding" tradisional yang bertujuan untuk membagi rantai blok menjadi beberapa bagian. Rantai shard tidak lagi menjadi bagian dari peta jalan. Sebaliknya, Danksharding menggunakan pengambilan sampel data terdistribusi di seluruh blob untuk menskalakan Ethereum. Ini jauh lebih sederhana untuk diimplementasikan. Model ini terkadang disebut sebagai "data-sharding".
</Alert>

## Apa itu Danksharding? {#what-is-danksharding}

Danksharding adalah realisasi penuh dari penskalaan rollup yang dimulai dengan Proto-Danksharding. Danksharding akan membawa ruang dalam jumlah besar di Ethereum bagi rollup untuk membuang data transaksi terkompresi mereka. Ini berarti Ethereum akan dapat mendukung ratusan rollup individu dengan mudah dan mewujudkan jutaan transaksi per detik.

Danksharding penuh akan memungkinkan Ethereum menangani lebih banyak data blob per blok daripada Proto-Danksharding. Desain ini menggabungkan pencuplikan ketersediaan data, yang memungkinkan node memeriksa ketersediaan tanpa mengunduh semua data, dengan [pemisahan pengusul-pembangun](/roadmap/pbs/), yang memungkinkan pembangun khusus mengambil alih pekerjaan merakit blok. Pemisahan pengusul-pembangun yang tertanam (ePBS) dijadwalkan untuk [pembaruan Glamsterdam](/roadmap/glamsterdam/#epbs).

<ExpandableCard title="Mengapa danksharding mensyaratkan pemisahan pengusul-pembangun?" eventCategory="/roadmap/danksharding" eventName="clicked why does danksharding require proposer-builder separation?">

Pembangun khusus dapat mengambil alih pekerjaan merakit dan mendistribusikan blok dengan lebih banyak data blob. Hal ini memungkinkan validator mengusulkan blok tanpa harus membangun blok tersebut sendiri. Validator tetap memeriksa blok terhadap aturan protokol.

</ExpandableCard>

<ExpandableCard title="Mengapa danksharding mensyaratkan pengambilan sampel ketersediaan data?" eventCategory="/roadmap/danksharding" eventName="clicked why does danksharding require data availability sampling?">

Pengambilan sampel ketersediaan data diperlukan bagi validator untuk memverifikasi data blob dengan cepat dan efisien. Menggunakan pengambilan sampel ketersediaan data, validator dapat sangat yakin bahwa data blob tersedia dan dikomit dengan benar. Setiap validator dapat mengambil sampel secara acak hanya beberapa titik data dan membuat bukti, yang berarti tidak ada validator yang harus memeriksa seluruh blob. Jika ada data yang hilang, itu akan diidentifikasi dengan cepat dan blob ditolak.

</ExpandableCard>

### Kemajuan saat ini {#current-progress}

Upacara KZG telah berakhir dengan lebih dari 140.000 kontribusi, dan [EIP](https://eips.ethereum.org/EIPS/eip-4844) untuk Proto-Danksharding diluncurkan di Mainnet bersama pembaruan jaringan Cancun-Deneb ("Dencun") pada bulan Maret 2024.

Langkah selanjutnya, [PeerDAS](/roadmap/fusaka/peerdas/) (EIP-7594), diluncurkan bersama [pembaruan Fusaka](/roadmap/fusaka/) pada tanggal 3 Desember 2025. Dengan PeerDAS, node dapat memeriksa ketersediaan dengan menyimpan dan mencuplik subset data blob. Berapa banyak data yang mereka simpan bergantung pada kebutuhan penyimpanan mereka. Dua percabangan blob-parameter-only (BPO) kemudian meningkatkan kapasitas blob: BPO1 pada tanggal 9 Desember 2025 (target 10, maks 15) dan BPO2 pada tanggal 7 Januari 2026 (target 14, maks 21).

Danksharding penuh tetap menjadi tujuan penelitian. PeerDAS menerapkan pengodean penghapusan ke setiap blob secara individual; Danksharding penuh akan memperluas data dalam dua dimensi di seluruh blob dalam sebuah blok ([FullDAS](https://ethresear.ch/t/fulldas-towards-massive-scalability-with-32mb-blocks-and-beyond/19529)), yang memungkinkan jauh lebih banyak data blob per blok.

### Bacaan lebih lanjut {#further-reading}

- [Catatan Proto-Danksharding](https://notes.ethereum.org/@vbuterin/proto_danksharding_faq) - _Vitalik Buterin_
- [Catatan Dankrad tentang Danksharding](https://notes.ethereum.org/@dankrad/new_sharding)
- [Dankrad, Proto, dan Vitalik mendiskusikan Danksharding](https://www.youtube.com/watch?v=N5p0TB77flM)
- [Upacara KZG](https://ceremony.ethereum.org/)
- [Pembicaraan Devcon Carl Beekhuizen tentang pengaturan tepercaya](https://archive.devcon.org/archive/watch/6/the-kzg-ceremony-or-how-i-learnt-to-stop-worrying-and-love-trusted-setups/?tab=YouTube)
- [Lebih lanjut tentang pengambilan sampel ketersediaan data untuk blob](https://hackmd.io/@vbuterin/sharding_proposal#ELI5-data-availability-sampling)
- [Dankrad Feist tentang komitmen dan bukti KZG](https://youtu.be/8L2C6RDMV9Q)
- [Komitmen polinomial KZG](https://dankradfeist.de/ethereum/2020/06/16/kate-polynomial-commitments.html)

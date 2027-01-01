---
title: Token non-fungible (NFT)
metaTitle: Apa itu NFT? Arti, contoh, dan cara kerja NFT
description: Pelajari cara kerja token yang tidak dapat dipertukarkan di Ethereum, apa arti memiliki NFT, dan cara memeriksa token, metadatanya, serta hak-hak yang menyertainya.
lang: id
template: use-cases
sidebarDepth: 2
image: /images/infrastructure_transparent.png
alt: Logo Eth yang ditampilkan melalui hologram.
summaryPoints:
  - "NFT adalah token berbeda yang dapat merepresentasikan suatu barang seperti tiket atau barang koleksi."
  - "Anda dapat memeriksa siapa yang memegang token di Ethereum."
  - "Hak-hak yang menyertai token bergantung pada ketentuan proyek."
---

## Apa itu NFT? {#what-are-nfts}

NFT (token yang tidak dapat dipertukarkan) adalah token digital yang dapat Anda bedakan dari token lainnya. Bayangkan dua tiket konser untuk pertunjukan yang sama. Satu tiket memberi Anda kursi A1 dan yang lainnya memberi Anda kursi B4. Meskipun harganya sama, menukarnya akan mengubah tempat duduk Anda.

Sebagai perbandingan, satu [ETH](/glossary/#ether) dapat dipertukarkan dengan ETH lainnya. Properti ini disebut **fungibility**.

<VideoWatch slug="learn-nfts-and-defi" />

## Apa yang Anda miliki saat membeli NFT? {#internet-of-assets}

Di Ethereum, Anda dapat memeriksa alamat mana yang memegang suatu token. Untuk tiket, penyelenggara memutuskan token mana yang memberikan izin masuk. Untuk karya seni, memiliki token tidak secara otomatis memberi Anda hak cipta atau izin untuk menjual cetakannya. Periksa lisensi sebelum menggunakan karya tersebut.

### Apa yang dapat Anda verifikasi? {#nft-comparison}

| Pertanyaan | Tempat memeriksa |
| --- | --- |
| Token ERC-721 manakah ini? | Periksa jaringan, alamat kontrak, dan ID token. Kontrak yang berbeda dapat menggunakan ID yang sama. |
| Siapa yang menerbitkannya? | Bandingkan alamat kontrak dengan yang dipublikasikan oleh pembuat atau penyelenggara. Siapa pun dapat menyalin nama koleksi. |
| Di mana karya seninya? | Metadata token mungkin menyertakan gambar atau menunjuk ke file yang disimpan di tempat lain. Sebuah file bisa menjadi tidak tersedia meskipun token tetap ada di Ethereum. |
| Bisakah saya mentransfernya? | Periksa aturan kontrak dan batasan apa pun yang ditetapkan penerbit dalam menggunakan barang tersebut. |

## Untuk apa NFT digunakan? {#nft-use-cases}

NFT digunakan untuk banyak hal, termasuk:

- membuktikan bahwa Anda menghadiri suatu peristiwa
- mensertifikasi bahwa Anda telah menyelesaikan suatu kursus
- barang yang dapat dimiliki untuk permainan
- seni digital
- melakukan tokenisasi [aset dunia nyata](/real-world-assets/)
- membuktikan identitas online Anda
- membatasi akses ke konten
- tiket
- nama domain internet terdesentralisasi
- kolateral dalam [keuangan terdesentralisasi (DeFi)](/glossary/#defi)

Mungkin Anda adalah seorang seniman yang ingin membagikan karyanya menggunakan NFT, tanpa kehilangan kendali dan mengorbankan keuntungan Anda kepada perantara. Anda dapat membuat kontrak baru dan menentukan jumlah NFT, propertinya, dan tautan ke karya seni tertentu. Sebagai seniman, **Anda dapat memprogram ke dalam kontrak pintar royalti** yang harus dibayarkan kepada Anda (misalnya, transfer 5% dari harga jual ke pemilik kontrak setiap kali NFT ditransfer). Anda juga selalu dapat membuktikan bahwa Anda membuat NFT tersebut karena Anda memiliki [dompet](/glossary/#wallet) yang menerapkan kontrak tersebut. Pembeli Anda dapat dengan mudah membuktikan bahwa mereka memiliki **NFT asli** dari koleksi Anda karena [alamat](/glossary/#address) dompet mereka dikaitkan dengan token dalam kontrak pintar Anda. Mereka dapat menggunakannya di seluruh ekosistem Ethereum, dengan keyakinan akan keasliannya.

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
  <div>Jelajahi, beli, atau buat seni/barang koleksi NFT Anda sendiri...</div>
  <ButtonLink href="/apps/categories/collectibles">
    Jelajahi seni NFT
  </ButtonLink>
</AlertContent>
</Alert>

Atau pertimbangkan tiket ke acara olahraga. Sama seperti **penyelenggara acara dapat memilih berapa banyak tiket yang akan dijual**, pembuat NFT dapat memutuskan berapa banyak replika yang ada. Terkadang ini adalah replika persis, seperti 5000 tiket Penerimaan Umum. Terkadang beberapa dicetak yang sangat mirip, tetapi masing-masing sedikit berbeda, seperti tiket dengan kursi yang ditentukan. Ini dapat dibeli dan dijual secara peer-to-peer tanpa membayar penangan tiket dan pembeli selalu mendapat jaminan keaslian tiket dengan memeriksa alamat kontrak.

Di ethereum.org, **NFT digunakan untuk menunjukkan bahwa orang-orang telah berkontribusi secara bermakna** ke repositori GitHub kami (memprogram situs web, menulis atau memodifikasi artikel...), menerjemahkan konten kami, atau menghadiri panggilan komunitas kami, dan kami bahkan memiliki nama domain NFT kami sendiri. Jika Anda berkontribusi pada ethereum.org, Anda dapat melakukan klaim NFT [POAP](/glossary/#poap). Beberapa pertemuan kripto telah menggunakan POAP sebagai tiket. [Lebih lanjut tentang berkontribusi](/contributing/#poap). Anda juga dapat menjelajahi halaman [barang koleksi ethereum.org](/collectibles/) kami untuk melihat NFT pencapaian komunitas.

![POAP ethereum.org](./poap.png)

Situs web ini juga memiliki nama domain alternatif yang didukung oleh NFT, **ethereum.eth**. Alamat `.org` kami dikelola secara terpusat oleh penyedia sistem nama domain (DNS), sedangkan ethereum`.eth` terdaftar di Ethereum melalui Ethereum Name Service (ENS). Dan itu dimiliki serta dikelola oleh kami. [Periksa catatan ENS kami](https://app.ens.domains/name/ethereum.eth)

[Lebih lanjut tentang ENS](https://app.ens.domains)

<Divider />

## Bagaimana cara kerja NFT? {#how-nfts-work}

NFT, seperti barang digital apa pun di rantai blok Ethereum, dibuat melalui program komputer khusus berbasis Ethereum yang disebut "kontrak pintar". Kontrak ini mengikuti aturan tertentu, seperti standar [ERC-721](/glossary/#erc-721) atau [ERC-1155](/glossary/#erc-1155), yang menentukan apa yang dapat dilakukan kontrak tersebut.

Kontrak pintar NFT dapat melakukan beberapa hal utama:

- **Membuat NFT:** Kontrak ini dapat membuat NFT baru.
- **Menetapkan Kepemilikan:** Kontrak ini melacak siapa yang memiliki NFT mana dengan menautkannya ke alamat Ethereum tertentu.
- **Memberikan ID pada Setiap NFT:** Setiap NFT memiliki nomor yang membuatnya unik. Selain itu, biasanya ada beberapa informasi (metadata) yang dilampirkan padanya, yang menjelaskan apa yang direpresentasikan oleh NFT tersebut.

Ketika seseorang "membuat" atau "mencetak" (mint) NFT, mereka pada dasarnya memberi tahu kontrak pintar untuk memberi mereka kepemilikan atas NFT tertentu. Informasi ini disimpan secara aman dan publik di rantai blok.

Selain itu, pembuat kontrak dapat menambahkan aturan ekstra. Mereka mungkin membatasi berapa banyak NFT tertentu yang dapat dibuat atau memutuskan bahwa mereka harus mendapatkan sedikit biaya royalti setiap kali NFT berpindah tangan.

### Keamanan NFT {#nft-security}

Keamanan Ethereum berasal dari [Bukti Kepemilikan (PoS)](/glossary/#pos). Sistem ini dirancang untuk secara ekonomi mendisinsentifkan tindakan jahat, membuat Ethereum tahan terhadap gangguan. Inilah yang membuat NFT menjadi mungkin. Setelah [blok](/glossary/#block) yang berisi transaksi NFT Anda [difinalisasi](/glossary/#finality), penyerang akan membutuhkan jutaan ETH untuk mengubahnya. Siapa pun yang menjalankan perangkat lunak Ethereum akan segera dapat mendeteksi gangguan yang tidak jujur pada NFT, dan pelaku kejahatan akan dihukum secara ekonomi dan dikeluarkan.

Masalah keamanan yang berkaitan dengan NFT paling sering terkait dengan penipuan phishing, kerentanan kontrak pintar, atau kesalahan pengguna (seperti secara tidak sengaja mengekspos kunci privat), sehingga keamanan dompet yang baik sangat penting bagi pemilik NFT.

<ButtonLink href="/security/ethereum/">
  Lebih lanjut tentang keamanan
</ButtonLink>

## Bacaan lebih lanjut {#further-reading}

- [Panduan pemula untuk NFT](https://linda.mirror.xyz/df649d61efb92c910464a4e74ae213c4cab150b9cbcc4b7fb6090fc77881a95d) – _Linda Xie, Januari 2020_
- [Pelacak NFT Etherscan](https://etherscan.io/nft-top-contracts)
- [Pelacak NFT Blockscout](https://eth.blockscout.com/tokens?type=ERC-721,ERC-1155,ERC-404)
- [Standar token ERC-721](/developers/docs/standards/tokens/erc-721/)
- [Standar token ERC-1155](/developers/docs/standards/tokens/erc-1155/)
- [Wiki Standar NFT](https://nft-standards.gitbook.io/nft-standards-wiki)
## Sumber daya lainnya {#other-resources}

- [NFTScan](https://nftscan.com/)

<Divider />

<QuizWidget quizKey="nfts" />

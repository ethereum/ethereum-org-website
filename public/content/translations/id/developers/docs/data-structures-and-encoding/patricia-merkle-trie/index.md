---
title: Trie Merkle Patricia
description: Pengantar tentang Trie Merkle Patricia.
lang: id
sidebarDepth: 2
---

State dari [Ethereum](/) (keseluruhan dari semua akun, saldo, dan kontrak pintar), dienkode ke dalam versi khusus dari struktur data yang secara umum dikenal dalam ilmu komputer sebagai pohon Merkle. Struktur ini berguna untuk banyak aplikasi dalam kriptografi karena menciptakan hubungan yang dapat diverifikasi antara semua potongan data individu yang terjalin di dalam pohon, menghasilkan satu nilai **akar** yang dapat digunakan untuk membuktikan hal-hal tentang data tersebut.

Struktur data Ethereum adalah 'Trie Merkle Patricia yang dimodifikasi', dinamakan demikian karena meminjam beberapa fitur dari PATRICIA (Practical Algorithm To Retrieve Information Coded in Alphanumeric), dan karena dirancang untuk pengambilan (re**trie**val) data yang efisien dari item-item yang membentuk state Ethereum.

Trie Merkle Patricia bersifat deterministik dan dapat diverifikasi secara kriptografi: Satu-satunya cara untuk menghasilkan akar state adalah dengan menghitungnya dari setiap potongan individu dari state, dan dua state yang identik dapat dengan mudah dibuktikan demikian dengan membandingkan hash akar dan hash yang mengarah kepadanya (_bukti Merkle_). Sebaliknya, tidak ada cara untuk membuat dua state yang berbeda dengan hash akar yang sama, dan setiap upaya untuk memodifikasi state dengan nilai yang berbeda akan menghasilkan hash akar state yang berbeda. Secara teoretis, struktur ini memberikan 'solusi ideal' efisiensi `O(log(n))` untuk penyisipan, pencarian, dan penghapusan.

Ethereum berencana untuk mengganti trie ini dengan pohon state baru, yang saat ini diusulkan sebagai pohon biner terpartisi dalam [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297). Sebuah proposal sebelumnya untuk menggunakan [pohon Verkle](/roadmap/verkle-trees/) telah dikesampingkan.

## Prasyarat {#prerequisites}

Untuk lebih memahami halaman ini, akan sangat membantu jika Anda memiliki pengetahuan dasar tentang [hash](https://en.wikipedia.org/wiki/Hash_function), [pohon Merkle](https://en.wikipedia.org/wiki/Merkle_tree), [trie](https://en.wikipedia.org/wiki/Trie), dan [serialisasi](https://en.wikipedia.org/wiki/Serialization). Artikel ini dimulai dengan deskripsi tentang [pohon radix](https://en.wikipedia.org/wiki/Radix_tree) dasar, kemudian secara bertahap memperkenalkan modifikasi yang diperlukan untuk struktur data Ethereum yang lebih dioptimalkan.

## Trie radix dasar {#basic-radix-tries}

Dalam trie radix dasar, setiap node terlihat sebagai berikut:

```
    [i_0, i_1 ... i_n, value]
```

Di mana `i_0 ... i_n` mewakili simbol-simbol alfabet (sering kali biner atau hex), `value` adalah nilai terminal pada node, dan nilai-nilai di slot `i_0, i_1 ... i_n` adalah `NULL` atau penunjuk ke (dalam kasus kita, hash dari) node lain. Ini membentuk penyimpanan `(key, value)` dasar.

Katakanlah Anda ingin menggunakan struktur data pohon radix untuk mempertahankan urutan atas sekumpulan pasangan kunci-nilai. Untuk menemukan nilai yang saat ini dipetakan ke kunci `dog` di dalam trie, Anda pertama-tama akan mengonversi `dog` menjadi huruf-huruf alfabet (menghasilkan `64 6f 67`), dan kemudian menuruni trie mengikuti jalur tersebut hingga Anda menemukan nilainya. Artinya, Anda mulai dengan mencari hash akar dalam DB kunci/nilai datar untuk menemukan node akar dari trie. Ini direpresentasikan sebagai array kunci yang menunjuk ke node lain. Anda akan menggunakan nilai pada indeks `6` sebagai kunci dan mencarinya di DB kunci/nilai datar untuk mendapatkan node satu tingkat di bawahnya. Kemudian pilih indeks `4` untuk mencari nilai berikutnya, lalu pilih indeks `6`, dan seterusnya, hingga, setelah Anda mengikuti jalur: `root -> 6 -> 4 -> 6 -> 15 -> 6 -> 7`, Anda akan mencari nilai node tersebut dan mengembalikan hasilnya.

Ada perbedaan antara mencari sesuatu di 'trie' dan 'DB' kunci/nilai datar yang mendasarinya. Keduanya mendefinisikan susunan kunci/nilai, tetapi DB yang mendasarinya dapat melakukan pencarian 1 langkah tradisional dari sebuah kunci. Mencari kunci di dalam trie memerlukan beberapa pencarian DB yang mendasarinya untuk mencapai nilai akhir yang dijelaskan di atas. Mari kita sebut yang terakhir sebagai `path` untuk menghilangkan ambiguitas.

Operasi pembaruan dan penghapusan untuk trie radix dapat didefinisikan sebagai berikut:

```python
    def update(node_hash, path, value):
        curnode = db.get(node_hash) if node_hash else [NULL] * 17
        newnode = curnode.copy()
        if path == "":
            newnode[-1] = value
        else:
            newindex = update(curnode[path[0]], path[1:], value)
            newnode[path[0]] = newindex
        db.put(hash(newnode), newnode)
        return hash(newnode)

    def delete(node_hash, path):
        if node_hash is NULL:
            return NULL
        else:
            curnode = db.get(node_hash)
            newnode = curnode.copy()
            if path == "":
                newnode[-1] = NULL
            else:
                newindex = delete(curnode[path[0]], path[1:])
                newnode[path[0]] = newindex

            if all(x is NULL for x in newnode):
                return NULL
            else:
                db.put(hash(newnode), newnode)
                return hash(newnode)
```

Pohon Radix "Merkle" dibangun dengan menautkan node menggunakan intisari hash kriptografi yang dihasilkan secara deterministik. Pengalamatan konten ini (dalam DB kunci/nilai `key == keccak256(rlp(value))`) memberikan jaminan integritas kriptografi dari data yang disimpan. Jika hash akar dari trie tertentu diketahui publik, maka siapa pun yang memiliki akses ke data daun yang mendasarinya dapat menyusun bukti bahwa trie tersebut menyertakan nilai tertentu pada jalur tertentu dengan memberikan hash dari setiap node yang menggabungkan nilai tertentu ke akar pohon.

Mustahil bagi penyerang untuk memberikan bukti pasangan `(path, value)` yang tidak ada karena hash akar pada akhirnya didasarkan pada semua hash di bawahnya. Modifikasi apa pun yang mendasarinya akan mengubah hash akar. Anda dapat menganggap hash sebagai representasi terkompresi dari informasi struktural tentang data, yang diamankan oleh perlindungan pra-citra dari fungsi proses hash.

Kita akan menyebut unit atomik dari pohon radix (misalnya, satu karakter hex, atau angka biner 4 bit) sebagai "nibble". Saat melintasi jalur satu nibble pada satu waktu, seperti yang dijelaskan di atas, node dapat merujuk maksimal ke 16 anak tetapi menyertakan elemen `value`. Oleh karena itu, kita merepresentasikannya sebagai array dengan panjang 17. Kita menyebut array 17 elemen ini sebagai "node cabang".

## Trie Merkle Patricia {#merkle-patricia-trees}

Trie radix memiliki satu batasan utama: mereka tidak efisien. Jika Anda ingin menyimpan satu ikatan `(path, value)` di mana jalurnya, seperti di Ethereum, memiliki panjang 64 karakter (jumlah nibble dalam `bytes32`), kita akan membutuhkan lebih dari satu kilobyte ruang ekstra untuk menyimpan satu tingkat per karakter, dan setiap pencarian atau penghapusan akan memakan waktu 64 langkah penuh. Trie Patricia yang diperkenalkan berikut ini memecahkan masalah ini.

### Optimasi {#optimization}

Sebuah node dalam Trie Merkle Patricia adalah salah satu dari berikut ini:

1.  `NULL` (direpresentasikan sebagai string kosong)
2.  `branch` Node 17 item `[ v0 ... v15, vt ]`
3.  `leaf` Node 2 item `[ encodedPath, value ]`
4.  `extension` Node 2 item `[ encodedPath, key ]`

Dengan jalur 64 karakter, tidak dapat dihindari bahwa setelah melintasi beberapa lapisan pertama dari trie, Anda akan mencapai node di mana tidak ada jalur divergen yang ada untuk setidaknya sebagian jalan ke bawah. Untuk menghindari keharusan membuat hingga 15 node `NULL` yang jarang di sepanjang jalur, kita mempersingkat penurunan dengan menyiapkan node `extension` dalam bentuk `[ encodedPath, key ]`, di mana `encodedPath` berisi "jalur parsial" untuk melompat ke depan (menggunakan pengodean ringkas yang dijelaskan di bawah), dan `key` adalah untuk pencarian DB berikutnya.

Untuk node `leaf`, yang dapat ditandai dengan bendera di nibble pertama dari `encodedPath`, jalur tersebut mengenkode semua fragmen jalur node sebelumnya dan kita dapat mencari `value` secara langsung.

Namun, optimasi di atas menimbulkan ambiguitas.

Saat melintasi jalur dalam nibble, kita mungkin berakhir dengan jumlah nibble ganjil untuk dilintasi, tetapi karena semua data disimpan dalam format `bytes`. Tidak mungkin untuk membedakan antara, misalnya, nibble `1`, dan nibble `01` (keduanya harus disimpan sebagai `<01>`). Untuk menentukan panjang ganjil, jalur parsial diawali dengan sebuah bendera.

### Spesifikasi: Pengodean ringkas urutan hex dengan terminator opsional {#specification}

Penandaan baik _panjang jalur parsial tersisa ganjil vs. genap_ maupun _node daun vs. ekstensi_ seperti yang dijelaskan di atas berada di nibble pertama dari jalur parsial dari setiap node 2 item. Mereka menghasilkan hal berikut:

| karakter hex | bit | tipe node parsial | panjang jalur |
| -------- | ---- | ------------------ | ----------- |
| 0        | 0000 | ekstensi          | genap        |
| 1        | 0001 | ekstensi          | ganjil         |
| 2        | 0010 | terminasi (daun) | genap        |
| 3        | 0011 | terminasi (daun) | ganjil         |

Untuk panjang jalur tersisa genap (`0` atau `2`), nibble "padding" `0` lainnya akan selalu mengikuti.

```python
    def compact_encode(hexarray):
        term = 1 if hexarray[-1] == 16 else 0
        if term:
            hexarray = hexarray[:-1]
        oddlen = len(hexarray) % 2
        flags = 2 * term + oddlen
        if oddlen:
            hexarray = [flags] + hexarray
        else:
            hexarray = [flags] + [0] + hexarray
        # hexarray sekarang memiliki panjang genap yang nibble pertamanya adalah flag.
        o = ""
        for i in range(0, len(hexarray), 2):
            o += chr(16 * hexarray[i] + hexarray[i + 1])
        return o
```

Contoh:

```python
    > [1, 2, 3, 4, 5, ...]
    '11 23 45'
    > [0, 1, 2, 3, 4, 5, ...]
    '00 01 23 45'
    > [0, f, 1, c, b, 8, 10]
    '20 0f 1c b8'
    > [f, 1, c, b, 8, 10]
    '3f 1c b8'
```

Berikut adalah kode yang diperluas untuk mendapatkan node di Trie Merkle Patricia:

```python
    def get_helper(node_hash, path):
        if path == []:
            return node_hash
        if node_hash == "":
            return ""
        curnode = rlp.decode(node_hash if len(node_hash) < 32 else db.get(node_hash))
        if len(curnode) == 2:
            (k2, v2) = curnode
            k2 = compact_decode(k2)
            if k2 == path[: len(k2)]:
                return get(v2, path[len(k2) :])
            else:
                return ""
        elif len(curnode) == 17:
            return get_helper(curnode[path[0]], path[1:])

    def get(node_hash, path):
        path2 = []
        for i in range(len(path)):
            path2.push(int(ord(path[i]) / 16))
            path2.push(ord(path[i]) % 16)
        path2.push(16)
        return get_helper(node_hash, path2)
```

### Contoh Trie {#example-trie}

Misalkan kita menginginkan trie yang berisi empat pasangan jalur/nilai `('do', 'verb')`, `('dog', 'puppy')`, `('doge', 'coins')`, `('horse', 'stallion')`.

Pertama, kita mengonversi jalur dan nilai menjadi `bytes`. Di bawah ini, representasi byte aktual untuk _jalur_ dilambangkan dengan `<>`, meskipun _nilai_ masih ditampilkan sebagai string, dilambangkan dengan `''`, untuk pemahaman yang lebih mudah (mereka juga sebenarnya akan menjadi `bytes`):

```
    <64 6f> : 'verb'
    <64 6f 67> : 'puppy'
    <64 6f 67 65> : 'coins'
    <68 6f 72 73 65> : 'stallion'
```

Sekarang, kita membangun trie semacam itu dengan pasangan kunci/nilai berikut di DB yang mendasarinya:

```
    rootHash: [ <16>, hashA ]
    hashA:    [ <>, <>, <>, <>, hashB, <>, <>, <>, [ <20 6f 72 73 65>, 'stallion' ], <>, <>, <>, <>, <>, <>, <>, <> ]
    hashB:    [ <00 6f>, hashC ]
    hashC:    [ <>, <>, <>, <>, <>, <>, hashD, <>, <>, <>, <>, <>, <>, <>, <>, <>, 'verb' ]
    hashD:    [ <17>, [ <>, <>, <>, <>, <>, <>, [ <35>, 'coins' ], <>, <>, <>, <>, <>, <>, <>, <>, <>, 'puppy' ] ]
```

Ketika satu node direferensikan di dalam node lain, apa yang disertakan adalah `keccak256(rlp.encode(node))`, jika `len(rlp.encode(node)) >= 32` selain itu `node` di mana `rlp.encode` adalah fungsi pengodean [RLP](/developers/docs/data-structures-and-encoding/rlp).

Perhatikan bahwa saat memperbarui trie, seseorang perlu menyimpan pasangan kunci/nilai `(keccak256(x), x)` dalam tabel pencarian persisten _jika_ node yang baru dibuat memiliki panjang >= 32. Namun, jika node lebih pendek dari itu, seseorang tidak perlu menyimpan apa pun, karena fungsi f(x) = x dapat dibalik.

## Trie di Ethereum {#tries-in-ethereum}

Semua trie merkle di lapisan eksekusi Ethereum menggunakan Trie Merkle Patricia.

Dari sebuah header blok terdapat 3 akar dari 3 trie ini.

1.  stateRoot
2.  transactionsRoot
3.  receiptsRoot

### Trie Keadaan {#state-trie}

Terdapat satu trie keadaan global, dan ini diperbarui setiap kali klien memproses sebuah blok. Di dalamnya, `path` selalu: `keccak256(ethereumAddress)` dan `value` selalu: `rlp(ethereumAccount)`. Lebih spesifiknya, `account` Ethereum adalah array 4 item dari `[nonce,balance,storageRoot,codeHash]`. Pada titik ini, perlu dicatat bahwa `storageRoot` ini adalah akar dari trie patricia lainnya:

### Trie Penyimpanan {#storage-trie}

Trie penyimpanan adalah tempat _semua_ data kontrak berada. Terdapat trie penyimpanan terpisah untuk setiap akun. Untuk mengambil nilai pada posisi penyimpanan tertentu di alamat tertentu, alamat penyimpanan, posisi bilangan bulat dari data yang disimpan di penyimpanan, dan ID blok diperlukan. Ini kemudian dapat diteruskan sebagai argumen ke `eth_getStorageAt` yang didefinisikan dalam API JSON-RPC, mis., untuk mengambil data di slot penyimpanan 0 untuk alamat `0x295a70b2de5e3953354a6a8344e616ed314d7251`:

```bash
curl -X POST --data '{"jsonrpc":"2.0", "method": "eth_getStorageAt", "params": ["0x295a70b2de5e3953354a6a8344e616ed314d7251", "0x0", "latest"], "id": 1}' localhost:8545

{"jsonrpc":"2.0","id":1,"result":"0x00000000000000000000000000000000000000000000000000000000000004d2"}

```

Dua jenis "kunci" yang berbeda terlibat di sini, dan akan membantu jika kita membedakannya:

1. **Slot penyimpanan.** Ini adalah kunci 32-byte yang dibaca dan ditulis oleh kontrak dengan opcode `SLOAD` dan `SSTORE`, dan ini adalah apa yang diambil oleh `eth_getStorageAt` sebagai parameter keduanya. Protokol tidak peduli bagaimana sebuah kontrak memilih slotnya. Hal tersebut diputuskan oleh tata letak penyimpanan kompilator (lihat [tata letak Solidity dalam penyimpanan](https://docs.soliditylang.org/en/latest/internals/layout_in_storage.html)).
2. **Jalur di trie penyimpanan.** Seperti trie keadaan, trie penyimpanan tidak pernah menggunakan slot secara langsung sebagai jalurnya. Jalurnya selalu `keccak256(slot)`, dan nilai yang disimpan di sana adalah pengodean RLP dari nilai slot dengan angka nol di depan dihapus. Proses hash pada kunci menjaga jalur terdistribusi secara merata, sehingga tidak ada yang dapat membuat kunci yang membuat trie menjadi sangat dalam. Klien menerapkan hash ini sendiri, sehingga pemanggil `eth_getStorageAt` hanya perlu meneruskan slot tersebut.

Variabel state sederhana berada di slot yang ditetapkan oleh kompilator secara berurutan (`0`, `1`, ...), dengan tipe kecil terkadang dikemas bersama ke dalam satu slot, seperti pada contoh di atas. Nilai di dalam struktur dinamis perlu dihitung slotnya terlebih dahulu. Misalnya, Solidity menyimpan nilai untuk kunci `k` dari `mapping` yang dideklarasikan pada slot `p` di slot `keccak256(pad32(k) ++ pad32(p))`. Jika kontrak di `0x295a70b2de5e3953354a6a8344e616ed314d7251` mendeklarasikan `mapping(address => uint)` pada slot 1, slot yang menampung entri untuk kunci `0x391694e7e0b0cce554cb130d723a9d27458f9298` adalah:

```python
keccak256(decodeHex("000000000000000000000000391694e7e0b0cce554cb130d723a9d27458f9298" + "0000000000000000000000000000000000000000000000000000000000000001"))
```

Proses hash ini berasal dari tata letak penyimpanan Solidity (dihitung oleh kontrak saat runtime), bukan dari trie. Di konsol Geth, ini dapat dihitung sebagai berikut:

```
> var key = "000000000000000000000000391694e7e0b0cce554cb130d723a9d27458f9298" + "0000000000000000000000000000000000000000000000000000000000000001"
undefined
> web3.sha3(key, {"encoding": "hex"})
"0x6661e9d6d8b923d5bbaab1b96e1dd51ff6ea2a93520fdc9eb75d059238b8c5e9"
```

Jadi slot penyimpanannya adalah `0x6661e9d6d8b923d5bbaab1b96e1dd51ff6ea2a93520fdc9eb75d059238b8c5e9`, dan jalurnya di trie penyimpanan adalah `keccak256(0x6661e9d6d8b923d5bbaab1b96e1dd51ff6ea2a93520fdc9eb75d059238b8c5e9)`. Slot tersebut sekarang dapat diteruskan ke `eth_getStorageAt` seperti sebelumnya, dan klien menge-hash-nya untuk menemukan nilai di dalam trie:

```bash
curl -X POST --data '{"jsonrpc":"2.0", "method": "eth_getStorageAt", "params": ["0x295a70b2de5e3953354a6a8344e616ed314d7251", "0x6661e9d6d8b923d5bbaab1b96e1dd51ff6ea2a93520fdc9eb75d059238b8c5e9", "latest"], "id": 1}' localhost:8545

{"jsonrpc":"2.0","id":1,"result":"0x000000000000000000000000000000000000000000000000000000000000162e"}
```

Catatan: `storageRoot` untuk akun Ethereum kosong secara default jika itu bukan akun kontrak.

### Trie Transaksi {#transaction-trie}

Terdapat trie transaksi terpisah untuk setiap blok, yang sekali lagi menyimpan pasangan `(key, value)`. Jalur di sini adalah: `rlp(transactionIndex)` yang mewakili kunci yang sesuai dengan nilai yang ditentukan oleh:

```python
if legacyTx:
  value = rlp(tx)
else:
  value = TxType | encode(tx)
```

Informasi lebih lanjut tentang ini dapat ditemukan dalam dokumentasi [EIP-2718](https://eips.ethereum.org/EIPS/eip-2718).

### Trie Tanda Terima {#receipts-trie}

Setiap blok memiliki trie Tanda Terima sendiri. `path` di sini adalah: `rlp(transactionIndex)`. `transactionIndex` adalah indeksnya di dalam blok tempat ia disertakan. Trie tanda terima tidak pernah diperbarui. Mirip dengan trie Transaksi, terdapat tanda terima saat ini dan warisan. Untuk menanyakan tanda terima tertentu di trie Tanda Terima, indeks transaksi di bloknya, muatan tanda terima, dan tipe transaksi diperlukan. Tanda terima yang dikembalikan dapat berupa tipe `Receipt` yang didefinisikan sebagai penggabungan dari `TransactionType` dan `ReceiptPayload` atau dapat berupa tipe `LegacyReceipt` yang didefinisikan sebagai `rlp([status, cumulativeGasUsed, logsBloom, logs])`.

Informasi lebih lanjut tentang ini dapat ditemukan dalam dokumentasi [EIP-2718](https://eips.ethereum.org/EIPS/eip-2718).

## Bacaan Lebih Lanjut {#further-reading}

- [Trie Merkle Patricia yang Dimodifikasi — Bagaimana Ethereum menyimpan state](https://medium.com/codechain/modified-merkle-patricia-trie-how-ethereum-saves-a-state-e6d7555078dd)
- [Merkling di Ethereum](https://blog.ethereum.org/2015/11/15/merkling-in-ethereum)
- [Memahami trie Ethereum](https://easythereentropy.wordpress.com/2014/06/04/understanding-the-ethereum-trie/)

---
title: Transfer dan persetujuan token ERC-20 dari kontrak pintar Solidity
description: Bangun kontrak pintar DEX yang menangani transfer dan persetujuan token ERC-20 menggunakan Solidity.
author: "jdourlens"
tags: ["kontrak pintar", "token", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: Transfer ERC-20
lang: id
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

Pada tutorial sebelumnya kita telah mempelajari [anatomi token ERC-20 di Solidity](/developers/tutorials/erc20-annotated-code/) pada rantai blok Ethereum. Dalam artikel ini kita akan melihat bagaimana kita dapat menggunakan kontrak pintar untuk berinteraksi dengan token menggunakan bahasa Solidity.

Untuk kontrak pintar ini, kita akan membuat bursa terdesentralisasi (DEX) tiruan nyata di mana pengguna dapat memperdagangkan Ether untuk [token ERC-20](/developers/docs/standards/tokens/erc-20/) kita yang baru disebarkan.

Untuk tutorial ini kita akan menggunakan implementasi ERC-20 minimal sebagai dasar. DEX kita akan membuat instansiasi kontrak di dalam konstruktornya dan melakukan operasi:

- menukar token menjadi Ether
- menukar Ether menjadi token

Kita akan memulai kode bursa terdesentralisasi kita dengan menambahkan basis kode ERC20 sederhana kita:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {

    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function allowance(address owner, address spender) external view returns (uint256);

    function transfer(address recipient, uint256 amount) external returns (bool);
    function approve(address spender, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);


    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
}


contract ERC20Basic is IERC20 {

    string public constant name = "ERC20Basic";
    string public constant symbol = "ERC";
    uint8 public constant decimals = 18;


    mapping(address => uint256) balances;

    mapping(address => mapping (address => uint256)) allowed;

    uint256 totalSupply_ = 10 ether;


    constructor() {
        balances[msg.sender] = totalSupply_;
    }

    function totalSupply() public override view returns (uint256) {
        return totalSupply_;
    }

    function balanceOf(address tokenOwner) public override view returns (uint256) {
        return balances[tokenOwner];
    }

    function transfer(address receiver, uint256 numTokens) public override returns (bool) {
        require(numTokens <= balances[msg.sender]);
        balances[msg.sender] = balances[msg.sender]-numTokens;
        balances[receiver] = balances[receiver]+numTokens;
        emit Transfer(msg.sender, receiver, numTokens);
        return true;
    }

    function approve(address delegate, uint256 numTokens) public override returns (bool) {
        allowed[msg.sender][delegate] = numTokens;
        emit Approval(msg.sender, delegate, numTokens);
        return true;
    }

    function allowance(address owner, address delegate) public override view returns (uint) {
        return allowed[owner][delegate];
    }

    function transferFrom(address owner, address buyer, uint256 numTokens) public override returns (bool) {
        require(numTokens <= balances[owner]);
        require(numTokens <= allowed[owner][msg.sender]);

        balances[owner] = balances[owner]-numTokens;
        allowed[owner][msg.sender] = allowed[owner][msg.sender]-numTokens;
        balances[buyer] = balances[buyer]+numTokens;
        emit Transfer(owner, buyer, numTokens);
        return true;
    }
}


```

Kontrak pintar DEX baru kita akan menyebarkan ERC-20 dan mendapatkan semua pasokan:

```solidity
contract DEX {

    IERC20 public token;

    event Bought(uint256 amount);
    event Sold(uint256 amount);

    constructor() {
        token = new ERC20Basic();
    }

    function buy() payable public {
        // TODO
    }

    function sell(uint256 amount) public {
        // TODO
    }

}
```

Jadi sekarang kita memiliki DEX kita dan ia memiliki semua cadangan token yang tersedia. Kontrak tersebut memiliki dua fungsi:

- `buy`: Pengguna dapat mengirim Ether dan mendapatkan token sebagai gantinya
- `sell`: Pengguna dapat memutuskan untuk mengirim token untuk mendapatkan Ether kembali

## Fungsi buy (beli) {#the-buy-function}

Mari kita kodekan fungsi beli. Pertama-tama kita perlu memeriksa jumlah Ether yang terkandung dalam pesan dan memverifikasi bahwa kontrak memiliki cukup token dan bahwa pesan tersebut memiliki sejumlah Ether di dalamnya. Jika kontrak memiliki cukup token, ia akan mengirimkan sejumlah token kepada pengguna dan memancarkan kejadian `Bought`.

Perhatikan bahwa jika kita memanggil fungsi wajibkan jika terjadi kesalahan, Ether yang dikirim akan langsung dikembalikan dan diberikan kembali kepada pengguna.

Agar tetap sederhana, kita menukar 1 unit dasar token dengan 1 Wei. Karena token memiliki 18 desimal, seperti Ether, mengirim 1 Ether akan membeli tepat 1 token.

```solidity
function buy() payable public {
    uint256 amountTobuy = msg.value;
    uint256 dexBalance = token.balanceOf(address(this));
    require(amountTobuy > 0, "You need to send some ether");
    require(amountTobuy <= dexBalance, "Not enough tokens in the reserve");
    require(token.transfer(msg.sender, amountTobuy), "Token transfer failed");
    emit Bought(amountTobuy);
}
```

Jika pembelian berhasil, kita akan melihat dua kejadian dalam transaksi: `Transfer` token dan kejadian `Bought`.

![Dua kejadian dalam transaksi: Transfer dan Bought](./transfer-and-bought-events.png)

## Fungsi sell (jual) {#the-sell-function}

Fungsi yang bertanggung jawab untuk penjualan pertama-tama akan mewajibkan pengguna untuk menyetujui jumlah tersebut dengan memanggil fungsi menyetujui sebelumnya. Menyetujui transfer mewajibkan token ERC20Basic yang diinisiasi oleh DEX untuk dipanggil oleh pengguna. Hal ini dapat dicapai dengan terlebih dahulu memanggil fungsi `token()` dari kontrak DEX untuk mengambil alamat di mana DEX menyebarkan kontrak ERC20Basic yang disebut `token`. Kemudian kita memanggil fungsi `approve` miliknya. Setelah itu kita dapat memanggil fungsi `sell` dari DEX dan menukar kembali token kita dengan Ether.

Di Remix, salin alamat yang dikembalikan oleh `token()`, pilih `ERC20Basic` dalam daftar kontrak di panel Deploy & Run, tempelkan alamat ke **At Address** dan panggil `approve` dari sana. Dari baris perintah, Anda dapat melakukan hal yang sama dengan [Foundry](https://getfoundry.sh/introduction/installation): simpan kode lengkap di akhir tutorial ini sebagai `src/DEX.sol` dalam proyek baru (`forge init dex`), lalu mulai rantai pengembangan lokal di terminal terpisah:

```sh
anvil
```

Anvil mencetak daftar akun pengujian yang didanai dan kunci pribadinya. Gunakan dua di antaranya untuk menyebarkan DEX, membeli token, dan menyetujui DEX untuk membelanjakannya:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# menyebarkan DEX
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# salin alamat "Deployed to" dari output di atas
export DEX=<DEX contract address>

# panggil fungsi buy untuk menukar Ether dengan token
# 1ether adalah 10^18 Wei, jadi ini membeli 1 token penuh
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# dapatkan alamat penyebaran untuk token ERC20
# yang disebarkan selama pembuatan kontrak DEX
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# panggil fungsi approve dari token
# menyetujui alamat DEX sebagai pembelanja
# dan berapa banyak token Anda yang diizinkan untuk dibelanjakan
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

Kemudian ketika fungsi jual dipanggil, kita akan memeriksa apakah transfer dari alamat pemanggil ke alamat kontrak berhasil dan kemudian mengirimkan Ether kembali ke alamat pemanggil. Ether dikirim terakhir, setelah semua pemeriksaan dan perubahan state, mengikuti [pola checks-effects-interactions](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern). Kita mengirimkannya dengan `call` tingkat rendah dan memeriksa bahwa itu berhasil, karena `transfer` sudah usang di versi Solidity terbaru.

```solidity
function sell(uint256 amount) public {
    require(amount > 0, "You need to sell at least some tokens");
    uint256 allowance = token.allowance(msg.sender, address(this));
    require(allowance >= amount, "Check the token allowance");
    require(token.transferFrom(msg.sender, address(this), amount), "Token transfer failed");
    emit Sold(amount);
    (bool sent, ) = payable(msg.sender).call{value: amount}("");
    require(sent, "Failed to send ether");
}
```

Dengan Foundry, tukar kembali terlihat seperti ini:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# periksa saldo dari akun kedua
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

Jika semuanya berfungsi, Anda akan melihat 2 kejadian (sebuah `Transfer` dan `Sold`) dalam transaksi dan saldo token serta saldo Ether Anda diperbarui.

![Dua kejadian dalam transaksi: Transfer dan Sold](./transfer-and-sold-events.png)

<Divider />

Dari tutorial ini kita melihat cara memeriksa saldo dan jatah dari token ERC-20 dan juga cara memanggil `Transfer` dan `TransferFrom` dari kontrak pintar ERC20 menggunakan antarmuka.

Perhatikan bahwa DEX memeriksa `bool` yang dikembalikan oleh `transfer` dan `transferFrom`. Beberapa token dalam praktiknya tidak mengikuti standar secara persis dan tidak mengembalikan apa pun; ketika kontrak Anda harus bekerja dengan token ERC-20 arbitrer, gunakan pembungkus seperti [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) dari OpenZeppelin.

Setelah Anda melakukan transaksi, Anda dapat menggunakan Pustaka JavaScript seperti viem untuk [menunggu transaksi dimasukkan ke dalam blok](https://viem.sh/docs/actions/public/waitForTransactionReceipt) dan untuk [mendekode kejadian](https://viem.sh/docs/contract/parseEventLogs) yang dihasilkan oleh transfer token atau kejadian lainnya, selama Anda memiliki ABI. Lihat juga [mencatat data dari kontrak pintar dengan kejadian](/developers/tutorials/logging-events-smart-contracts/).

Berikut adalah kode lengkap untuk tutorial ini:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {

    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function allowance(address owner, address spender) external view returns (uint256);

    function transfer(address recipient, uint256 amount) external returns (bool);
    function approve(address spender, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);


    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
}


contract ERC20Basic is IERC20 {

    string public constant name = "ERC20Basic";
    string public constant symbol = "ERC";
    uint8 public constant decimals = 18;


    mapping(address => uint256) balances;

    mapping(address => mapping (address => uint256)) allowed;

    uint256 totalSupply_ = 10 ether;


    constructor() {
        balances[msg.sender] = totalSupply_;
    }

    function totalSupply() public override view returns (uint256) {
        return totalSupply_;
    }

    function balanceOf(address tokenOwner) public override view returns (uint256) {
        return balances[tokenOwner];
    }

    function transfer(address receiver, uint256 numTokens) public override returns (bool) {
        require(numTokens <= balances[msg.sender]);
        balances[msg.sender] = balances[msg.sender]-numTokens;
        balances[receiver] = balances[receiver]+numTokens;
        emit Transfer(msg.sender, receiver, numTokens);
        return true;
    }

    function approve(address delegate, uint256 numTokens) public override returns (bool) {
        allowed[msg.sender][delegate] = numTokens;
        emit Approval(msg.sender, delegate, numTokens);
        return true;
    }

    function allowance(address owner, address delegate) public override view returns (uint) {
        return allowed[owner][delegate];
    }

    function transferFrom(address owner, address buyer, uint256 numTokens) public override returns (bool) {
        require(numTokens <= balances[owner]);
        require(numTokens <= allowed[owner][msg.sender]);

        balances[owner] = balances[owner]-numTokens;
        allowed[owner][msg.sender] = allowed[owner][msg.sender]-numTokens;
        balances[buyer] = balances[buyer]+numTokens;
        emit Transfer(owner, buyer, numTokens);
        return true;
    }
}


contract DEX {

    event Bought(uint256 amount);
    event Sold(uint256 amount);


    IERC20 public token;

    constructor() {
        token = new ERC20Basic();
    }

    function buy() payable public {
        uint256 amountTobuy = msg.value;
        uint256 dexBalance = token.balanceOf(address(this));
        require(amountTobuy > 0, "You need to send some ether");
        require(amountTobuy <= dexBalance, "Not enough tokens in the reserve");
        require(token.transfer(msg.sender, amountTobuy), "Token transfer failed");
        emit Bought(amountTobuy);
    }

    function sell(uint256 amount) public {
        require(amount > 0, "You need to sell at least some tokens");
        uint256 allowance = token.allowance(msg.sender, address(this));
        require(allowance >= amount, "Check the token allowance");
        require(token.transferFrom(msg.sender, address(this), amount), "Token transfer failed");
        emit Sold(amount);
        (bool sent, ) = payable(msg.sender).call{value: amount}("");
        require(sent, "Failed to send ether");
    }

}
```

---
title: Cara melakukan mock pada smart contract Solidity untuk pengujian
description: Mengapa Anda harus melakukan mock pada kontrak Anda saat pengujian
author: Markus Waas
lang: id
tags: ["Solidity", "smart contract", "pengujian", "mocking"]
skill: intermediate
breadcrumb: Melakukan mock pada kontrak
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[Objek mock](https://wikipedia.org/wiki/Mock_object) adalah pola desain yang umum dalam pemrograman berorientasi objek. Berasal dari kata bahasa Prancis kuno 'mocquer' yang berarti 'mengolok-olok', kata ini berevolusi menjadi 'meniru sesuatu yang nyata' yang sebenarnya merupakan apa yang kita lakukan dalam pemrograman. Silakan mengolok-olok kontrak pintar Anda jika Anda mau, tetapi lakukan mock pada kontrak tersebut kapan pun Anda bisa. Hal ini akan membuat hidup Anda lebih mudah.

## Pengujian unit kontrak dengan mock {#unit-testing-contracts-with-mocks}

Melakukan mock pada sebuah kontrak pada dasarnya berarti membuat versi kedua dari kontrak tersebut yang berperilaku sangat mirip dengan aslinya, tetapi dengan cara yang dapat dengan mudah dikendalikan oleh pengembang. Anda sering kali berakhir dengan kontrak yang kompleks di mana Anda hanya ingin [melakukan pengujian unit pada bagian-bagian kecil dari kontrak](/developers/docs/smart-contracts/testing/). Masalahnya adalah bagaimana jika menguji bagian kecil ini memerlukan state kontrak yang sangat spesifik yang sulit untuk dicapai?

Anda dapat menulis logika penyiapan pengujian yang kompleks setiap kali yang membawa kontrak ke dalam state yang diperlukan atau Anda menulis sebuah mock. Melakukan mock pada sebuah kontrak itu mudah dengan pewarisan (inheritance). Cukup buat kontrak mock kedua yang mewarisi dari kontrak aslinya. Sekarang Anda dapat menimpa (override) fungsi-fungsi ke mock Anda. Mari kita lihat dengan sebuah contoh.

Contoh-contoh di bawah ini menggunakan [Foundry](https://www.getfoundry.sh/introduction/installation) dan OpenZeppelin Contracts 5.x. Untuk mengikutinya, buat sebuah proyek dan instal OpenZeppelin:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry mengambil pemetaan ulang impor `@openzeppelin/contracts/` dari Pustaka yang diinstal secara otomatis.

## Contoh: ERC-20 Privat {#example-private-erc20}

Kami menggunakan contoh kontrak ERC-20 yang memiliki waktu privat awal. Pemilik dapat mengelola pengguna privat dan hanya mereka yang akan diizinkan untuk menerima token pada awalnya. Setelah waktu tertentu berlalu, semua orang akan diizinkan untuk menggunakan token tersebut. Jika Anda penasaran, kami menimpa fungsi [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) dari OpenZeppelin Contracts 5.x, yang dilalui oleh setiap cetak, bakar, dan transfer.

Simpan ini sebagai `src/PrivateERC20.sol`:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract PrivateERC20 is ERC20, Ownable {
    mapping (address => bool) public isPrivateUser;
    uint256 private publicAfterTime;

    constructor(uint256 privateERC20timeInSec) ERC20("PrivateERC20", "PRIV") Ownable(msg.sender) {
        publicAfterTime = block.timestamp + privateERC20timeInSec;
    }

    function addUser(address user) external onlyOwner {
        isPrivateUser[user] = true;
    }

    function isPublic() public view returns (bool) {
        return block.timestamp >= publicAfterTime;
    }

    function _update(address from, address to, uint256 value) internal virtual override {
        require(_validRecipient(to), "PrivateERC20: invalid recipient");

        super._update(from, to, value);
    }

    function _validRecipient(address to) private view returns (bool) {
        if (isPublic()) {
            return true;
        }

        return isPrivateUser[to];
    }
}
```

Dan sekarang mari kita lakukan mock. Simpan ini sebagai `src/mocks/PrivateERC20Mock.sol`:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {PrivateERC20} from "../PrivateERC20.sol";

contract PrivateERC20Mock is PrivateERC20 {
    bool isPublicConfig;

    constructor() PrivateERC20(0) {}

    function setIsPublic(bool isPublic_) external {
        isPublicConfig = isPublic_;
    }

    function isPublic() public view returns (bool) {
        return isPublicConfig;
    }

    function mint(address to, uint256 amount) external {
        _mint(to, amount);
    }
}
```

Saat Anda menjalankan `forge build`, Anda akan mendapatkan pesan kesalahan berikut:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Sejak Solidity 0.6, Anda harus menambahkan kata kunci `virtual` untuk fungsi yang dapat ditimpa dan `override` untuk fungsi yang menimpa. Jadi mari kita tambahkan keduanya ke kedua fungsi `isPublic`:

```solidity
// Di PrivateERC20.sol
function isPublic() public view virtual returns (bool) {

// Di PrivateERC20Mock.sol
function isPublic() public view override returns (bool) {
```

Sekarang dalam pengujian unit Anda, Anda dapat menggunakan `PrivateERC20Mock` sebagai gantinya. Saat Anda ingin menguji perilaku selama waktu penggunaan privat, gunakan `setIsPublic(false)` dan demikian pula `setIsPublic(true)` untuk menguji waktu penggunaan publik. Mock ini juga memiliki fungsi `mint`, sehingga pengujian dapat membuat saldo tanpa penyiapan tambahan apa pun. Simpan ini sebagai `test/PrivateERC20.t.sol` dan jalankan `forge test`:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {PrivateERC20} from "../src/PrivateERC20.sol";
import {PrivateERC20Mock} from "../src/mocks/PrivateERC20Mock.sol";

contract PrivateERC20Test is Test {
    PrivateERC20Mock token;
    address alice = makeAddr("alice");

    function setUp() public {
        token = new PrivateERC20Mock();
    }

    function test_PrivatePhaseRejectsUnknownRecipient() public {
        token.setIsPublic(false);

        vm.expectRevert("PrivateERC20: invalid recipient");
        token.mint(alice, 1 ether);
    }

    function test_PrivatePhaseAcceptsPrivateUser() public {
        token.setIsPublic(false);
        token.addUser(alice);

        token.mint(alice, 1 ether);
        assertEq(token.balanceOf(alice), 1 ether);
    }

    function test_PublicPhaseAcceptsAnyRecipient() public {
        token.setIsPublic(true);

        token.mint(alice, 1 ether);
        assertEq(token.balanceOf(alice), 1 ether);
    }

    function test_BecomesPublicAfterTime() public {
        PrivateERC20 realToken = new PrivateERC20(1 days);
        assertFalse(realToken.isPublic());

        vm.warp(block.timestamp + 1 days);
        assertTrue(realToken.isPublic());
    }
}
```

Tentu saja dalam contoh kita, kita bisa saja mengubah waktu blok sebagai gantinya, seperti yang dilakukan pengujian terakhir dengan cheatcode [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) dari Foundry (di Hardhat, gunakan [pembantu jaringan `time`](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase)). Tetapi gagasan tentang mocking seharusnya sudah jelas sekarang dan Anda dapat membayangkan skenario di mana hal itu tidak semudah sekadar memajukan waktu.

## Melakukan mock pada banyak kontrak {#mocking-many-contracts}

Ini bisa menjadi berantakan jika Anda harus membuat kontrak lain untuk setiap mock. Jika ini mengganggu Anda, cheatcode [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) dan [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) dari Foundry memungkinkan Anda mengubah apa yang dikembalikan oleh sebuah kontrak secara langsung (on-the-fly), bahkan untuk alamat yang tidak memiliki kode sama sekali:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract MockCallTest is Test {
    function test_MockedBalance() public {
        address someToken = makeAddr("someToken");
        address alice = makeAddr("alice");

        vm.mockCall(
            someToken,
            abi.encodeCall(IERC20.balanceOf, (alice)),
            abi.encode(100 ether)
        );

        assertEq(IERC20(someToken).balanceOf(alice), 100 ether);
    }
}
```

Namun, ini hanya berfungsi untuk melakukan mock pada panggilan ke kontrak lain. `PrivateERC20` memanggil `isPublic()` secara internal, yang tidak pernah melalui panggilan eksternal, sehingga ini tidak akan berfungsi untuk contoh kita.

## Mocking bisa menjadi lebih kuat {#mocking-can-be-even-more-powerful}

Kekuatan mocking tidak berakhir di situ.

- Menambahkan fungsi: Tidak hanya menimpa fungsi tertentu yang berguna, tetapi juga sekadar menambahkan fungsi tambahan. Contoh yang baik untuk token adalah dengan memiliki fungsi `mint` tambahan untuk memungkinkan pengguna mana pun mendapatkan token baru secara gratis, seperti yang ada di `PrivateERC20Mock` di atas.
- Penggunaan di testnet: Saat Anda menyebarkan dan menguji kontrak Anda di testnet bersama dengan dapp Anda, pertimbangkan untuk menggunakan versi yang di-mock. Hindari menimpa fungsi kecuali Anda benar-benar harus melakukannya. Bagaimanapun juga, Anda ingin menguji logika yang sebenarnya. Tetapi menambahkan misalnya fungsi reset bisa berguna yang hanya mengatur ulang state kontrak ke awal, tidak diperlukan penyebaran baru. Jelas Anda tidak ingin memiliki itu di kontrak Mainnet.

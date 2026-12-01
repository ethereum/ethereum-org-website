---
title: "Test için Solidity akıllı sözleşmeleri nasıl mock'lanır"
description: "Test yaparken sözleşmelerinizle neden dalga geçmelisiniz"
author: Markus Waas
lang: tr
tags: ["Solidity", "akıllı sözleşmeler", "test etme", "mocking"]
skill: intermediate
breadcrumb: "Sözleşmeleri mock'lamak"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[Mock (taklit) nesneleri](https://wikipedia.org/wiki/Mock_object), nesne yönelimli programlamada yaygın bir tasarım desenidir. 'Dalga geçmek' anlamına gelen eski Fransızca 'mocquer' kelimesinden gelerek, aslında programlamada yaptığımız şey olan 'gerçek bir şeyi taklit etme' anlamını kazanmıştır. Lütfen sadece isterseniz akıllı sözleşmelerinizle dalga geçin, ancak yapabildiğiniz her zaman onları mock'layın (taklit edin). Bu, hayatınızı kolaylaştırır.

## Mock'lar ile sözleşmelerin birim testi {#unit-testing-contracts-with-mocks}

Bir sözleşmeyi mock'lamak (taklit etmek), temelde o sözleşmenin orijinaline çok benzer davranan, ancak geliştirici tarafından kolayca kontrol edilebilecek şekilde ikinci bir versiyonunu oluşturmak anlamına gelir. Genellikle, yalnızca [sözleşmenin küçük parçalarını birim testinden geçirmek](/developers/docs/smart-contracts/testing/) istediğiniz karmaşık sözleşmelerle karşılaşırsınız. Sorun şu ki, bu küçük parçayı test etmek, ulaşılması zor olan çok spesifik bir sözleşme durumu gerektiriyorsa ne olacak?

Sözleşmeyi istenen duruma getiren karmaşık test kurulum mantığını her seferinde yazabilirsiniz veya bir mock yazabilirsiniz. Kalıtım (inheritance) ile bir sözleşmeyi mock'lamak kolaydır. Orijinalinden miras alan ikinci bir mock sözleşmesi oluşturmanız yeterlidir. Artık mock'unuzdaki fonksiyonları geçersiz kılabilirsiniz (override). Bunu bir örnekle görelim.

Aşağıdaki örnekler [Foundry](https://www.getfoundry.sh/introduction/installation) ve OpenZeppelin Contracts 5.x kullanmaktadır. Takip etmek için bir proje oluşturun ve OpenZeppelin'i kurun:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry, kurulan kütüphaneden `@openzeppelin/contracts/` içe aktarma yeniden eşlemesini (import remapping) otomatik olarak algılar.

## Örnek: Özel ERC20 {#example-private-erc20}

Başlangıçta özel bir süresi olan örnek bir ERC-20 sözleşmesi kullanıyoruz. Sahibi (owner) özel kullanıcıları yönetebilir ve başlangıçta yalnızca bu kullanıcıların token almasına izin verilir. Belirli bir süre geçtikten sonra, herkesin token'ları kullanmasına izin verilecektir. Merak ediyorsanız, her basma, yakım ve transfer işleminin üzerinden geçtiği OpenZeppelin Contracts 5.x'in [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) fonksiyonunu geçersiz kılıyoruz.

Bunu `src/PrivateERC20.sol` olarak kaydedin:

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

Ve şimdi onu mock'layalım. Bunu `src/mocks/PrivateERC20Mock.sol` olarak kaydedin:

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

`forge build` komutunu çalıştırdığınızda, aşağıdaki hata mesajlarını alacaksınız:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Solidity 0.6'dan beri, geçersiz kılınabilen fonksiyonlar için `virtual` anahtar kelimesini ve geçersiz kılan fonksiyon için `override` anahtar kelimesini eklemeniz gerekir. O halde bunları her iki `isPublic` fonksiyonuna da ekleyelim:

```solidity
// PrivateERC20.sol içinde
function isPublic() public view virtual returns (bool) {

// PrivateERC20Mock.sol içinde
function isPublic() public view override returns (bool) {
```

Artık birim testlerinizde bunun yerine `PrivateERC20Mock` kullanabilirsiniz. Özel kullanım süresi sırasındaki davranışı test etmek istediğinizde `setIsPublic(false)` ve benzer şekilde genel kullanım süresini test etmek için `setIsPublic(true)` kullanın. Mock ayrıca bir `mint` fonksiyonuna sahiptir, böylece testler herhangi bir ekstra kurulum olmadan bakiyeler oluşturabilir. Bunu `test/PrivateERC20.t.sol` olarak kaydedin ve `forge test` komutunu çalıştırın:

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

Elbette örneğimizde, son testin Foundry'nin [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) hile koduyla (cheatcode) yaptığı gibi, bunun yerine sadece blok süresini değiştirebilirdik (Hardhat'te, [`time` ağ yardımcılarını](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase) kullanın). Ancak mock'lama fikri artık netleşmiş olmalı ve sadece zamanı ileri almak kadar kolay olmadığı senaryoları hayal edebilirsiniz.

## Birçok sözleşmeyi mock'lamak {#mocking-many-contracts}

Her bir mock için başka bir sözleşme oluşturmanız gerekirse işler karışabilir. Bu sizi rahatsız ediyorsa, Foundry'nin [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) ve [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) hile kodları, hiç kodu olmayan bir adres için bile bir sözleşmenin ne döndüreceğini anında değiştirmenize olanak tanır:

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

Ancak bu, yalnızca başka bir sözleşmeye yapılan çağrıları mock'lamak için çalışır. `PrivateERC20`, hiçbir zaman harici bir çağrıdan geçmeyen `isPublic()` fonksiyonunu dahili olarak çağırır, bu nedenle örneğimiz için işe yaramaz.

## Mock'lama çok daha güçlü olabilir {#mocking-can-be-even-more-powerful}

Mock'lamanın güçleri bununla bitmiyor.

- Fonksiyon ekleme: Sadece belirli bir fonksiyonu geçersiz kılmak değil, aynı zamanda ek fonksiyonlar eklemek de faydalıdır. Token'lar için iyi bir örnek, yukarıdaki `PrivateERC20Mock` içindeki gibi, herhangi bir kullanıcının ücretsiz olarak yeni token'lar almasına izin veren ek bir `mint` fonksiyonuna sahip olmaktır.
- Test ağlarında kullanım: Sözleşmelerinizi dapp'inizle birlikte test ağlarında dağıtıp test ederken, mock'lanmış bir versiyon kullanmayı düşünün. Gerçekten zorunda kalmadıkça fonksiyonları geçersiz kılmaktan kaçının. Sonuçta gerçek mantığı test etmek istersiniz. Ancak örneğin, yeni bir dağıtım gerektirmeden sözleşme durumunu başlangıca sıfırlayan bir sıfırlama fonksiyonu eklemek faydalı olabilir. Açıkçası bunu bir Ana Ağ sözleşmesinde bulundurmak istemezsiniz.

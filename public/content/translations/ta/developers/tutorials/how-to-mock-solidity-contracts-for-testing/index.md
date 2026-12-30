---
title: "சோதனைக்காக Solidity ஸ்மார்ட் ஒப்பந்தங்களை எப்படி மாக் (mock) செய்வது"
description: "சோதனை செய்யும் போது உங்கள் ஒப்பந்தங்களை ஏன் மாக் (mock) செய்ய வேண்டும்"
author: "மார்கஸ் வாஸ்"
lang: ta
tags: ["Solidity", "ஸ்மார்ட் ஒப்பந்தங்கள்", "சோதனை", "மாக்கிங்"]
skill: intermediate
breadcrumb: "ஒப்பந்தங்களை மாக் செய்தல்"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[மாக் ஆப்ஜெக்ட்கள் (Mock objects)](https://wikipedia.org/wiki/Mock_object) என்பது ஆப்ஜெக்ட்-ஓரியண்டட் நிரலாக்கத்தில் (object-oriented programming) ஒரு பொதுவான வடிவமைப்பு முறையாகும். 'கேலி செய்வது' என்ற பொருளைக் கொண்ட 'mocquer' என்ற பழைய பிரெஞ்சு வார்த்தையிலிருந்து வந்து, இது 'உண்மையான ஒன்றைப் பின்பற்றுவது' என்று உருவானது, இதுவே நாம் நிரலாக்கத்தில் செய்கிறோம். நீங்கள் விரும்பினால் மட்டுமே உங்கள் ஸ்மார்ட் ஒப்பந்தங்களை கேலி செய்யுங்கள், ஆனால் உங்களால் முடிந்த போதெல்லாம் அவற்றை மாக் (mock) செய்யுங்கள். இது உங்கள் வாழ்க்கையை எளிதாக்குகிறது.

## மாக் (mock) மூலம் ஒப்பந்தங்களை யூனிட்-சோதனை செய்தல் {#unit-testing-contracts-with-mocks}

ஒரு ஒப்பந்தத்தை மாக் (mock) செய்வது என்பது அடிப்படையில் அந்த ஒப்பந்தத்தின் இரண்டாவது பதிப்பை உருவாக்குவதாகும், இது அசல் ஒப்பந்தத்தைப் போலவே செயல்படும், ஆனால் டெவலப்பரால் எளிதாகக் கட்டுப்படுத்தக்கூடிய வகையில் இருக்கும். நீங்கள் அடிக்கடி சிக்கலான ஒப்பந்தங்களை உருவாக்குவீர்கள், அங்கு நீங்கள் [ஒப்பந்தத்தின் சிறிய பகுதிகளை மட்டுமே யூனிட்-சோதனை செய்ய](/developers/docs/smart-contracts/testing/) விரும்புவீர்கள். பிரச்சனை என்னவென்றால், இந்த சிறிய பகுதியைச் சோதனை செய்வதற்கு, அடைவதற்கு கடினமான ஒரு குறிப்பிட்ட ஒப்பந்த நிலை (state) தேவைப்பட்டால் என்ன செய்வது?

ஒப்பந்தத்தை தேவையான நிலைக்குக் கொண்டுவரும் சிக்கலான சோதனை அமைப்பு தர்க்கத்தை (test setup logic) நீங்கள் ஒவ்வொரு முறையும் எழுதலாம் அல்லது நீங்கள் ஒரு மாக் (mock) எழுதலாம். இன்ஹெரிட்டன்ஸ் (inheritance) மூலம் ஒரு ஒப்பந்தத்தை மாக் (mock) செய்வது எளிது. அசல் ஒப்பந்தத்திலிருந்து இன்ஹெரிட் (inherit) செய்யும் இரண்டாவது மாக் ஒப்பந்தத்தை உருவாக்கவும். இப்போது நீங்கள் உங்கள் மாக்கில் (mock) செயல்பாடுகளை ஓவர்ரைடு (override) செய்யலாம். இதை ஒரு உதாரணத்துடன் பார்ப்போம்.

கீழே உள்ள உதாரணங்கள் [Foundry](https://www.getfoundry.sh/introduction/installation) மற்றும் OpenZeppelin Contracts 5.x ஐப் பயன்படுத்துகின்றன. இதைப் பின்பற்ற, ஒரு திட்டத்தை உருவாக்கி OpenZeppelin ஐ நிறுவவும்:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

நிறுவப்பட்ட நிரலகத்திலிருந்து `@openzeppelin/contracts/` இறக்குமதி ரீமேப்பிங்கை (import remapping) Foundry தானாகவே எடுத்துக்கொள்கிறது.

## உதாரணம்: தனிப்பட்ட ERC-20 {#example-private-erc20}

ஆரம்பத்தில் ஒரு தனிப்பட்ட நேரத்தைக் (private time) கொண்ட ஒரு உதாரண ERC-20 ஒப்பந்தத்தை நாங்கள் பயன்படுத்துகிறோம். உரிமையாளர் தனிப்பட்ட பயனர்களை நிர்வகிக்க முடியும் மற்றும் ஆரம்பத்தில் அவர்கள் மட்டுமே டோக்கன்களைப் பெற அனுமதிக்கப்படுவார்கள். ஒரு குறிப்பிட்ட நேரம் கடந்தவுடன், அனைவரும் டோக்கன்களைப் பயன்படுத்த அனுமதிக்கப்படுவார்கள். நீங்கள் ஆர்வமாக இருந்தால், OpenZeppelin Contracts 5.x இன் [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) செயல்பாட்டை நாங்கள் ஓவர்ரைடு (override) செய்கிறோம், இதன் மூலமாகவே ஒவ்வொரு அச்சிடு (mint), எரி (burn) மற்றும் பரிமாற்றம் (transfer) ஆகியவை செல்கின்றன.

இதை `src/PrivateERC20.sol` எனச் சேமிக்கவும்:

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

இப்போது அதை மாக் (mock) செய்வோம். இதை `src/mocks/PrivateERC20Mock.sol` எனச் சேமிக்கவும்:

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

நீங்கள் `forge build` ஐ இயக்கும்போது, பின்வரும் பிழைச் செய்திகளைப் பெறுவீர்கள்:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Solidity 0.6 முதல், ஓவர்ரைடு (override) செய்யக்கூடிய செயல்பாடுகளுக்கு `virtual` முக்கியச் சொல்லையும், ஓவர்ரைடு செய்யும் செயல்பாட்டிற்கு `override` முக்கியச் சொல்லையும் நீங்கள் சேர்க்க வேண்டும். எனவே அவற்றை இரண்டு `isPublic` செயல்பாடுகளிலும் சேர்ப்போம்:

```solidity
// PrivateERC20.sol இல்
function isPublic() public view virtual returns (bool) {

// PrivateERC20Mock.sol இல்
function isPublic() public view override returns (bool) {
```

இப்போது உங்கள் யூனிட் சோதனைகளில், அதற்குப் பதிலாக `PrivateERC20Mock` ஐப் பயன்படுத்தலாம். தனிப்பட்ட பயன்பாட்டு நேரத்தின் போது நடத்தையைச் சோதனை செய்ய விரும்பினால், `setIsPublic(false)` ஐப் பயன்படுத்தவும், அதேபோல பொதுப் பயன்பாட்டு நேரத்தைச் சோதனை செய்ய `setIsPublic(true)` ஐப் பயன்படுத்தவும். மாக்கில் (mock) `mint` செயல்பாடும் உள்ளது, எனவே சோதனைகள் எந்த கூடுதல் அமைப்பும் இல்லாமல் இருப்புகளை (balances) உருவாக்க முடியும். இதை `test/PrivateERC20.t.sol` எனச் சேமித்து `forge test` ஐ இயக்கவும்:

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

நிச்சயமாக எங்கள் உதாரணத்தில், Foundry இன் [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) சீட்கோட் (cheatcode) மூலம் கடைசி சோதனை செய்வது போல, அதற்குப் பதிலாக தொகுதி நேரத்தை (block time) நாம் மாற்றலாம் (Hardhat இல், [`time` பிணையம் உதவியாளர்களைப் (network helpers)](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase) பயன்படுத்தவும்). ஆனால் மாக் (mock) செய்யும் யோசனை இப்போது தெளிவாக இருக்க வேண்டும், மேலும் நேரத்தை வெறுமனே முன்னோக்கி நகர்த்துவது போல எளிதாக இல்லாத காட்சிகளை நீங்கள் கற்பனை செய்து பார்க்கலாம்.

## பல ஒப்பந்தங்களை மாக் (mock) செய்தல் {#mocking-many-contracts}

ஒவ்வொரு மாக்கிற்கும் (mock) நீங்கள் மற்றொரு ஒப்பந்தத்தை உருவாக்க வேண்டியிருந்தால் அது குழப்பமாக மாறலாம். இது உங்களுக்குச் சிரமமாக இருந்தால், Foundry இன் [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) மற்றும் [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) சீட்கோட்கள் (cheatcodes), எந்தவொரு குறியீடும் இல்லாத ஒரு முகவரிக்குக் கூட, ஒரு ஒப்பந்தம் எதைத் திருப்பித் தருகிறது என்பதை உடனடியாக மாற்ற உங்களை அனுமதிக்கின்றன:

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

இருப்பினும், இது மற்றொரு ஒப்பந்தத்திற்கான அழைப்புகளை மாக் (mock) செய்வதற்கு மட்டுமே வேலை செய்யும். `PrivateERC20` ஆனது `isPublic()` ஐ உள்நாட்டில் அழைக்கிறது, இது ஒருபோதும் வெளிப்புற அழைப்பின் மூலம் செல்லாது, எனவே இது எங்கள் உதாரணத்திற்கு வேலை செய்யாது.

## மாக்கிங் (mocking) இன்னும் சக்திவாய்ந்ததாக இருக்கலாம் {#mocking-can-be-even-more-powerful}

மாக்கிங்கின் (mocking) சக்திகள் அத்துடன் முடிந்துவிடுவதில்லை.

- செயல்பாடுகளைச் சேர்த்தல்: ஒரு குறிப்பிட்ட செயல்பாட்டை ஓவர்ரைடு (override) செய்வது மட்டுமல்லாமல், கூடுதல் செயல்பாடுகளைச் சேர்ப்பதும் பயனுள்ளதாக இருக்கும். டோக்கன்களுக்கான ஒரு நல்ல உதாரணம், மேலே உள்ள `PrivateERC20Mock` இல் உள்ளதைப் போல, எந்தவொரு பயனரும் புதிய டோக்கன்களை இலவசமாகப் பெற அனுமதிக்கும் கூடுதல் `mint` செயல்பாட்டைக் கொண்டிருப்பதாகும்.
- சோதனை வலைப்பின்னல்களில் (testnets) பயன்பாடு: உங்கள் dapp உடன் சோதனை வலைப்பின்னல்களில் உங்கள் ஒப்பந்தங்களை நிலைநிறுத்திச் சோதனை செய்யும்போது, மாக் (mock) செய்யப்பட்ட பதிப்பைப் பயன்படுத்துவதைக் கருத்தில் கொள்ளுங்கள். உங்களுக்கு உண்மையிலேயே தேவைப்படாவிட்டால் செயல்பாடுகளை ஓவர்ரைடு (override) செய்வதைத் தவிர்க்கவும். எல்லாவற்றிற்கும் மேலாக நீங்கள் உண்மையான தர்க்கத்தைச் சோதனை செய்ய விரும்புகிறீர்கள். ஆனால் உதாரணமாக ஒரு ரீசெட் (reset) செயல்பாட்டைச் சேர்ப்பது பயனுள்ளதாக இருக்கும், இது ஒப்பந்த நிலையை (state) ஆரம்பத்திற்கு மீட்டமைக்கிறது, புதிய நிலைநிறுத்தம் (deployment) தேவையில்லை. வெளிப்படையாக நீங்கள் அதை ஒரு முதன்மை வலைப்பின்னல் (Mainnet) ஒப்பந்தத்தில் வைத்திருக்க விரும்ப மாட்டீர்கள்.

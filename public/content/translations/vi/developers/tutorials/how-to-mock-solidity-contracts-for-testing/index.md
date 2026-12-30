---
title: "Cách mock (giả lập) hợp đồng thông minh Solidity để thử nghiệm"
description: "Tại sao bạn nên \"trêu đùa\" (mock) các hợp đồng của mình khi thử nghiệm"
author: Markus Waas
lang: vi
tags:
  - solidity
  - hợp đồng thông minh
  - thử nghiệm
  - mocking
skill: intermediate
breadcrumb: "Mock hợp đồng"
published: 2020-05-02
source: soliditydeveloper.com
sourceUrl: https://soliditydeveloper.com/mocking-contracts
---

[Đối tượng mock (giả lập)](https://wikipedia.org/wiki/Mock_object) là một mẫu thiết kế phổ biến trong lập trình hướng đối tượng. Bắt nguồn từ từ 'mocquer' trong tiếng Pháp cổ với ý nghĩa 'trêu đùa', nó đã phát triển thành 'bắt chước một thứ gì đó có thật', và đây chính xác là những gì chúng ta đang làm trong lập trình. Bạn chỉ nên "trêu đùa" các hợp đồng thông minh của mình nếu muốn, nhưng hãy mock chúng bất cứ khi nào có thể. Điều đó sẽ giúp cuộc sống của bạn dễ dàng hơn.

## Thử nghiệm đơn vị (unit-test) các hợp đồng với mock {#unit-testing-contracts-with-mocks}

Mock (giả lập) một hợp đồng về cơ bản có nghĩa là tạo ra một phiên bản thứ hai của hợp đồng đó, hoạt động rất giống với bản gốc, nhưng theo cách mà nhà phát triển có thể dễ dàng kiểm soát. Bạn thường gặp phải các hợp đồng phức tạp mà bạn chỉ muốn [thử nghiệm đơn vị các phần nhỏ của hợp đồng](/developers/docs/smart-contracts/testing/). Vấn đề là điều gì sẽ xảy ra nếu việc thử nghiệm phần nhỏ này yêu cầu một trạng thái hợp đồng rất cụ thể mà khó có thể đạt được?

Bạn có thể viết logic thiết lập thử nghiệm phức tạp mỗi lần để đưa hợp đồng vào trạng thái được yêu cầu hoặc bạn viết một mock. Việc mock một hợp đồng rất dễ dàng với tính kế thừa. Chỉ cần tạo một hợp đồng mock thứ hai kế thừa từ hợp đồng gốc. Bây giờ bạn có thể ghi đè (override) các hàm cho mock của mình. Hãy cùng xem một ví dụ.

Các ví dụ bên dưới sử dụng [Foundry](https://www.getfoundry.sh/introduction/installation) và OpenZeppelin Contracts 5.x. Để làm theo, hãy tạo một dự án và cài đặt OpenZeppelin:

```sh
forge init private-erc20
cd private-erc20
forge install OpenZeppelin/openzeppelin-contracts
```

Foundry tự động nhận diện việc ánh xạ lại (remapping) import `@openzeppelin/contracts/` từ thư viện đã cài đặt.

## Ví dụ: ERC20 riêng tư {#example-private-erc20}

Chúng tôi sử dụng một hợp đồng ERC-20 ví dụ có thời gian riêng tư ban đầu. Chủ sở hữu có thể quản lý người dùng riêng tư và chỉ những người đó mới được phép nhận token lúc ban đầu. Khi một khoảng thời gian nhất định trôi qua, mọi người sẽ được phép sử dụng token. Nếu bạn tò mò, chúng tôi đang ghi đè hàm [`_update`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-_update-address-address-uint256-) của OpenZeppelin Contracts 5.x, hàm mà mọi thao tác đúc, đốt và chuyển đều đi qua.

Lưu tệp này dưới dạng `src/PrivateERC20.sol`:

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

Và bây giờ hãy mock nó. Lưu tệp này dưới dạng `src/mocks/PrivateERC20Mock.sol`:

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

Khi bạn chạy `forge build`, bạn sẽ nhận được các thông báo lỗi sau:

- `Error (9456): Overriding function is missing "override" specifier.`
- `Error (4334): Trying to override non-virtual function. Did you forget to add "virtual"?`

Kể từ Solidity 0.6, bạn phải thêm từ khóa `virtual` cho các hàm có thể bị ghi đè và `override` cho hàm ghi đè. Vì vậy, hãy thêm chúng vào cả hai hàm `isPublic`:

```solidity
// Trong PrivateERC20.sol
function isPublic() public view virtual returns (bool) {

// Trong PrivateERC20Mock.sol
function isPublic() public view override returns (bool) {
```

Bây giờ trong các thử nghiệm đơn vị của bạn, bạn có thể sử dụng `PrivateERC20Mock` để thay thế. Khi bạn muốn thử nghiệm hành vi trong thời gian sử dụng riêng tư, hãy sử dụng `setIsPublic(false)` và tương tự `setIsPublic(true)` để thử nghiệm thời gian sử dụng công khai. Mock cũng có một hàm `mint`, vì vậy các thử nghiệm có thể tạo số dư mà không cần bất kỳ thiết lập bổ sung nào. Lưu tệp này dưới dạng `test/PrivateERC20.t.sol` và chạy `forge test`:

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

Tất nhiên trong ví dụ của chúng tôi, thay vào đó chúng tôi có thể chỉ cần thay đổi thời gian tạo khối, như thử nghiệm cuối cùng thực hiện với cheatcode [`vm.warp`](https://www.getfoundry.sh/reference/cheatcodes/warp) của Foundry (trong Hardhat, hãy sử dụng [các trình trợ giúp mạng lưới `time`](https://hardhat.org/docs/plugins/hardhat-network-helpers#increase)). Nhưng ý tưởng về mocking bây giờ đã rõ ràng và bạn có thể tưởng tượng các kịch bản mà nó không dễ dàng như việc chỉ đơn giản là tăng thời gian.

## Mock nhiều hợp đồng {#mocking-many-contracts}

Mọi thứ có thể trở nên lộn xộn nếu bạn phải tạo một hợp đồng khác cho mỗi mock. Nếu điều này làm phiền bạn, các cheatcode [`vm.mockCall`](https://www.getfoundry.sh/reference/cheatcodes/mock-call) và [`vm.mockCallRevert`](https://www.getfoundry.sh/reference/cheatcodes/mock-call-revert) của Foundry cho phép bạn thay đổi những gì một hợp đồng trả về một cách nhanh chóng, ngay cả đối với một địa chỉ hoàn toàn không có mã:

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

Tuy nhiên, nó chỉ hoạt động để mock các lệnh gọi đến một hợp đồng khác. `PrivateERC20` gọi `isPublic()` trong nội bộ, điều này không bao giờ đi qua một lệnh gọi bên ngoài, vì vậy nó sẽ không hoạt động cho ví dụ của chúng tôi.

## Mocking thậm chí có thể mạnh mẽ hơn nữa {#mocking-can-be-even-more-powerful}

Sức mạnh của mocking không dừng lại ở đó.

- Thêm các hàm: Không chỉ việc ghi đè một hàm cụ thể là hữu ích, mà việc thêm các hàm bổ sung cũng vậy. Một ví dụ điển hình cho token là chỉ cần có thêm một hàm `mint` để cho phép bất kỳ người dùng nào nhận token mới miễn phí, giống như hàm trong `PrivateERC20Mock` ở trên.
- Sử dụng trên các testnet: Khi bạn triển khai và thử nghiệm các hợp đồng của mình trên các testnet cùng với dapp của bạn, hãy cân nhắc sử dụng một phiên bản mock. Tránh ghi đè các hàm trừ khi bạn thực sự phải làm vậy. Rốt cuộc thì bạn muốn thử nghiệm logic thực tế. Nhưng ví dụ như việc thêm một hàm reset có thể hữu ích, nó chỉ đơn giản là đặt lại trạng thái hợp đồng về ban đầu, không yêu cầu việc triển khai mới. Rõ ràng là bạn sẽ không muốn có điều đó trong một hợp đồng trên Mạng chính.

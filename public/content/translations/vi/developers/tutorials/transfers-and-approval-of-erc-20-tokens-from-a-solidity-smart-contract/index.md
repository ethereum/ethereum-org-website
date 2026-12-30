---
title: "Chuyển và chấp thuận token ERC-20 từ một hợp đồng thông minh Solidity"
description: "Xây dựng một hợp đồng thông minh DEX xử lý việc chuyển và chấp thuận token ERC-20 bằng Solidity."
author: "jdourlens"
tags: ["hợp đồng thông minh", "token", "Solidity", "erc-20"]
skill: intermediate
breadcrumb: "Chuyển ERC-20"
lang: vi
published: 2020-04-07
address: "0x19dE91Af973F404EDF5B4c093983a7c6E3EC8ccE"
---

Trong hướng dẫn trước, chúng ta đã nghiên cứu [cấu trúc của một token ERC-20 trong Solidity](/developers/tutorials/erc20-annotated-code/) trên Chuỗi khối Ethereum. Trong bài viết này, chúng ta sẽ xem cách có thể sử dụng một hợp đồng thông minh để tương tác với một token bằng ngôn ngữ Solidity.

Đối với hợp đồng thông minh này, chúng ta sẽ tạo một sàn giao dịch phi tập trung (DEX) mô phỏng thực tế, nơi người dùng có thể giao dịch ether lấy [token ERC-20](/developers/docs/standards/tokens/erc-20/) mới được triển khai của chúng ta.

Đối với hướng dẫn này, chúng ta sẽ sử dụng một bản triển khai ERC-20 tối giản làm cơ sở. DEX của chúng ta sẽ khởi tạo một phiên bản của hợp đồng trong hàm khởi tạo của nó và thực hiện các hoạt động:

- hoán đổi token lấy ether
- hoán đổi ether lấy token

Chúng ta sẽ bắt đầu mã sàn giao dịch phi tập trung của mình bằng cách thêm cơ sở mã ERC20 đơn giản:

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

Hợp đồng thông minh DEX mới của chúng ta sẽ triển khai ERC-20 và nhận toàn bộ nguồn cung:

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

Vì vậy, bây giờ chúng ta đã có DEX và nó có sẵn toàn bộ dự trữ token. Hợp đồng có hai hàm:

- `buy`: Người dùng có thể gửi ether và nhận lại token
- `sell`: Người dùng có thể quyết định gửi token để nhận lại ether

## Hàm mua (buy) {#the-buy-function}

Hãy lập trình hàm mua. Trước tiên, chúng ta sẽ cần kiểm tra số lượng ether mà thông điệp chứa và xác minh rằng hợp đồng sở hữu đủ token và thông điệp có chứa một lượng ether. Nếu hợp đồng sở hữu đủ token, nó sẽ gửi số lượng token cho người dùng và phát ra sự kiện `Bought`.

Lưu ý rằng nếu chúng ta gọi hàm require trong trường hợp có lỗi, ether đã gửi sẽ trực tiếp bị hoàn nguyên và trả lại cho người dùng.

Để giữ cho mọi thứ đơn giản, chúng ta hoán đổi 1 đơn vị cơ sở của token lấy 1 Wei. Vì token có 18 chữ số thập phân, giống như ether, việc gửi 1 ether sẽ mua được chính xác 1 token.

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

Trong trường hợp mua thành công, chúng ta sẽ thấy hai sự kiện trong giao dịch: Sự kiện `Transfer` của token và sự kiện `Bought`.

![Hai sự kiện trong giao dịch: Transfer và Bought](./transfer-and-bought-events.png)

## Hàm bán (sell) {#the-sell-function}

Hàm chịu trách nhiệm bán trước tiên sẽ yêu cầu người dùng đã chấp thuận số lượng bằng cách gọi hàm approve từ trước. Việc chấp thuận chuyển yêu cầu token ERC20Basic được khởi tạo bởi DEX phải được người dùng gọi. Điều này có thể đạt được bằng cách trước tiên gọi hàm `token()` của hợp đồng DEX để lấy địa chỉ nơi DEX đã triển khai hợp đồng ERC20Basic có tên là `token`. Sau đó, chúng ta gọi hàm `approve` của nó. Tiếp theo, chúng ta có thể gọi hàm `sell` của DEX và hoán đổi token của chúng ta trở lại thành ether.

Trong Remix, sao chép địa chỉ được trả về bởi `token()`, chọn `ERC20Basic` trong danh sách hợp đồng của bảng Deploy & Run, dán địa chỉ vào **At Address** và gọi `approve` từ đó. Từ dòng lệnh, bạn có thể làm điều tương tự với [Foundry](https://getfoundry.sh/introduction/installation): lưu toàn bộ mã ở cuối hướng dẫn này dưới dạng `src/DEX.sol` trong một dự án mới (`forge init dex`), sau đó bắt đầu một Chuỗi phát triển cục bộ trong một terminal riêng biệt:

```sh
anvil
```

Anvil in ra một danh sách các tài khoản thử nghiệm đã được cấp vốn và khóa riêng tư của chúng. Sử dụng hai trong số đó để triển khai DEX, mua token và chấp thuận cho DEX chi tiêu chúng:

```sh
export RPC_URL=http://127.0.0.1:8545
export ACCOUNT1_KEY=<private key (0) printed by anvil>
export ACCOUNT2_KEY=<private key (1) printed by anvil>

# triển khai DEX
forge create src/DEX.sol:DEX --rpc-url $RPC_URL --private-key $ACCOUNT1_KEY --broadcast

# sao chép Địa chỉ "Deployed to" từ đầu ra bên trên
export DEX=<DEX contract address>

# gọi hàm buy để hoán đổi ether lấy token
# 1ether bằng 10^18 Wei, vì vậy lệnh này mua trọn 1 token
cast send $DEX "buy()" --value 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# lấy Địa chỉ triển khai cho token ERC-20
# đã được triển khai trong quá trình tạo hợp đồng DEX
export TOKEN=$(cast call $DEX "token()(address)" --rpc-url $RPC_URL)

# gọi hàm approve của token
# chấp thuận Địa chỉ dex làm người chi tiêu
# và số lượng token của bạn mà nó được phép chi tiêu
cast send $TOKEN "approve(address,uint256)" $DEX 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY
```

Sau đó, khi hàm bán được gọi, chúng ta sẽ kiểm tra xem việc chuyển từ địa chỉ người gọi đến địa chỉ hợp đồng có thành công hay không và sau đó gửi ether trở lại địa chỉ người gọi. Ether được gửi cuối cùng, sau tất cả các kiểm tra và thay đổi trạng thái, tuân theo [mẫu checks-effects-interactions](https://docs.soliditylang.org/en/latest/security-considerations.html#use-the-checks-effects-interactions-pattern). Chúng ta gửi nó bằng một `call` cấp thấp và kiểm tra xem nó có thành công hay không, vì `transfer` đã không còn được dùng trong các phiên bản Solidity gần đây.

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

Với Foundry, việc hoán đổi ngược lại trông như thế này:

```sh
cast send $DEX "sell(uint256)" 1ether --rpc-url $RPC_URL --private-key $ACCOUNT2_KEY

# kiểm tra số dư của tài khoản thứ hai
export ACCOUNT2=$(cast wallet address --private-key $ACCOUNT2_KEY)
cast call $TOKEN "balanceOf(address)(uint256)" $ACCOUNT2 --rpc-url $RPC_URL
cast balance $ACCOUNT2 --ether --rpc-url $RPC_URL
```

Nếu mọi thứ hoạt động, bạn sẽ thấy 2 sự kiện (một `Transfer` và `Sold`) trong giao dịch và số dư token cũng như số dư ether của bạn được cập nhật.

![Hai sự kiện trong giao dịch: Transfer và Sold](./transfer-and-sold-events.png)

<Divider />

Từ hướng dẫn này, chúng ta đã thấy cách kiểm tra số dư và hạn mức của một token ERC-20 và cũng như cách gọi `Transfer` và `TransferFrom` của một hợp đồng thông minh ERC20 bằng cách sử dụng giao diện.

Lưu ý rằng DEX kiểm tra `bool` được trả về bởi `transfer` và `transferFrom`. Một số token trong thực tế không tuân theo tiêu chuẩn một cách chính xác và không trả về gì cả; khi hợp đồng của bạn phải làm việc với các token ERC-20 tùy ý, hãy sử dụng một wrapper như [SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) của OpenZeppelin.

Khi bạn thực hiện một giao dịch, bạn có thể sử dụng một Thư viện JavaScript như Viem để [chờ giao dịch được đưa vào một khối](https://viem.sh/docs/actions/public/waitForTransactionReceipt) và để [giải mã các sự kiện](https://viem.sh/docs/contract/parseEventLogs) được tạo ra bởi các lần chuyển token hoặc bất kỳ sự kiện nào khác, miễn là bạn có ABI. Xem thêm [ghi nhật ký dữ liệu từ các hợp đồng thông minh bằng các sự kiện](/developers/tutorials/logging-events-smart-contracts/).

Dưới đây là toàn bộ mã cho hướng dẫn:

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

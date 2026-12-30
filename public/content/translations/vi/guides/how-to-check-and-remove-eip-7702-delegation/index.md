---
title: "Cách kiểm tra và gỡ bỏ sự ủy quyền EIP-7702"
description: "Hướng dẫn từng bước về sự ủy quyền EIP-7702: kiểm tra xem tài khoản Ethereum của bạn có chạy mã của hợp đồng thông minh hay không, quyết định xem nó có an toàn không và gỡ bỏ nó."
lang: vi
---

Kể từ [bản nâng cấp Pectra](/roadmap/pectra/) vào tháng 5 năm 2025, một tài khoản Ethereum thông thường có thể giao hành vi của nó cho một [hợp đồng thông minh](/glossary/#smart-contract). Đó được gọi là **sự ủy quyền EIP-7702**. Các ví sử dụng nó cho các tính năng hữu ích, như gom lô nhiều hành động vào một giao dịch hoặc để người khác trả [Gas](/glossary/#gas) cho bạn. Nhưng một chữ ký cũng có thể trao cho hợp đồng quyền kiểm soát mọi thứ trong tài khoản của bạn.

Hướng dẫn này chỉ cho bạn cách kiểm tra xem tài khoản của bạn có sự ủy quyền hay không, cách quyết định xem đó có phải là sự ủy quyền mà bạn mong đợi hay không và cách gỡ bỏ nó.

## Sự ủy quyền thực chất là gì {#what-a-delegation-is}

Hãy nghĩ về nó như một giấy ủy quyền. Tài khoản của bạn giữ nguyên địa chỉ, số dư và khóa riêng tư của nó, nhưng bất cứ khi nào nó được gọi, hoặc nhận ETH, nó sẽ chạy mã của hợp đồng mà bạn đã ủy quyền.

Có ba điều đáng để biết trước:

- **Nó giữ nguyên vị trí.** Một sự ủy quyền không hết hạn. Nó vẫn tồn tại cho đến khi bạn thay thế hoặc xóa nó.
- **Nó có thể áp dụng trên nhiều mạng lưới.** Một số sự ủy quyền được ký để hoạt động trên mọi mạng lưới hỗ trợ EIP-7702, không chỉ mạng lưới bạn đang sử dụng.
- **Khóa riêng tư của bạn vẫn hoạt động.** Việc ủy quyền không khóa bạn ở ngoài. Khóa của bạn vẫn có thể thay thế hoặc xóa sự ủy quyền, miễn là không ai khác có nó.

## Bước 1: Kiểm tra tài khoản của bạn {#step-1-check-your-account}

1. Tìm kiếm địa chỉ của bạn trên một trình khám phá khối, chẳng hạn như [Blockscout](https://eth.blockscout.com/) hoặc [Etherscan](https://etherscan.io/). [Revoke.cash](https://revoke.cash/) cũng liệt kê các sự ủy quyền trên nhiều mạng lưới trong tab "Delegations" (Sự ủy quyền) của nó, nhưng nó không thể gỡ bỏ chúng.
2. Trên trang địa chỉ, hãy tìm một dòng hiển thị địa chỉ được ủy quyền hoặc "EIP-7702". Nếu có, tài khoản của bạn đã được ủy quyền và tên hoặc địa chỉ được hiển thị là hợp đồng mà tài khoản của bạn hiện đang chạy.
3. **Lặp lại điều này trên mọi mạng lưới bạn sử dụng**, bao gồm cả những mạng lưới mà số dư của bạn hiện đang trống. Một sự ủy quyền ở đó có thể lấy đi bất cứ thứ gì bạn gửi tiếp theo. Một sự ủy quyền trên một mạng lưới sẽ không hiển thị trên trình khám phá khối của mạng lưới khác.

Nếu không có sự ủy quyền, sẽ không có gì để gỡ bỏ trên mạng lưới đó.

Nếu bạn không muốn dựa vào các nhãn của trình khám phá khối: mã của một tài khoản được ủy quyền dài 23 byte, `0xef0100` theo sau là địa chỉ 20 byte của hợp đồng mà nó ủy quyền. Một tài khoản thông thường không có sự ủy quyền sẽ không có mã nào cả. Các nhà phát triển có thể đọc mã này trực tiếp bằng phương thức JSON-RPC [`eth_getCode`](/developers/docs/apis/json-rpc/#eth-getcode).

## Bước 2: Quyết định xem bạn có mong đợi nó không {#step-2-decide-whether-you-expect-it}

Hãy tự hỏi:

- **Bạn có cố ý bật tính năng "tài khoản thông minh" trong ví của mình không?** Nếu có, ví của bạn sẽ nhận ra hợp đồng mà nó đã thiết lập.
- **Trình khám phá khối có đặt tên nó theo ví của bạn không?** Các trình khám phá khối dán nhãn các hợp đồng ví phổ biến bằng tên. Một cái tên khớp với ví của bạn là một dấu hiệu tốt. Một hợp đồng không tên hoặc chưa được xác minh thì không. ethereum.org cũng giữ một danh sách ngắn các [triển khai đã biết](/roadmap/pectra/7702/#known-implementations) đã được kiểm toán.
- **Có trang web nào yêu cầu bạn ký nó không?** Theo tiêu chuẩn EIP-7702, các ứng dụng không được phép yêu cầu bạn ký một sự ủy quyền và các ví không được phép để chúng làm vậy. Một trang web yêu cầu điều này là một dấu hiệu cảnh báo.

Mọi sự ủy quyền đều cần chữ ký từ khóa riêng tư của bạn. Nếu bạn không nhận ra hợp đồng và bạn không thiết lập nó thông qua ví của mình, thì hoặc là bạn đã ký một thứ gì đó mà không nhận ra nó là gì, hoặc ai đó khác đang có khóa của bạn. **Nếu bạn không thể loại trừ trường hợp thứ hai, hãy chuyển thẳng đến Bước 4.** Việc gỡ bỏ sự ủy quyền sẽ không giúp ích gì khi kẻ tấn công vẫn giữ khóa của bạn.

## Bước 3: Gỡ bỏ sự ủy quyền {#step-3-remove-the-delegation}

Bạn gỡ bỏ một sự ủy quyền bằng cách ký một sự ủy quyền mới trỏ đến **địa chỉ zero** (`0x0000000000000000000000000000000000000000`). Điều đó sẽ xóa mã tài khoản của bạn và biến nó trở lại thành một tài khoản thông thường.

1. **Sử dụng tùy chọn trong ví của bạn.** Một số ví gọi nó là "remove delegation" (gỡ bỏ sự ủy quyền), "revoke" (thu hồi) hoặc "switch to a standard account" (chuyển sang tài khoản tiêu chuẩn). Nếu ví của bạn không cung cấp tùy chọn này, hãy hỏi nhà cung cấp ví của bạn. Chỉ gỡ bỏ sự ủy quyền từ bên trong ví của bạn: một trang web đề nghị làm điều đó bằng cách yêu cầu chữ ký là một trò lừa đảo.
2. **Đừng nạp tiền vào một tài khoản đã bị xâm phạm để trả phí.** Một hợp đồng ủy quyền độc hại sẽ chạy mỗi khi tài khoản của bạn nhận được ETH, vì vậy nó có thể được viết để lấy số ETH đó ngay lập tức. Nếu tài khoản không có ETH để trả phí và bạn không thể nạp thêm một cách an toàn, hãy coi như nó đã mất và chuyển sang Bước 4.
3. **Xác nhận nó đã hoạt động.** Tra cứu lại địa chỉ của bạn. Địa chỉ được ủy quyền sẽ biến mất.
4. **Lặp lại trên mọi mạng lưới bị ảnh hưởng.**

## Bước 4: Khi việc gỡ bỏ là không đủ {#step-4-when-removing-it-isnt-enough}

Việc gỡ bỏ sự ủy quyền chỉ khắc phục được sự ủy quyền. Hãy chuyển tiền của bạn sang một **ví mới với cụm từ khôi phục mới** nếu:

- bạn không nhớ đã ký bất cứ thứ gì để thiết lập sự ủy quyền này,
- bạn đã nhập cụm từ khôi phục hoặc khóa riêng tư của mình vào bất kỳ trang web hoặc ứng dụng nào,
- tiền tiếp tục rời khỏi tài khoản của bạn sau khi sự ủy quyền đã biến mất, hoặc
- bạn không thể gỡ bỏ sự ủy quyền.

Sau đó, hãy kiểm tra cả các phê duyệt token trên tài khoản cũ của bạn, sử dụng hướng dẫn của chúng tôi về [cách thu hồi quyền truy cập hợp đồng thông minh](/guides/how-to-revoke-token-access/).

## Cách tránh điều này trong tương lai {#how-to-avoid-this}

- **Không bao giờ ký một sự ủy quyền mà một trang web yêu cầu.** Thay vào đó, hãy sử dụng các tính năng tài khoản thông minh của chính ví của bạn.
- **Đọc mọi yêu cầu chữ ký.** Nếu ví của bạn hiển thị một hợp đồng mà bạn không nhận ra, hoặc nói rằng bạn đang thay đổi mã tài khoản của mình, hãy dừng lại.
- **Sử dụng ví phần cứng cho bất kỳ khoản tiền lớn nào.** [Hướng dẫn về ví phần cứng](/roadmap/pectra/7702/#hardware-wallet-guidelines) của ethereum.org nói rằng các ví phần cứng không nên phơi bày sự ủy quyền tùy ý và nên sử dụng một danh sách các hợp đồng ủy quyền đáng tin cậy.

<br />

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
<div>Bạn muốn tìm hiểu thêm?</div>
<ButtonLink href="/guides/">
Xem các hướng dẫn khác của chúng tôi
</ButtonLink>
</AlertContent>
</Alert>

## Các câu hỏi thường gặp {#frequently-asked-questions}

### Việc gỡ bỏ sự ủy quyền có tốn tiền không? {#does-removing-a-delegation-cost-money}

Có, một khoản phí mạng lưới nhỏ, giống như bất kỳ giao dịch nào. Bất cứ ai gửi giao dịch đều phải trả phí đó.

### Việc gỡ bỏ sự ủy quyền có ảnh hưởng đến token hoặc NFT của tôi không? {#will-removing-a-delegation-affect-my-assets}

Không. Tài sản của bạn vẫn ở trong tài khoản của bạn. Bạn chỉ mất các tính năng mà hợp đồng được ủy quyền đang cung cấp.

### Tôi đã gỡ bỏ sự ủy quyền. Tôi có cần phải thu hồi các phê duyệt token nữa không? {#do-i-still-need-to-revoke-approvals}

Có thể. Một sự ủy quyền và một phê duyệt token là những thứ khác nhau, vì vậy hãy kiểm tra cả hai.

### Có ai đó có thể ủy quyền tài khoản của tôi mà không cần chữ ký của tôi không? {#can-someone-delegate-without-my-signature}

Không. Mọi sự ủy quyền đều phải được ký bằng khóa riêng tư của tài khoản của bạn. Nếu bạn tìm thấy một sự ủy quyền mà bạn không mong đợi, thì hoặc là bạn đã ký một thứ gì đó mà không nhận ra nó là gì, hoặc khóa của bạn đã bị lộ.

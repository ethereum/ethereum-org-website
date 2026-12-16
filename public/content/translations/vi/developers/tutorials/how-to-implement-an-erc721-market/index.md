---
title: "Cách triển khai một thị trường ERC-721"
description: "Cách đăng bán các mặt hàng đã được mã hóa trên một bảng rao vặt phi tập trung"
author: "Alberto Cuesta Cañada"
tags: ["hợp đồng thông minh", "erc-721", "Solidity", "token"]
skill: intermediate
breadcrumb: "Thị trường ERC-721"
lang: vi
published: 2020-03-19
source: Hackernoon
sourceUrl: https://hackernoon.com/how-to-implement-an-erc721-market-1e1a32j9
---

Trong bài viết này, tôi sẽ hướng dẫn bạn cách lập trình một trang giống Craigslist cho Chuỗi khối Ethereum.

Trước khi có Gumtree, Ebay và Craigslist, các bảng rao vặt chủ yếu được làm bằng bần hoặc giấy. Đã từng có những bảng rao vặt ở hành lang trường học, trên báo chí, cột đèn đường, và trước cửa hàng.

Tất cả những điều đó đã thay đổi khi có internet. Số lượng người có thể xem một bảng rao vặt cụ thể đã tăng lên gấp nhiều lần. Nhờ đó, các thị trường mà chúng đại diện trở nên hiệu quả hơn nhiều và mở rộng ra quy mô toàn cầu. Ebay là một doanh nghiệp khổng lồ có nguồn gốc từ chính những bảng rao vặt vật lý này.

Với Chuỗi khối, các thị trường này chuẩn bị thay đổi một lần nữa, hãy để tôi chỉ cho bạn cách thức.

## Tạo doanh thu {#monetization}

Mô hình kinh doanh của một bảng rao vặt trên Chuỗi khối công khai sẽ cần phải khác biệt so với Ebay và các công ty tương tự.

Đầu tiên, có [khía cạnh về sự phi tập trung](/developers/docs/web2-vs-web3/). Các nền tảng hiện tại cần phải duy trì máy chủ của riêng họ. Một nền tảng phi tập trung được duy trì bởi người dùng của nó, vì vậy chi phí vận hành nền tảng cốt lõi giảm xuống bằng không đối với chủ sở hữu nền tảng.

Tiếp theo là front-end, trang web hoặc giao diện cung cấp quyền truy cập vào nền tảng. Ở đây có nhiều lựa chọn. Các chủ sở hữu nền tảng có thể hạn chế quyền truy cập và buộc mọi người phải sử dụng giao diện của họ, đồng thời thu phí. Các chủ sở hữu nền tảng cũng có thể quyết định mở quyền truy cập (Trao quyền cho mọi người!) và cho phép bất kỳ ai xây dựng giao diện cho nền tảng. Hoặc các chủ sở hữu có thể quyết định bất kỳ cách tiếp cận nào nằm giữa hai thái cực đó.

_Các nhà lãnh đạo doanh nghiệp có tầm nhìn xa hơn tôi sẽ biết cách tạo doanh thu từ điều này. Tất cả những gì tôi thấy là điều này khác với hiện trạng và có thể mang lại lợi nhuận._

Hơn nữa, còn có khía cạnh tự động hóa và thanh toán. Một số thứ có thể được [mã hóa thành token một cách rất hiệu quả](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s) và giao dịch trên một bảng rao vặt. Các tài sản được mã hóa thành token dễ dàng được chuyển trên một Chuỗi khối. Các phương thức thanh toán cực kỳ phức tạp có thể dễ dàng được triển khai trên một Chuỗi khối.

Tôi chỉ đang đánh hơi thấy một cơ hội kinh doanh ở đây. Một bảng rao vặt không có máy chủ để vận hành (mỗi người dùng trả Gas cho các giao dịch của riêng họ) có thể dễ dàng được triển khai, với các luồng thanh toán phức tạp được bao gồm trong mỗi giao dịch. Tôi chắc chắn ai đó sẽ nảy ra ý tưởng về việc sử dụng điều này để làm gì.

Tôi chỉ thấy vui khi xây dựng nó. Hãy cùng xem qua mã nguồn.

## Triển khai {#implementation}

Mã nguồn gốc cho bảng rao vặt này nằm trong kho lưu trữ [HQ20/contracts](https://github.com/HQ20/contracts/tree/master/contracts/classifieds). Kho lưu trữ đó không còn được duy trì: nó nhắm mục tiêu đến Solidity 0.6 và không thể biên dịch với các hợp đồng OpenZeppelin hiện tại. Thay vào đó, hãy sử dụng các đoạn mã trong hướng dẫn này làm tài liệu tham khảo. Chúng đã được cập nhật cho Solidity 0.8 và [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/5.x/) v5, và khi ghép lại với nhau, chúng tạo thành một hợp đồng hoàn chỉnh. Hãy lưu ý rằng mã nguồn chưa được kiểm toán và bạn cần tự mình thẩm định trước khi đưa tiền vào đó.

Hợp đồng bắt đầu với các import của nó, một sự kiện để ghi Nhật ký các thay đổi trạng thái giao dịch, và các tham chiếu đến hai token mà nó hoạt động cùng. Struct, mapping, hàm khởi tạo và các hàm trong phần còn lại của hướng dẫn này đều nằm bên trong phần thân hợp đồng.

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {IERC721} from "@openzeppelin/contracts/token/ERC721/IERC721.sol";

contract Classifieds {
  using SafeERC20 for IERC20;

  event TradeStatusChange(uint256 ad, bytes32 status);

  IERC20 currencyToken;
  IERC721 itemToken;
  uint256 tradeCounter;

  // Mã từ phần còn lại của hướng dẫn này nằm ở đây
}
```

Những điều cơ bản của bảng rao vặt không hề phức tạp. Tất cả các quảng cáo trên bảng sẽ chỉ là một struct với một vài trường:

```solidity
struct Trade {
  address poster;
  uint256 item;
  uint256 price;
  bytes32 status; // Mở, Đã thực thi, Đã hủy
}
```

Vì vậy, có người đăng quảng cáo. Một mặt hàng để bán. Một mức giá cho mặt hàng đó. Trạng thái của giao dịch có thể là đang mở, đã thực thi hoặc đã hủy.

Tất cả các giao dịch này sẽ được lưu giữ trong một mapping. Bởi vì mọi thứ trong Solidity dường như đều là một mapping. Cũng bởi vì nó tiện lợi.

```solidity
mapping(uint256 => Trade) public trades;
```

Việc sử dụng một mapping chỉ có nghĩa là chúng ta phải nghĩ ra một id cho mỗi quảng cáo trước khi đăng nó, và chúng ta sẽ cần biết id của một quảng cáo trước khi có thể thao tác trên nó. Có nhiều cách để xử lý vấn đề này trong hợp đồng thông minh hoặc ở front-end. Vui lòng hỏi nếu bạn cần một vài gợi ý.

Tiếp theo là câu hỏi về những mặt hàng mà chúng ta giao dịch là gì, và loại tiền tệ được sử dụng để thanh toán cho giao dịch này là gì.

Đối với các mặt hàng, chúng ta chỉ yêu cầu chúng triển khai giao diện [ERC-721](https://docs.openzeppelin.com/contracts/5.x/api/token/erc721), thực chất chỉ là một cách đại diện cho các mặt hàng trong thế giới thực trên một Chuỗi khối, mặc dù nó [hoạt động tốt nhất với các tài sản kỹ thuật số](https://hackernoon.com/tokenization-of-digital-assets-g0ffk3v8s). Chúng ta sẽ chỉ định hợp đồng ERC-721 của riêng mình trong hàm khởi tạo, nghĩa là bất kỳ tài sản nào trên bảng rao vặt của chúng ta đều cần phải được mã hóa thành token từ trước.

Đối với các khoản thanh toán, chúng ta sẽ làm một điều tương tự. Hầu hết các dự án Chuỗi khối đều định nghĩa tiền mã hóa [ERC-20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20) của riêng họ. Một số dự án khác thích sử dụng một loại phổ biến như DAI. Trong bảng rao vặt này, bạn chỉ cần quyết định loại tiền tệ của mình sẽ là gì khi khởi tạo. Rất dễ dàng.

Không phải mọi token ERC-20 đều hoàn tác khi việc chuyển thất bại. Một số trả về `false` thay thế, và một hợp đồng bỏ qua giá trị trả về đó có thể giao một mặt hàng mà không nhận được thanh toán. Đó là lý do tại sao hợp đồng sử dụng wrapper [`SafeERC20`](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20) của OpenZeppelin, nó sẽ hoàn tác đối với bất kỳ việc chuyển nào bị thất bại.

```solidity
constructor (
  address _currencyTokenAddress, address _itemTokenAddress
) {
  currencyToken = IERC20(_currencyTokenAddress);
  itemToken = IERC721(_itemTokenAddress);
  tradeCounter = 0;
}
```

Chúng ta sắp hoàn thành rồi. Chúng ta đã có các quảng cáo, các mặt hàng để giao dịch và một loại tiền tệ để thanh toán. Việc tạo một quảng cáo có nghĩa là đưa một mặt hàng vào ký quỹ để chứng minh rằng bạn có nó và bạn chưa đăng nó hai lần, có thể là trên một bảng khác.

Đoạn mã dưới đây thực hiện chính xác điều đó. Đưa mặt hàng vào ký quỹ, tạo quảng cáo, thực hiện một số công việc dọn dẹp. Để việc chuyển vào ký quỹ thành công, người bán trước tiên phải cho phép hợp đồng `Classifieds` di chuyển mặt hàng, bằng cách gọi `approve(classifiedsAddress, itemId)` (hoặc `setApprovalForAll`) trên hợp đồng ERC-721.

```solidity
function openTrade(uint256 _item, uint256 _price)
  public
{
  itemToken.transferFrom(msg.sender, address(this), _item);
  trades[tradeCounter] = Trade({
    poster: msg.sender,
    item: _item,
    price: _price,
    status: "Open"
  });
  tradeCounter += 1;
  emit TradeStatusChange(tradeCounter - 1, "Open");
}
```

Chấp nhận giao dịch có nghĩa là chọn một quảng cáo (giao dịch), trả giá, nhận mặt hàng. Đoạn mã dưới đây truy xuất một giao dịch. Kiểm tra xem nó có sẵn không. Cập nhật quảng cáo. Thanh toán cho mặt hàng. Truy xuất mặt hàng. Quảng cáo được đánh dấu là đã thực thi trước khi bất kỳ token nào di chuyển, vì vậy một token gọi ngược lại vào hợp đồng không thể thực thi cùng một giao dịch hai lần. Trước khi gọi `executeTrade`, người mua phải `approve` hợp đồng `Classifieds` để chi tiêu ít nhất `price` token tiền tệ.

```solidity
function executeTrade(uint256 _trade)
  public
{
  Trade memory trade = trades[_trade];
  require(trade.status == "Open", "Trade is not Open.");
  trades[_trade].status = "Executed";
  currencyToken.safeTransferFrom(msg.sender, trade.poster, trade.price);
  itemToken.transferFrom(address(this), msg.sender, trade.item);
  emit TradeStatusChange(_trade, "Executed");
}
```

Cuối cùng, chúng ta có một tùy chọn để người bán rút lui khỏi một giao dịch trước khi người mua chấp nhận nó. Trong một số mô hình, các quảng cáo thay vào đó sẽ tồn tại trong một khoảng thời gian trước khi chúng hết hạn. Sự lựa chọn là của bạn, tùy thuộc vào thiết kế thị trường của bạn.

Đoạn mã rất giống với đoạn mã được sử dụng để thực thi một giao dịch, chỉ khác là không có tiền tệ nào được trao tay và mặt hàng sẽ quay trở lại với người đăng quảng cáo.

```solidity
function cancelTrade(uint256 _trade)
  public
{
  Trade memory trade = trades[_trade];
  require(
    msg.sender == trade.poster,
    "Trade can be cancelled only by poster."
  );
  require(trade.status == "Open", "Trade is not Open.");
  trades[_trade].status = "Cancelled";
  itemToken.transferFrom(address(this), trade.poster, trade.item);
  emit TradeStatusChange(_trade, "Cancelled");
}
```

Chỉ vậy thôi. Bạn đã đi đến phần cuối của việc triển khai. Thật đáng ngạc nhiên khi một số khái niệm kinh doanh lại nhỏ gọn như thế nào khi được thể hiện bằng mã nguồn, và đây là một trong những trường hợp đó. Khi ghép lại với nhau, các đoạn mã trên là một hợp đồng hoàn chỉnh.

## Kết luận {#conclusion}

Các bảng rao vặt là một cấu hình thị trường phổ biến đã mở rộng quy mô mạnh mẽ cùng với internet, trở thành một mô hình kinh doanh cực kỳ phổ biến với một vài người chiến thắng độc quyền.

Các bảng rao vặt cũng tình cờ là một công cụ dễ dàng để sao chép trong môi trường Chuỗi khối, với các tính năng rất cụ thể sẽ tạo ra khả năng thách thức những gã khổng lồ hiện tại.

Trong bài viết này, tôi đã nỗ lực làm cầu nối giữa thực tế kinh doanh của một doanh nghiệp bảng rao vặt với việc triển khai công nghệ. Kiến thức này sẽ giúp bạn tạo ra một tầm nhìn và lộ trình triển khai nếu bạn có các kỹ năng phù hợp.

Như thường lệ, nếu bạn đang muốn xây dựng bất cứ điều gì thú vị và muốn nhận được một vài lời khuyên, vui lòng [liên hệ với tôi](https://github.com/alcueca)! Tôi luôn sẵn lòng giúp đỡ.

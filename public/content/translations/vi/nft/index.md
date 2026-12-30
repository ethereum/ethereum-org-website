---
title: "Token không thể thay thế (NFT)"
metaTitle: "NFT là gì? Ý nghĩa, ví dụ và cách NFT hoạt động"
description: "Tìm hiểu cách các token không thể thay thế hoạt động trên Ethereum, việc sở hữu một NFT có ý nghĩa gì và cách kiểm tra token, siêu dữ liệu của nó cũng như các quyền đi kèm với nó."
lang: vi
template: use-cases
sidebarDepth: 2
image: /images/infrastructure_transparent.png
alt: "Logo Eth được hiển thị qua ảnh ba chiều."
summaryPoints:
  - "Một NFT là một token riêng biệt có thể đại diện cho một mặt hàng chẳng hạn như một vé hoặc một vật phẩm sưu tầm."
  - "Bạn có thể kiểm tra ai đang nắm giữ một token trên Ethereum."
  - "Các quyền đi kèm với token phụ thuộc vào các điều khoản của dự án."
---

## NFT là gì? {#what-are-nfts}

Một NFT (token không thể thay thế) là một token kỹ thuật số mà bạn có thể phân biệt với các token khác. Hãy nghĩ về hai vé xem hòa nhạc cho cùng một buổi biểu diễn. Một vé cho bạn chỗ ngồi A1 và vé kia cho bạn chỗ ngồi B4. Ngay cả khi chúng có cùng giá, việc hoán đổi chúng sẽ thay đổi chỗ bạn ngồi.

Để so sánh, một [ETH](/glossary/#ether) có thể hoán đổi với một ETH khác. Thuộc tính này được gọi là **tính có thể thay thế**.

<VideoWatch slug="learn-nfts-and-defi" />

## Bạn sở hữu gì khi mua một NFT? {#internet-of-assets}

Trên Ethereum, bạn có thể kiểm tra địa chỉ nào đang nắm giữ một token. Đối với một vé, người tổ chức quyết định token nào cấp quyền vào cửa. Đối với tác phẩm nghệ thuật, việc sở hữu token không tự động cấp cho bạn bản quyền hoặc quyền bán các bản in. Hãy kiểm tra giấy phép trước khi sử dụng tác phẩm.

### Bạn có thể xác minh điều gì? {#nft-comparison}

| Câu hỏi | Nơi kiểm tra |
| --- | --- |
| Đây là token ERC-721 nào? | Kiểm tra mạng lưới, địa chỉ hợp đồng và ID token. Các hợp đồng khác nhau có thể sử dụng cùng một ID. |
| Ai đã phát hành nó? | So sánh địa chỉ hợp đồng với địa chỉ được công bố bởi người tạo hoặc người tổ chức. Bất kỳ ai cũng có thể sao chép tên bộ sưu tập. |
| Tác phẩm nghệ thuật ở đâu? | Siêu dữ liệu của token có thể bao gồm hình ảnh hoặc trỏ đến một tệp được lưu trữ ở nơi khác. Một tệp có thể trở nên không khả dụng ngay cả khi token vẫn còn trên Ethereum. |
| Tôi có thể chuyển nó không? | Kiểm tra các quy tắc của hợp đồng và bất kỳ hạn chế nào mà người phát hành đặt ra đối với việc sử dụng mặt hàng. |

## NFT được sử dụng để làm gì? {#nft-use-cases}

NFT được sử dụng cho nhiều mục đích, bao gồm:

- chứng minh rằng bạn đã tham dự một sự kiện
- chứng nhận rằng bạn đã hoàn thành một khóa học
- các vật phẩm có thể sở hữu cho trò chơi
- nghệ thuật kỹ thuật số
- token hóa [tài sản thế giới thực](/real-world-assets/)
- chứng minh danh tính trực tuyến của bạn
- kiểm soát quyền truy cập vào nội dung
- bán vé
- tên miền internet phi tập trung
- tài sản thế chấp trong [tài chính phi tập trung (DeFi)](/glossary/#defi)

Có thể bạn là một nghệ sĩ muốn chia sẻ tác phẩm của mình bằng cách sử dụng NFT, mà không mất quyền kiểm soát và hy sinh lợi nhuận của mình cho các bên trung gian. Bạn có thể tạo một hợp đồng mới và chỉ định số lượng NFT, thuộc tính của chúng và liên kết đến một tác phẩm nghệ thuật cụ thể nào đó. Là nghệ sĩ, **bạn có thể lập trình vào hợp đồng thông minh tiền bản quyền** mà bạn sẽ được trả (ví dụ: chuyển 5% giá bán cho chủ sở hữu hợp đồng mỗi khi một NFT được chuyển). Bạn cũng luôn có thể chứng minh rằng bạn đã tạo ra các NFT vì bạn sở hữu [ví](/glossary/#wallet) đã triển khai hợp đồng. Người mua của bạn có thể dễ dàng chứng minh rằng họ sở hữu một **NFT đích thực** từ bộ sưu tập của bạn vì [địa chỉ](/glossary/#address) ví của họ được liên kết với một token trong hợp đồng thông minh của bạn. Họ có thể sử dụng nó trên toàn bộ hệ sinh thái Ethereum, tự tin vào tính xác thực của nó.

<Alert variant="update">
<AlertEmoji text=":eyes:"/>
<AlertContent className="justify-between flex-row items-center">
  <div>Khám phá, mua hoặc tạo nghệ thuật/đồ sưu tầm NFT của riêng bạn...</div>
  <ButtonLink href="/apps/categories/collectibles">
    Khám phá nghệ thuật NFT
  </ButtonLink>
</AlertContent>
</Alert>

Hoặc xem xét một vé tham dự một sự kiện thể thao. Giống như **người tổ chức một sự kiện có thể chọn số lượng vé để bán**, người tạo ra một NFT có thể quyết định có bao nhiêu bản sao tồn tại. Đôi khi đây là những bản sao chính xác, chẳng hạn như 5000 vé Vào cửa Chung. Đôi khi một số được đúc rất giống nhau, nhưng mỗi cái hơi khác một chút, chẳng hạn như vé có chỗ ngồi được chỉ định. Những thứ này có thể được mua và bán ngang hàng mà không cần trả tiền cho người xử lý vé và người mua luôn được đảm bảo về tính xác thực của vé bằng cách kiểm tra địa chỉ hợp đồng.

Trên ethereum.org, **NFT được sử dụng để chứng minh rằng mọi người đã đóng góp một cách có ý nghĩa** cho kho lưu trữ GitHub của chúng tôi (lập trình trang web, viết hoặc sửa đổi một bài viết...), dịch nội dung của chúng tôi hoặc tham dự các cuộc gọi cộng đồng của chúng tôi và chúng tôi thậm chí còn có tên miền NFT của riêng mình. Nếu bạn đóng góp cho ethereum.org, bạn có thể yêu cầu nhận một NFT [POAP](/glossary/#poap). Một số buổi gặp mặt tiền mã hóa đã sử dụng POAP làm vé. [Tìm hiểu thêm về việc đóng góp](/contributing/#poap). Bạn cũng có thể khám phá trang [đồ sưu tầm ethereum.org](/collectibles/) của chúng tôi để xem các NFT thành tựu của cộng đồng.

![POAP của ethereum.org](./poap.png)

Trang web này cũng có một tên miền thay thế được hỗ trợ bởi NFT, **ethereum.eth**. Địa chỉ `.org` của chúng tôi được quản lý tập trung bởi một nhà cung cấp hệ thống phân giải tên miền (DNS), trong khi ethereum`.eth` được đăng ký trên Ethereum thông qua Dịch vụ Tên miền Ethereum (ENS). Và nó được sở hữu và quản lý bởi chúng tôi. [Kiểm tra bản ghi ENS của chúng tôi](https://app.ens.domains/name/ethereum.eth)

[Tìm hiểu thêm về ENS](https://app.ens.domains)

<Divider />

## NFT hoạt động như thế nào? {#how-nfts-work}

NFT, giống như bất kỳ mặt hàng kỹ thuật số nào trên chuỗi khối Ethereum, được tạo ra thông qua một chương trình máy tính đặc biệt dựa trên Ethereum được gọi là "hợp đồng thông minh". Các hợp đồng này tuân theo các quy tắc nhất định, như tiêu chuẩn [ERC-721](/glossary/#erc-721) hoặc [ERC-1155](/glossary/#erc-1155), xác định những gì hợp đồng có thể làm.

Hợp đồng thông minh NFT có thể làm một số việc chính:

- **Tạo NFT:** Nó có thể tạo ra các NFT mới.
- **Chỉ định Quyền sở hữu:** Nó theo dõi ai sở hữu NFT nào bằng cách liên kết chúng với các địa chỉ Ethereum cụ thể.
- **Cấp cho mỗi NFT một ID:** Mỗi NFT có một số làm cho nó trở nên độc nhất. Ngoài ra, thường có một số thông tin (siêu dữ liệu) được đính kèm với nó, mô tả những gì NFT đại diện.

Khi ai đó "tạo" hoặc "đúc" một NFT, về cơ bản họ đang yêu cầu hợp đồng thông minh cấp cho họ quyền sở hữu một NFT cụ thể. Thông tin này được lưu trữ an toàn và công khai trong chuỗi khối.

Hơn nữa, người tạo ra hợp đồng có thể thêm các quy tắc bổ sung. Họ có thể giới hạn số lượng một NFT nhất định có thể được tạo ra hoặc quyết định rằng họ sẽ nhận được một khoản phí bản quyền nhỏ bất cứ khi nào NFT đổi chủ.

### Bảo mật NFT {#nft-security}

Tính bảo mật của Ethereum đến từ [Bằng chứng cổ phần (PoS)](/glossary/#pos). Hệ thống được thiết kế để không khuyến khích các hành động độc hại về mặt kinh tế, làm cho Ethereum chống lại sự giả mạo. Đây là điều làm cho NFT trở nên khả thi. Khi [khối](/glossary/#block) chứa giao dịch NFT của bạn trở nên [đã chung cuộc](/glossary/#finality), một kẻ tấn công sẽ phải tốn hàng triệu ETH để thay đổi nó. Bất kỳ ai chạy phần mềm Ethereum sẽ ngay lập tức có thể phát hiện ra sự giả mạo không trung thực đối với một NFT, và kẻ xấu sẽ bị trừng phạt về mặt kinh tế và bị loại bỏ.

Các vấn đề bảo mật liên quan đến NFT thường liên quan nhất đến các trò lừa đảo tấn công giả mạo (phishing), lỗ hổng hợp đồng thông minh hoặc lỗi của người dùng (chẳng hạn như vô tình để lộ khóa riêng tư), làm cho việc bảo mật ví tốt trở nên quan trọng đối với chủ sở hữu NFT.

<ButtonLink href="/security/ethereum/">
  Tìm hiểu thêm về bảo mật
</ButtonLink>

## Đọc thêm {#further-reading}

- [Hướng dẫn về NFT cho người mới bắt đầu](https://linda.mirror.xyz/df649d61efb92c910464a4e74ae213c4cab150b9cbcc4b7fb6090fc77881a95d) – _Linda Xie, tháng 1 năm 2020_
- [Trình theo dõi NFT của Etherscan](https://etherscan.io/nft-top-contracts)
- [Trình theo dõi NFT của Blockscout](https://eth.blockscout.com/tokens?type=ERC-721,ERC-1155,ERC-404)
- [Tiêu chuẩn token ERC-721](/developers/docs/standards/tokens/erc-721/)
- [Tiêu chuẩn token ERC-1155](/developers/docs/standards/tokens/erc-1155/)
- [Wiki về các tiêu chuẩn NFT](https://nft-standards.gitbook.io/nft-standards-wiki)

## Các tài nguyên khác {#other-resources}

- [NFTScan](https://nftscan.com/)

<Divider />

<QuizWidget quizKey="nfts" />

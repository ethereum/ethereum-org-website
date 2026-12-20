---
title: "Chuẩn bị cho Ethereum trước máy tính lượng tử"
description: "Máy tính lượng tử có thể có ý nghĩa gì đối với Ethereum, cách Ethereum đang chuẩn bị với bảo mật hậu lượng tử, khi nào những thay đổi sẽ diễn ra và liệu bạn có cần phải làm gì không."
lang: vi
image: /images/roadmap/roadmap-future.png
alt: "Ethereum roadmap"
template: roadmap
---

<Alert variant="update">
<AlertContent>
<AlertTitle size="lg">ETH của bạn hiện vẫn an toàn. Hầu hết người nắm giữ chưa cần phải làm gì.</AlertTitle>
<AlertDescription>

Chưa có máy tính lượng tử nào được công bố công khai có thể phá vỡ mật mã học của Ethereum. Những cỗ máy mạnh mẽ hơn một ngày nào đó có thể phá vỡ một phần trong số đó, vì vậy Ethereum đang chuẩn bị từ rất sớm.

Tính đến tháng 12 năm 2026, [mục tiêu trong kế hoạch hậu lượng tử của Ethereum](https://pq.ethereum.org/plan/) là nửa đầu năm 2027 cho một lớp cơ sở Ethereum hậu lượng tử. Đây là mục tiêu cho mạng lưới, không phải là thời hạn cho người dùng ví. Các ví, ứng dụng và người dùng sẽ chuyển đổi theo thời gian.

</AlertDescription>
</AlertContent>
</Alert>

## Tại sao tính kháng lượng tử lại quan trọng? {#why-quantum-resistance-matters}

Ethereum sử dụng mật mã học để chứng minh ai sở hữu cái gì. Khi bạn gửi một giao dịch, ví của bạn sẽ ký nó bằng một khóa bí mật. Bất kỳ ai cũng có thể kiểm tra chữ ký, nhưng chỉ chủ sở hữu của khóa mới có thể tạo ra nó. [Trình xác thực](/glossary/#validator), những máy tính bảo vệ Ethereum, cũng ký các phiếu bầu của họ trên các khối mới theo cách tương tự.

Một máy tính lượng tử đủ mạnh có thể tìm ra khóa bí mật từ thông tin công khai và giả mạo những chữ ký này. Các máy tính lượng tử ngày nay còn quá nhỏ và mắc quá nhiều lỗi để làm được điều này. Không ai biết khi nào một cỗ máy có khả năng như vậy sẽ tồn tại, nhưng [các ước tính nghiên cứu về cỗ máy cần thiết để phá vỡ các chữ ký ngày nay](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) ngày càng nhỏ lại.

Nâng cấp sớm giống như thay ổ khóa trước khi có ai đó có chìa khóa vừa vặn. Điều này cho Ethereum thời gian để thiết kế, thử nghiệm và triển khai các phương thức bảo mật mới một cách cẩn thận, thay vì vội vã thay đổi dưới áp lực.

## Ethereum đang chuẩn bị như thế nào? {#the-plan}

Ethereum có kế hoạch thay thế các phần có nguy cơ bằng các phương thức dựa trên hàm băm. Đây là một loại mật mã học mà Ethereum đã sử dụng, và được kỳ vọng sẽ duy trì tính bảo mật trước các máy tính lượng tử khi được sử dụng với các tham số đủ lớn. Công việc này bao gồm ba lĩnh vực.

### Bảo vệ các tài khoản {#protecting-accounts}

Một bản nâng cấp theo kế hoạch sẽ cho phép các ví thêm các loại chữ ký mới, bao gồm cả những chữ ký kháng lượng tử. Mục đích là để bạn giữ nguyên tài khoản hiện tại của mình và chuyển đổi cách nó được bảo mật, thay vì chuyển mọi token sang một địa chỉ mới. Việc thêm một loại chữ ký mới tự nó là chưa đủ: khóa ban đầu của tài khoản cũng phải được loại bỏ để nó không thể vượt qua khóa mới. Các thay đổi [được lên lịch cho bản nâng cấp Hegotá](/roadmap/hegota/#other-scheduled-changes) được thiết kế để biến điều đó thành hiện thực. Một số ứng dụng, chẳng hạn như các giao thức DeFi và cầu nối, cũng có thể cần các bản cập nhật bảo mật của riêng chúng.

### Bảo vệ mạng lưới {#protecting-the-network}

Các trình xác thực sẽ chuyển sang các chữ ký kháng lượng tử. Những chữ ký này lớn hơn nhiều so với hiện nay và các trình xác thực liên tục ký các phiếu bầu. Để giữ cho mạng lưới hoạt động trơn tru, các nhà nghiên cứu đang xây dựng một cách để kết hợp nhiều chữ ký thành một bằng chứng nhỏ mà bất kỳ ai cũng có thể kiểm tra.

### Bảo vệ các mạng lưới mở rộng quy mô {#protecting-scaling-networks}

Các mạng lưới [lớp 2](/layer-2/) công bố dữ liệu lên Ethereum để bất kỳ ai cũng có thể kiểm tra. Phương thức mà Ethereum sử dụng để xác minh dữ liệu đó, [các cam kết KZG](/roadmap/danksharding/#what-is-kzg), có thể bị phá vỡ bởi một máy tính lượng tử, vì vậy nó sẽ được thay thế. Mỗi mạng lưới lớp 2 cũng sẽ cần nâng cấp các hệ thống của riêng mình, chẳng hạn như các cầu nối và khóa quản trị.

## Khi nào những thay đổi sẽ diễn ra? {#timeline}

Những thay đổi sẽ đến từng bước, thông qua một số bản nâng cấp mạng lưới. Các bản nâng cấp theo kế hoạch vẫn có thể thay đổi trước khi chúng chính thức hoạt động.

Tính đến tháng 12 năm 2026, [kế hoạch hậu lượng tử của Ethereum](https://pq.ethereum.org/plan/) đặt ra các bước sau:

- **Hiện tại**: Các nhóm nghiên cứu và client đang thử nghiệm các phương thức mới trên các mạng lưới thử nghiệm.
- **Quý đầu tiên của năm 2027 (được ưu tiên)**: [Bản nâng cấp mạng lưới Hegotá](/roadmap/hegota/) được thiết lập để cho phép các tài khoản chọn tham gia vào các chữ ký an toàn trước lượng tử. Tổ chức Ethereum ưu tiên phát hành nó trong quý này, nhưng các nhà phát triển cốt lõi chưa ấn định ngày. Các ví sẽ cần hỗ trợ các phương thức mới trước khi mọi người có thể sử dụng chúng.
- **Chữ ký của trình xác thực (chưa được chọn)**: Hegotá được thiết lập để cho phép các trình xác thực đăng ký các khóa kháng lượng tử cùng với các khóa hiện tại của họ ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Việc đăng ký một khóa tự nó không thay đổi điều gì, nhưng mọi trình xác thực sẽ cần đăng ký một khóa trước khi chuyển đổi. Cách các trình xác thực sau đó chuyển đổi, và liệu điều đó xảy ra trong Izar hay một bản nâng cấp muộn hơn, vẫn đang được quyết định.
- **Nửa đầu năm 2027 (mục tiêu)**: Một lớp cơ sở Ethereum hậu lượng tử, mục tiêu mà Ethlabs đặt ra vào ngày 8 tháng 12 năm 2026.
- **Sau đó**: Các ví, ứng dụng và người dùng chuyển sang các phương thức mới. Điều này sẽ mất thời gian và không có ngày cố định.

Chưa có bản nâng cấp nào trong số này có ngày xác nhận và không có bản nâng cấp nào là thời hạn cho người dùng ví.

## Người dùng cần làm gì? {#what-users-need-to-do}

**Hầu hết người nắm giữ chưa cần phải làm gì vào lúc này.** Hãy tiếp tục sử dụng ví của bạn như bình thường. Khi các phương thức mới đã sẵn sàng, các nhà cung cấp ví dự kiến sẽ giải thích cách chuyển đổi.

Nếu bạn nắm giữ một lượng ETH đáng kể, hoặc giữ các khóa cho người khác, hãy kiểm tra hướng dẫn mới nhất bên dưới trước khi thay đổi thiết lập của bạn. Hãy cẩn thận với bất kỳ thứ gì được bán với lời quảng cáo là làm cho tài khoản của bạn an toàn trước lượng tử ngay bây giờ.

**Không bao giờ chia sẻ cụm từ khôi phục của bạn** với bất kỳ ai nói rằng họ có thể làm cho ví của bạn an toàn trước lượng tử. Đó là một trò lừa đảo. Hãy phớt lờ bất kỳ ai yêu cầu bạn "di chuyển" hoặc "đăng ký" các khóa ví của bạn, hoặc gửi ETH của bạn đến một nơi nào đó để nâng cấp nó.

<Card size="lg" title="Theo dõi công việc hậu lượng tử của Ethereum" description="pq.ethereum.org theo dõi kế hoạch, tiến độ và nghiên cứu, với các hướng dẫn dành cho người nắm giữ, nhà phát triển, người tham gia stake và các nhóm cơ sở hạ tầng." ctaLabel="Xem điều đó có ý nghĩa gì đối với bạn" href="https://pq.ethereum.org/for-you/" />

## Những quan niệm sai lầm phổ biến {#misconceptions}

- **"Máy tính lượng tử đã có thể đánh cắp tiền mã hóa."** Chưa có máy tính lượng tử nào được công bố công khai có thể phá vỡ các chữ ký bảo vệ các tài khoản Ethereum.
- **"Máy tính lượng tử sẽ phá vỡ toàn bộ Ethereum."** Chỉ một phần mật mã học của nó gặp rủi ro. Các hàm băm mà các phương thức mới của Ethereum sử dụng chưa có thông tin nào cho thấy có thể bị phá vỡ bởi máy tính lượng tử.
- **"Mọi người phải chuyển đổi ví trước nửa đầu năm 2027."** Không. [Kế hoạch hậu lượng tử của Ethereum](https://pq.ethereum.org/plan/) đặt ra mục tiêu cho lớp cơ sở của Ethereum, không phải là thời hạn để tất cả các ví, ứng dụng hoặc người dùng phải chuyển đổi. [Hầu hết người nắm giữ chưa cần phải hành động ngay hôm nay](https://pq.ethereum.org/for-you/).
- **"Tôi cần mua một ví hoặc token an toàn trước lượng tử."** Không có gì bạn cần phải mua. Hãy cảnh giác với bất kỳ ai bán chúng.
- **"Tôi sẽ phải chuyển tất cả token của mình sang một địa chỉ mới."** Kế hoạch là để bạn giữ nguyên tài khoản của mình và thay đổi cách thức bảo mật.

## Các câu hỏi thường gặp {#faq}

<ExpandableCard title="Điều gì xảy ra với các ví không hoạt động?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

Đây vẫn là một câu hỏi mở. Một số tài khoản đã không được sử dụng trong nhiều năm. Chủ sở hữu của chúng có thể không biết họ cần phải chuyển đổi, hoặc có thể đã mất quyền truy cập. Cộng đồng Ethereum vẫn chưa thống nhất cách xử lý chúng. Nếu bạn có một tài khoản không hoạt động mà bạn vẫn kiểm soát, bạn sẽ có thể chuyển đổi nó khi các phương thức mới có sẵn.

</ExpandableCard>

<ExpandableCard title="Có phải một số tài khoản dễ bị tấn công hơn những tài khoản khác không?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Đúng vậy, một chút. Khi một tài khoản gửi giao dịch đầu tiên của nó, khóa công khai của nó sẽ hiển thị trên chuỗi. Một máy tính lượng tử trong tương lai sẽ cần khóa công khai đó để tấn công tài khoản. Các tài khoản chỉ mới nhận tiền và chưa bao giờ có chữ ký được công bố trên chuỗi (chẳng hạn như giấy phép token), chỉ hiển thị địa chỉ của chúng, điều này mang lại một số bảo vệ bổ sung. Sự bảo vệ đó kết thúc vào lần đầu tiên tài khoản gửi một giao dịch. Tất cả các tài khoản vẫn nên chuyển sang các phương thức mới khi chúng có sẵn.

</ExpandableCard>

<ExpandableCard title="Làm sao tôi biết khi nào cần chuyển đổi?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Nhà cung cấp ví của bạn dự kiến sẽ thông báo cho bạn khi các phương thức mới có sẵn. Bạn cũng có thể [theo dõi tiến độ và hướng dẫn mới nhất trên pq.ethereum.org](https://pq.ethereum.org/for-you/). Hãy cảnh giác với những tin nhắn bất ngờ thúc giục bạn hành động nhanh chóng.

</ExpandableCard>

<ExpandableCard title="EIP-7702 có làm cho tài khoản của tôi an toàn trước lượng tử không?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Bản thân nó thì không. Sự ủy quyền EIP-7702 thêm mã hợp đồng thông minh vào tài khoản của bạn, nhưng khóa ban đầu của bạn vẫn kiểm soát nó. Một tài khoản an toàn trước lượng tử cần một loại chữ ký mới và một cách để loại bỏ khóa cũ.

</ExpandableCard>

<ExpandableCard title="Còn tiền trong các ứng dụng DeFi, cầu nối hoặc các mạng lưới lớp 2 thì sao?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Việc chuyển đổi tài khoản của bạn bảo vệ những gì tài khoản đó kiểm soát. Các ứng dụng, cầu nối và mạng lưới lớp 2 có bảo mật riêng và sẽ cập nhật nó một cách riêng biệt. Hãy theo dõi các thông báo riêng của từng dự án về kế hoạch của họ.

</ExpandableCard>

## Đọc thêm {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: các kế hoạch, tiến độ và nghiên cứu về công việc hậu lượng tử của Ethereum
- [Trình theo dõi quá trình chuyển đổi PQAI](https://forkcast.org/pqai/) - _Forkcast_: trạng thái trực tiếp của từng bản nâng cấp và đề xuất theo kế hoạch
- [PQAI #0: Chuẩn bị cho Ethereum trong một thế giới hậu lượng tử, hậu AI](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: tại sao công việc này lại diễn ra ngay bây giờ
- [Chuẩn bị cho Ethereum trước AI tiên tiến](/roadmap/security/ai-resilience/): cách Ethereum đang củng cố phần mềm và mật mã học của mình trước những tiến bộ trong AI
- [Bảo vệ tiền mã hóa bằng cách tiết lộ các lỗ hổng lượng tử một cách có trách nhiệm](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: các ước tính về máy tính lượng tử cần thiết để phá vỡ các chữ ký ngày nay

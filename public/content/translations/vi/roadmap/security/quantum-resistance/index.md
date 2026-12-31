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
<AlertTitle size="lg">Hầu hết người nắm giữ ETH không cần phải chuyển ETH của họ ngay hôm nay vì máy tính lượng tử</AlertTitle>
<AlertDescription>

Chưa có máy tính lượng tử nào được công bố công khai có thể phá vỡ mật mã học của Ethereum. Những cỗ máy mạnh mẽ hơn một ngày nào đó có thể phá vỡ một phần trong số đó, vì vậy Ethereum đang chuẩn bị từ rất sớm.

Các trình xác thực dự kiến sẽ chuyển đổi trước, và các tài khoản sẽ có thể chọn tham gia sau. [Xem thứ tự và ngày dự kiến](#timeline). Không có bản nâng cấp nào trong số này là thời hạn cho người dùng ví.

Điều này chỉ liên quan đến máy tính lượng tử. Các trò lừa đảo và việc bị đánh cắp cụm từ khôi phục là một rủi ro hiện nay, vì vậy [hãy tiếp tục bảo vệ ví của bạn](/security/ethereum/).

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

Một bản nâng cấp theo kế hoạch sẽ cho phép các ví thêm các loại chữ ký mới, bao gồm cả những chữ ký kháng lượng tử. Một mục đích là để mọi người giữ nguyên tài khoản hiện tại và thay đổi cách thức bảo mật, thay vì chuyển mọi token sang một địa chỉ mới. Sự hỗ trợ sẽ khác nhau giữa các ví và loại tài khoản. Việc thêm một loại chữ ký mới tự nó là chưa đủ: khóa ban đầu của tài khoản cũng phải được loại bỏ để nó không thể vượt qua khóa mới. Các thay đổi [được lên kế hoạch cho bản nâng cấp Bogotá](/roadmap/hegota/#other-scheduled-changes) được thiết kế để biến điều đó thành hiện thực. Một số ứng dụng, chẳng hạn như các giao thức DeFi và cầu nối, cũng có thể cần các bản cập nhật bảo mật của riêng chúng.

### Bảo vệ mạng lưới {#protecting-the-network}

Các trình xác thực sẽ chuyển sang các chữ ký kháng lượng tử. Những chữ ký này lớn hơn nhiều so với hiện nay và các trình xác thực liên tục ký các phiếu bầu. Để giữ cho mạng lưới hoạt động trơn tru, các nhà nghiên cứu đang xây dựng một cách để kết hợp nhiều chữ ký thành một bằng chứng nhỏ mà bất kỳ ai cũng có thể kiểm tra. Cho đến khi điều đó sẵn sàng, kế hoạch là [ít trình xác thực bỏ phiếu cùng một lúc hơn](#timeline).

### Bảo vệ các mạng lưới mở rộng quy mô {#protecting-scaling-networks}

Các mạng lưới [lớp 2](/layer-2/) công bố dữ liệu lên Ethereum để bất kỳ ai cũng có thể kiểm tra. Phương thức mà Ethereum sử dụng để xác minh dữ liệu đó, [các cam kết KZG](/roadmap/danksharding/#what-is-kzg), có thể bị phá vỡ bởi một máy tính lượng tử, vì vậy kế hoạch là thay thế nó. Mỗi mạng lưới lớp 2 cũng sẽ cần nâng cấp các hệ thống của riêng mình, chẳng hạn như các cầu nối và khóa quản trị.

## Khi nào những thay đổi sẽ diễn ra? {#timeline}

Những thay đổi sẽ đến từng bước, thông qua một số bản nâng cấp mạng lưới. Các bản nâng cấp theo kế hoạch vẫn có thể thay đổi trước khi chúng chính thức hoạt động.

Hai ngày đã được lên lịch:

- **Ngày 7 tháng 1 năm 2027**: Việc tạm dừng cắt giảm người chứng thực ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)) có hiệu lực trên Mạng chính lúc 06:27:35 UTC. Đây là một biện pháp phòng ngừa nhằm ngăn chặn các chữ ký giả mạo của trình xác thực được sử dụng để phạt nhiều trình xác thực cùng một lúc. Các nhà điều hành nút và trình xác thực cần [cập nhật client của họ](/staking/#validator-notice) trước thời điểm đó.
- **Ngày 26 tháng 1 năm 2027**: [Bản nâng cấp Glamsterdam](/roadmap/glamsterdam/) được lên lịch cho Mạng chính.

Các bản nâng cấp sau Glamsterdam chưa có ngày xác nhận. Forkcast dự kiến quý đầu tiên của năm 2027 cho Heze và Izar, nhưng đó là một ước tính làm việc, không phải là một quyết định. Tính đến [cuộc gọi của các nhà phát triển cốt lõi vào ngày 29 tháng 12 năm 2026](https://forkcast.org/calls/acde/252/), thứ tự dự kiến là:

- **Heze, với một bản đồng hành ở lớp thực thi (chưa có ngày)**: Các trình xác thực và trình tạo block có thể đăng ký các khóa kháng lượng tử, được gọi là khóa leanXMSS ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)). Điều này chuẩn bị cho việc chuyển đổi, nhưng không thay đổi cách bất kỳ ai ký. Phân nhánh đồng hành chưa có tên.
- **Izar (chưa có ngày)**: Các trình xác thực chuyển sang các chữ ký kháng lượng tử. Các nhà phát triển cốt lõi [đã lên lịch PQ Orbit cho Izar](https://forkcast.org/calls/acdc/194/) vào ngày 22 tháng 12 năm 2026. PQ Orbit ([EIP-8558](https://eips.ethereum.org/EIPS/eip-8558)) là một thiết kế tạm thời, và nó vẫn là một bản nháp. Theo bản nháp đó:
  - Các trình xác thực ký bằng các chữ ký leanXMSS dựa trên hàm băm, không được kết hợp thành một bằng chứng duy nhất. Để giữ cho các khối có thể quản lý được, chỉ những trình xác thực lớn nhất và một mẫu luân phiên của phần còn lại mới bỏ phiếu trong mỗi [Kỷ nguyên](/glossary/#epoch).
  - Các khóa của trình xác thực hiện nay (BLS) bị tắt. Để duy trì hoạt động, một trình xác thực cần một đăng ký khóa đã chung cuộc hoặc một sự hợp nhất hợp lệ vào một trình xác thực khác. Những người khác sẽ bị thoát. Thời hạn đăng ký và các quy tắc cho việc đăng ký muộn vẫn đang để ngỏ.
  - Ủy ban đồng bộ, mà các máy khách nhẹ dựa vào hiện nay, bị loại bỏ. Sự thay thế của nó chưa được quyết định.
- **Bogotá (mục tiêu làm việc: cuối quý đầu tiên hoặc đầu quý thứ hai của năm 2027)**: Các giao dịch khung ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)) cho phép các tài khoản chọn tham gia vào các chữ ký kháng lượng tử. Các tài khoản không được chuyển tự động và các ví phải thêm hỗ trợ trước. Các nhà phát triển cốt lõi đã giữ mục tiêu này tại cuộc gọi ngày 29 tháng 12, nhưng nó không phải là một ngày xác nhận.

Một số công việc chưa được chỉ định cho một bản nâng cấp:

- **Kết hợp các chữ ký**: Khi leanVM, phần mềm kết hợp nhiều chữ ký thành một bằng chứng, đã sẵn sàng, mục đích là để tất cả các trình xác thực bỏ phiếu lại trong mọi Kỷ nguyên. Nhóm xây dựng nó ước tính rằng leanVM sẽ sẵn sàng vào cuối tháng 7 năm 2027, sau khi xác minh hình thức và kiểm toán. Đó không phải là ngày nâng cấp.
- **Dữ liệu và chữ ký của người dùng**: Các nhà nghiên cứu cũng có kế hoạch thay thế các cam kết KZG bằng các cam kết dữ liệu dựa trên hàm băm, và kết hợp các chữ ký của người dùng. Những điều này có thể đến trong các bản nâng cấp khác nhau.

**"Nửa đầu năm 2027" có nghĩa là gì?** Đó là [mục tiêu mà Ethlabs đã đặt ra](https://pq.ethereum.org/plan/) cho quá trình chuyển đổi hậu lượng tử của Ethereum. Nó không phải là một sự đảm bảo rằng mọi phần của mạng lưới sẽ kháng lượng tử vào thời điểm đó, và nó không phải là thời hạn cho người dùng ví. Các ví và ứng dụng sẽ áp dụng các phương thức mới dần dần, tùy thuộc vào thời điểm mỗi bên thêm hỗ trợ.

## Người dùng cần làm gì? {#what-users-need-to-do}

**Hầu hết người nắm giữ chưa cần phải làm gì vào lúc này.** Hãy tiếp tục sử dụng ví của bạn như bình thường. Các cách mới để bảo mật tài khoản đã được lên kế hoạch, nhưng sự hỗ trợ sẽ khác nhau tùy theo ví. Hãy theo dõi các thông báo chính thức của ví của bạn để tìm hiểu xem nó sẽ hỗ trợ những gì và khi nào.

Nếu bạn nắm giữ một lượng ETH đáng kể, hoặc giữ các khóa cho người khác, hãy kiểm tra hướng dẫn mới nhất bên dưới trước khi thay đổi thiết lập của bạn. Hãy cẩn thận với bất kỳ thứ gì được bán với lời quảng cáo là làm cho tài khoản của bạn an toàn trước lượng tử ngay bây giờ.

**Không bao giờ chia sẻ cụm từ khôi phục của bạn** với bất kỳ ai nói rằng họ có thể làm cho ví của bạn an toàn trước lượng tử. Đó là một trò lừa đảo. Hãy phớt lờ bất kỳ ai yêu cầu bạn "di chuyển" hoặc "đăng ký" các khóa ví của bạn, hoặc gửi ETH của bạn đến một nơi nào đó để nâng cấp nó.

<Card size="lg" title="Theo dõi công việc hậu lượng tử của Ethereum" description="pq.ethereum.org theo dõi kế hoạch, tiến độ và nghiên cứu, với các hướng dẫn dành cho người nắm giữ, nhà phát triển, người tham gia stake và các nhóm cơ sở hạ tầng." ctaLabel="Xem điều đó có ý nghĩa gì đối với bạn" href="https://pq.ethereum.org/for-you/" />

### Nếu bạn chạy một trình xác thực {#validators}

Có các bản cập nhật client cần cài đặt trước ngày 7 tháng 1 và ngày 26 tháng 1 năm 2027: [kiểm tra thông báo dành cho các trình xác thực](/staking/#validator-notice).

Việc đăng ký khóa hậu lượng tử chưa hoạt động, vì vậy không có gì để đăng ký ngay hôm nay. Theo bản nháp Izar hiện tại, một trình xác thực sẽ cần một khóa đã đăng ký hoặc một sự hợp nhất hợp lệ để duy trì hoạt động. [Xem ai đăng ký khóa và những gì vẫn đang để ngỏ](/roadmap/hegota/#registration).

### Nếu bạn xây dựng trên Ethereum {#developers}

- **Kiểm toán mọi nơi mà các hợp đồng của bạn xác minh chữ ký**, bao gồm `ecrecover`, giấy phép và các trình xác minh tùy chỉnh. [EIP-8151](https://eips.ethereum.org/EIPS/eip-8151), được lên kế hoạch cho Bogotá, thay đổi cách `ecrecover` xử lý các tài khoản đã di chuyển và chi phí của nó, vì vậy đừng chuyển tiếp một lượng 3.000 Gas cố định. Nó không bao gồm các trình xác minh chữ ký tùy chỉnh, mà bạn cần xem xét riêng.
- **Thử nghiệm các giấy phép token (EIP-2612) và ủy quyền chuyển (EIP-3009)** đối với các tài khoản đã di chuyển.
- **Nếu các hợp đồng của bạn sử dụng `SELFDESTRUCT`**, hãy kiểm tra [quy tắc được lên kế hoạch cho Bogotá](/roadmap/hegota/#selfdestruct). Theo bản nháp EIP-8141, một tài khoản gửi một giao dịch khung và tự hủy sẽ giữ lại nonce, mã và lưu trữ của nó, trong khi số dư của nó vẫn được chuyển. Các mục đích sử dụng khác sẽ tiếp tục hoạt động như hiện nay.

[Hướng dẫn đầy đủ cho các nhà phát triển và nhóm cơ sở hạ tầng](https://pq.ethereum.org/for-you/)

## Những quan niệm sai lầm phổ biến {#misconceptions}

- **"Máy tính lượng tử đã có thể đánh cắp tiền mã hóa."** Chưa có máy tính lượng tử nào được công bố công khai có thể phá vỡ các chữ ký bảo vệ các tài khoản Ethereum.
- **"Máy tính lượng tử sẽ phá vỡ toàn bộ Ethereum."** Chỉ một phần mật mã học của nó gặp rủi ro. Các hàm băm mà các phương thức mới của Ethereum sử dụng chưa có thông tin nào cho thấy có thể bị phá vỡ bởi máy tính lượng tử.
- **"Mọi người phải chuyển đổi ví trước nửa đầu năm 2027."** Không. Đó là [mục tiêu của Ethlabs cho quá trình chuyển đổi của mạng lưới](https://pq.ethereum.org/plan/), không phải là thời hạn để các ví, ứng dụng hoặc người dùng phải chuyển đổi. [Hầu hết người nắm giữ chưa cần phải hành động ngay hôm nay](https://pq.ethereum.org/for-you/).
- **"Tôi cần mua một ví hoặc token an toàn trước lượng tử."** Không có gì bạn cần phải mua. Hãy cảnh giác với bất kỳ ai bán chúng.
- **"Tôi sẽ phải chuyển tất cả token của mình sang một địa chỉ mới."** Không hẳn vậy. Các giao dịch khung nhằm mục đích cho phép các tài khoản hiện tại thay đổi cách thức bảo mật. Một số tùy chọn, chẳng hạn như một số tài khoản thông minh nhất định, sử dụng một địa chỉ mới, vì vậy hãy kiểm tra xem ví của bạn hỗ trợ những gì.

## Các câu hỏi thường gặp {#faq}

<ExpandableCard title="Điều gì xảy ra với các ví không hoạt động?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what happens to inactive wallets?">

Đây vẫn là một câu hỏi mở. Một số tài khoản đã không được sử dụng trong nhiều năm. Chủ sở hữu của chúng có thể không biết họ cần phải chuyển đổi, hoặc có thể đã mất quyền truy cập. Cộng đồng Ethereum vẫn chưa thống nhất cách xử lý chúng. Nếu bạn vẫn kiểm soát một tài khoản không hoạt động, bạn có thể chuyển đổi nó khi các phương thức mới có sẵn và ví của bạn hỗ trợ chúng.

</ExpandableCard>

<ExpandableCard title="Có phải một số tài khoản dễ bị tấn công hơn những tài khoản khác không?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked are some accounts more exposed than others?">

Đúng vậy. Một máy tính lượng tử trong tương lai sẽ cần khóa công khai của một tài khoản để tấn công nó, và không phải mọi tài khoản đều đã tiết lộ khóa này.

Việc nhận ETH không tiết lộ khóa công khai của một tài khoản Ethereum thông thường. Chỉ có địa chỉ của nó là hiển thị. Việc gửi một giao dịch sẽ tiết lộ khóa công khai trên chuỗi. Một số chữ ký ngoài chuỗi, chẳng hạn như đăng nhập vào một ứng dụng hoặc phê duyệt một giấy phép token, cũng có thể tiết lộ nó cho bất kỳ ai nhìn thấy chữ ký, ngay cả khi tài khoản chưa bao giờ gửi một giao dịch.

Chỉ những tài khoản có khóa công khai chưa bao giờ bị tiết lộ mới có sự bảo vệ bổ sung này. Đây không phải là một giải pháp lâu dài, vì việc sử dụng tài khoản sẽ tiết lộ khóa.

</ExpandableCard>

<ExpandableCard title="Làm sao tôi biết khi nào cần chuyển đổi?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked how will I know when to switch?">

Hãy theo dõi các thông báo chính thức của ví của bạn. Sự hỗ trợ sẽ khác nhau, và không phải mọi ví đều sẽ thêm nó cùng một lúc. Bạn cũng có thể [theo dõi tiến độ và hướng dẫn mới nhất trên pq.ethereum.org](https://pq.ethereum.org/for-you/). Hãy cảnh giác với những tin nhắn bất ngờ thúc giục bạn hành động nhanh chóng.

</ExpandableCard>

<ExpandableCard title="EIP-7702 có làm cho tài khoản của tôi an toàn trước lượng tử không?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked does EIP-7702 make my account quantum-safe?">

Bản thân nó thì không. Sự ủy quyền EIP-7702 thêm mã hợp đồng thông minh vào tài khoản của bạn, nhưng khóa ban đầu của bạn vẫn kiểm soát nó. Một tài khoản an toàn trước lượng tử cần một loại chữ ký mới và một cách để loại bỏ khóa cũ.

</ExpandableCard>

<ExpandableCard title="Còn tiền trong các ứng dụng DeFi, cầu nối hoặc các mạng lưới lớp 2 thì sao?" eventCategory="/roadmap/security/quantum-resistance" eventName="clicked what about funds in DeFi apps, bridges or layer 2 networks?">

Việc chuyển đổi tài khoản của bạn bảo vệ những gì tài khoản đó kiểm soát. Các ứng dụng, cầu nối và mạng lưới lớp 2 có bảo mật riêng và sẽ cập nhật nó một cách riêng biệt. Hãy theo dõi các thông báo riêng của từng dự án về kế hoạch của họ.

</ExpandableCard>

## Đọc thêm {#further-reading}

- [pq.ethereum.org](https://pq.ethereum.org) - _Ethereum Foundation_: các kế hoạch, tiến độ và nghiên cứu về công việc hậu lượng tử của Ethereum
- [Trình theo dõi quá trình chuyển đổi PQAI](https://forkcast.org/pqai/) - _Forkcast_: trạng thái của các bản nâng cấp và đề xuất
- [PQAI #0: Chuẩn bị cho Ethereum trong một thế giới hậu lượng tử, hậu AI](https://blog.ethereum.org/2026/11/23/pqai-0) - _Ethereum Foundation_: tại sao công việc này lại diễn ra ngay bây giờ
- [Chuẩn bị cho Ethereum trước AI tiên tiến](/roadmap/security/ai-resilience/): cách Ethereum đang củng cố phần mềm và mật mã học của mình trước những tiến bộ trong AI
- [Bảo vệ tiền mã hóa bằng cách tiết lộ các lỗ hổng lượng tử một cách có trách nhiệm](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) - _Google Quantum AI_: các ước tính về máy tính lượng tử cần thiết để phá vỡ các chữ ký ngày nay

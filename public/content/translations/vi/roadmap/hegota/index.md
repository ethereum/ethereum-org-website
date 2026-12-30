---
title: "Hegotá: từ một bản nâng cấp thành nhiều bản"
metaTitle: "Hegotá: kế hoạch Heze, Izar và Bogotá đã được sửa đổi"
description: "Hegotá là kế hoạch ban đầu cho một bản nâng cấp Ethereum duy nhất kết hợp Heze và Bogotá. Xem lý do tại sao các nhà phát triển cốt lõi tách biệt công việc, và những gì Heze, Izar và Bogotá dự kiến sẽ mang lại."
lang: vi
template: upgrade
---

Hegotá ban đầu được lên kế hoạch như một bản nâng cấp mạng lưới [Ethereum](/) duy nhất kết hợp Heze và Bogotá. Vào ngày 29 tháng Mười hai năm 2026, các nhà phát triển cốt lõi [đã đồng ý tách biệt việc đăng ký khóa của trình xác thực khỏi các giao dịch khung](https://forkcast.org/calls/acde/252/), để các trình xác thực có thể chuyển đổi trước. Kế hoạch đã được sửa đổi bao gồm Heze và một bản nâng cấp đồng hành ở lớp thực thi, tiếp theo là Izar và sau đó là Bogotá.

Tên "Hegotá" kết hợp "Heze" (bản nâng cấp lớp đồng thuận, được đặt theo tên một ngôi sao) và "Bogotá" (bản nâng cấp lớp thực thi, được đặt theo tên một địa điểm tổ chức Devcon trước đây). Giờ đây, nó mô tả kế hoạch ban đầu, không phải là một sự kích hoạt mạng lưới sắp tới. Tất cả các bản nâng cấp này sẽ diễn ra sau [Glamsterdam](/roadmap/glamsterdam/), dự kiến diễn ra trên Mạng chính vào ngày 26 tháng Một năm 2027.

## Kế hoạch đã được sửa đổi {#stages}

1. **Heze, với một bản đồng hành ở lớp thực thi**: cho phép các trình xác thực và trình tạo block [đăng ký khóa hậu lượng tử](#heze). Phân nhánh đồng hành này chưa có tên. Chưa có ngày Mạng chính được ấn định: [Forkcast](https://forkcast.org/upgrade/heze/) dự kiến quý 1 năm 2027 như một ước tính làm việc, không phải là một quyết định.
2. **Izar**: [chuyển các trình xác thực sang chữ ký hậu lượng tử](/roadmap/security/quantum-resistance/#timeline) với một thiết kế tạm thời gọi là PQ Orbit. Nó có khả năng chỉ thay đổi lớp đồng thuận. Chưa có ngày Mạng chính được ấn định: [Forkcast](https://forkcast.org/upgrade/izar/) cũng dự kiến quý 1 năm 2027, sau Heze, như một ước tính làm việc.
3. **Bogotá**: mang [các giao dịch khung](#frame-transactions) và các thay đổi tài khoản liên quan đến lớp thực thi. Tại cuộc gọi ngày 29 tháng 12, các nhà phát triển cốt lõi đã giữ mục tiêu làm việc là cuối quý 1 hoặc đầu quý 2 năm 2027. Đó không phải là một ngày được xác nhận. Một bản nâng cấp lớp đồng thuận tương ứng được mong đợi, nhưng tên và nội dung của nó chưa được giải quyết.

## Các thay đổi được lên kế hoạch cho Heze và bản đồng hành của nó {#heze}

Việc đăng ký khóa hậu lượng tử (EIP-8483) cần các thay đổi trên cả hai lớp, và là EIP duy nhất được lên kế hoạch cho bản đồng hành ở lớp thực thi. Các thay đổi khác nằm ở lớp đồng thuận.

- **Đăng ký khóa hậu lượng tử ([EIP-8483](https://eips.ethereum.org/EIPS/eip-8483))**: Cung cấp cho các [trình xác thực](/glossary/#validator) và trình tạo block một cách để đăng ký khóa hậu lượng tử trước khi chúng cần thiết. Đây là sự chuẩn bị, không phải là bản thân việc chuyển đổi: việc đăng ký một khóa không thay đổi cách bất kỳ ai ký hiện tại.
- **Không có trình xác thực 0x00 mới ([EIP-8365](https://eips.ethereum.org/EIPS/eip-8365))**: Ngăn chặn các khoản tiền gửi tạo ra các trình xác thực mới với [thông tin xác thực rút tiền](/developers/docs/consensus-mechanisms/pos/withdrawal-credentials/) `0x00` ban đầu. Quy tắc này áp dụng khi một khoản tiền gửi được xử lý, vì vậy nó cũng bao gồm các khoản tiền gửi vẫn đang chờ khi bản nâng cấp kích hoạt. Theo đặc tả kỹ thuật hiện tại, ETH trong một khoản tiền gửi bị từ chối sẽ không thể phục hồi được. Các trình xác thực `0x00` hiện tại không bị ảnh hưởng: họ có thể tiếp tục xác thực, nhận tiền nạp thêm và chuyển sang thông tin xác thực rút tiền ở lớp thực thi.
- **Dọn dẹp Chuỗi Beacon ([EIP-8015](https://eips.ethereum.org/EIPS/eip-8015))**: Loại bỏ các trường tiền gửi cũ và `eth1data` khỏi Chuỗi Beacon không còn cần thiết nữa kể từ khi các khoản tiền gửi được chuyển vào giao thức trong [Pectra](/roadmap/pectra/).

### Ai đăng ký khóa {#registration}

Có hai vai trò liên quan, và chúng có thể thuộc về những người khác nhau:

- **Người vận hành** chạy trình xác thực, và chuẩn bị khóa hậu lượng tử mới.
- **Người kiểm soát địa chỉ rút tiền** ủy quyền cho việc đăng ký. Nó phải được gửi từ địa chỉ trong thông tin xác thực rút tiền của trình xác thực.

Các trình xác thực có thông tin xác thực rút tiền `0x01` hoặc `0x02` có thể đăng ký. Các trình xác thực vẫn có thông tin xác thực `0x00` phải chuyển sang thông tin xác thực rút tiền ở lớp thực thi trước.

Điều gì xảy ra với các trình xác thực không đăng ký được quyết định bởi Izar, không phải Heze. [Bản nháp Izar hiện tại (EIP-8558)](https://eips.ethereum.org/EIPS/eip-8558) sẽ chỉ giữ cho một trình xác thực hoạt động nếu nó có một đăng ký đã chung cuộc hoặc một sự hợp nhất hợp lệ vào một trình xác thực khác. Những trình xác thực khác sẽ bị thoát. Một trình xác thực bị thoát với thông tin xác thực `0x00` không có địa chỉ rút tiền, vì vậy tiền của nó sẽ bị khóa. Thời hạn đăng ký và các quy tắc cho việc đăng ký muộn vẫn đang được để ngỏ.

Việc đăng ký chưa diễn ra. [Kiểm tra thông báo dành cho các trình xác thực](/staking/#validator-notice).

## Giao dịch khung, được lên kế hoạch cho Bogotá {#frame-transactions}

<EipTag upgrade="bogota" id={8141} />

Giao dịch khung (EIP-8141) giới thiệu một loại giao dịch tách biệt các bước kiểm tra ủy quyền, phê duyệt thanh toán Gas và thực hiện các hành động được yêu cầu.

Hầu hết các tài khoản Ethereum hiện nay đều dựa vào chữ ký từ một khóa riêng tư duy nhất để gửi giao dịch. [Trừu tượng hóa tài khoản](/roadmap/account-abstraction/) đã cho phép người dùng áp dụng các quy tắc ví linh hoạt hơn thông qua hợp đồng thông minh và các công cụ khác. Giao dịch khung xây dựng dựa trên công việc đó bằng cách cho phép các tài khoản xác định cách các giao dịch được phê duyệt và cách phí được thanh toán trong giao thức.

Điều này mang lại cho các nhà phát triển ví sự linh hoạt hơn để hỗ trợ các tính năng như luân chuyển khóa, nhiều phê duyệt, gom lô các hành động và thanh toán phí giao dịch thay cho người dùng. Nó cũng cung cấp một lộ trình để các tài khoản áp dụng các cơ chế chữ ký được thiết kế để chống lại các cuộc tấn công lượng tử.

Các ví và giao dịch hiện tại không tự động trở nên kháng lượng tử khi Bogotá kích hoạt. Các tài khoản phải chọn tham gia, các ví sẽ cần hỗ trợ loại giao dịch mới và các cơ chế di chuyển, và các ứng dụng dựa trên chữ ký tài khoản ban đầu có thể cần thay đổi. Đối với quá trình chuyển đổi mạng lưới rộng hơn, hãy xem [kế hoạch hậu lượng tử của Ethereum](https://pq.ethereum.org/plan/).

## Các thay đổi khác được lên kế hoạch cho Bogotá {#other-scheduled-changes}

Việc áp dụng một loại chữ ký mới và ngừng hoạt động khóa cũ là các bước riêng biệt. Khóa ban đầu của một tài khoản có thể được sử dụng trong các giao dịch và trong các hợp đồng kiểm tra chữ ký, và mỗi con đường đều có đề xuất riêng.

- **Ngừng hoạt động khóa ban đầu của tài khoản ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Cho phép một tài khoản sử dụng mã ví được ủy quyền tắt vĩnh viễn quyền gửi giao dịch của khóa ban đầu, trong khi vẫn có thể cập nhật sự ủy quyền đó.
- **Hạn chế khôi phục chữ ký cũ ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Thay đổi cách hàm khôi phục chữ ký của giao thức (`ecrecover`) xử lý các tài khoản đã di chuyển, để các khóa cũ của chúng không thể tiếp tục ủy quyền các hành động trong các ứng dụng phụ thuộc vào nó. Các hợp đồng có mã xác minh chữ ký riêng không được bao gồm và cần được chú ý riêng.
- **Dành riêng một lệnh EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Dành riêng một mã lệnh cho các tiện ích mở rộng được sử dụng bởi các mạng lưới EVM bên ngoài Mạng chính Ethereum. Nó không thêm hành vi mới nào vào Mạng chính.

Một đề xuất xa hơn, VOUCH ([EIP-8565](https://eips.ethereum.org/EIPS/eip-8565)), sẽ cho phép một tài khoản đã di chuyển chấp thuận các chữ ký đơn lẻ cho các hợp đồng chỉ chấp nhận `ecrecover`. Nó đang được thử nghiệm trên một mạng phát triển, nhưng chưa được xác nhận cho một bản nâng cấp.

### Điều gì xảy ra với SELFDESTRUCT {#selfdestruct}

Thay đổi này không loại bỏ `SELFDESTRUCT`. Các nhà phát triển cốt lõi [đã từ bỏ kế hoạch vô hiệu hóa nó](https://forkcast.org/calls/acde/252/) (EIP-4758) khỏi bản nâng cấp này. Thay vào đó, [bản nháp EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) thêm một quy tắc hẹp hơn, hiện chưa có hiệu lực: nếu tài khoản gửi một giao dịch khung gọi `SELFDESTRUCT`, nó sẽ giữ lại nonce, mã và lưu trữ của mình, trong khi số dư của nó vẫn sẽ chuyển đến người thụ hưởng. Mọi tài khoản khác sẽ hoạt động như hiện tại.

## Quyết định về phạm vi và thử nghiệm {#scope}

Các nguồn cũ hơn vẫn mô tả Hegotá là một bản nâng cấp, bao gồm [Hegotá meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081), có trước quyết định ngày 29 tháng 12. Khi chúng khác với [kế hoạch đã được sửa đổi](#stages), cuộc gọi của nhà phát triển cốt lõi là mới hơn. Forkcast hiện theo dõi [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) và [Bogotá](https://forkcast.org/upgrade/bogota/) như các bản nâng cấp riêng biệt.

Tại [cuộc gọi All Core Devs Execution vào ngày 17 tháng 12 năm 2026](https://forkcast.org/calls/acde/251/), các nhà phát triển cốt lõi đã lên lịch cho EIP-7851, EIP-8151 và EIP-8163 và từ chối hầu hết các ứng cử viên khác, bao gồm đề xuất ngưỡng quét của trình xác thực (EIP-8148) và hai thay đổi EVM từ đánh giá bảo mật Glamsterdam (EIP-8455 và EIP-8456). Các trình xác minh chữ ký bổ sung vẫn đang được thảo luận và không được bao gồm theo mặc định. Các nhà phát triển cốt lõi đã đề xuất đóng băng đặc tả kỹ thuật Bogotá vào khoảng thời gian diễn ra hội thảo từ ngày 16–18 tháng 1 năm 2027.

Mạng phát triển lớp thực thi và lớp đồng thuận chung đầu tiên (hegota-devnet-0) [đã ra mắt vào ngày 14 tháng 12 năm 2026](https://forkcast.org/calls/acdt/107/). Nó thử nghiệm các giao dịch khung, đăng ký khóa hậu lượng tử, dọn dẹp Chuỗi Beacon, thay đổi trình xác thực `0x00`, EIP-7851 và EIP-8151. Mạng thứ hai, [hegota-devnet-1](https://dora.hegota-devnet-1.ethpandaops.io/), đã ra mắt vào ngày 29 tháng 12 năm 2026. Cả hai đều được đặt tên trước khi kế hoạch thay đổi.

Các tính năng được lên lịch là kế hoạch hiện tại. Chúng vẫn có thể thay đổi trong quá trình thử nghiệm trước sự kích hoạt.

## FOCIL {#focil}

Danh sách bao gồm bắt buộc theo lựa chọn phân nhánh (FOCIL, EIP-7805) trước đây đã được đề xuất làm tính năng tiêu điểm ở lớp đồng thuận của Hegotá để cải thiện [khả năng chống kiểm duyệt](/roadmap/security/#censorship-resistance). Các nhà phát triển cốt lõi [đã từ chối FOCIL cho Hegotá vào ngày 10 tháng 12 năm 2026](https://forkcast.org/calls/acdc/193/) sau khi những người ủng hộ nó rút lại sự hỗ trợ cho việc đưa nó vào bản nâng cấp này.

## Đọc thêm {#further-reading}

- [Cuộc gọi All Core Devs Execution #252](https://forkcast.org/calls/acde/252/) — quyết định ngày 29 tháng 12 năm 2026 về việc tách biệt các bản nâng cấp
- [Đặc tả kỹ thuật EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — đăng ký tài liệu hậu lượng tử
- [Đặc tả kỹ thuật EIP-8558](https://eips.ethereum.org/EIPS/eip-8558) — PQ Orbit, thiết kế nháp cho Izar
- [Đặc tả kỹ thuật EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — giao dịch khung
- Forkcast: [Heze](https://forkcast.org/upgrade/heze/), [Izar](https://forkcast.org/upgrade/izar/) và [Bogotá](https://forkcast.org/upgrade/bogota/) — các đề xuất và các cột mốc thử nghiệm cho từng bản nâng cấp
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — phạm vi của bản nâng cấp kết hợp ban đầu
- [Quá trình chuyển đổi hậu lượng tử của Ethereum](https://pq.ethereum.org/transition/) — công việc được lên kế hoạch qua các bản nâng cấp trong tương lai
- [Lộ trình Ethereum](/roadmap/)

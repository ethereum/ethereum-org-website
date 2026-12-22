---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá là bản nâng cấp Ethereum được lên kế hoạch sau Glamsterdam. Khám phá các thay đổi được lên kế hoạch cho ví, trình xác thực và mạng lưới, đồng thời theo dõi tiến độ của bản nâng cấp."
lang: vi
template: upgrade
---

Hegotá là bản nâng cấp mạng lưới [Ethereum](/) dự kiến sẽ diễn ra sau [Glamsterdam](/roadmap/glamsterdam/). Tên của nó kết hợp "Bogotá" (bản nâng cấp lớp thực thi, được đặt theo tên một địa điểm tổ chức Devcon trước đây) và "Heze" (bản nâng cấp lớp đồng thuận, được đặt theo tên một ngôi sao).

Hegotá tập trung vào việc giúp các tài khoản có thể chuyển sang xác thực kháng lượng tử và chuẩn bị cho các trình xác thực đối với một thay đổi sau này về chữ ký của họ. Giao dịch khung (Frame transactions) là tính năng chính được lên lịch cho bản nâng cấp. Mạng phát triển lớp thực thi và lớp đồng thuận chung đầu tiên (hegota-devnet-0) [đã ra mắt vào ngày 14 tháng 12 năm 2026](https://forkcast.org/calls/acdt/107/). Quá trình thử nghiệm đang được tiến hành, và một số phần của đặc tả kỹ thuật cũng như phạm vi vẫn đang được giải quyết.

Hegotá chưa có ngày kích hoạt Mạng chính được xác nhận. Trong [bản cập nhật ngày 8 tháng 12 năm 2026](https://blog.ethereum.org/2026/12/08/pqai-2), Tổ chức Ethereum đã ủng hộ việc phát hành vào quý 1 năm 2027 để mang các biện pháp bảo vệ hậu lượng tử đến lớp thực thi. [Lộ trình](/roadmap/) hiển thị ước tính làm việc hiện tại từ [Forkcast](https://forkcast.org/upgrade/hegota/), có thể khác với mục tiêu đó. Việc chuyển đổi sang chữ ký đồng thuận hậu lượng tử đang được thiết kế riêng biệt.

## Giao dịch khung {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Giao dịch khung (EIP-8141) giới thiệu một loại giao dịch tách biệt các bước kiểm tra ủy quyền, phê duyệt thanh toán Gas và thực hiện các hành động được yêu cầu.

Hầu hết các tài khoản Ethereum hiện nay đều dựa vào chữ ký từ một khóa riêng tư duy nhất để gửi giao dịch. [Trừu tượng hóa tài khoản](/roadmap/account-abstraction/) đã cho phép người dùng áp dụng các quy tắc ví linh hoạt hơn thông qua hợp đồng thông minh và các công cụ khác. Giao dịch khung xây dựng dựa trên công việc đó bằng cách cho phép các tài khoản xác định cách các giao dịch được phê duyệt và cách phí được thanh toán trong giao thức.

Điều này mang lại cho các nhà phát triển ví sự linh hoạt hơn để hỗ trợ các tính năng như luân chuyển khóa, nhiều phê duyệt, gom lô các hành động và thanh toán phí giao dịch thay cho người dùng. Nó cũng cung cấp một lộ trình để các tài khoản áp dụng các cơ chế chữ ký được thiết kế để chống lại các cuộc tấn công lượng tử.

Các ví và giao dịch hiện tại không tự động trở nên kháng lượng tử khi Hegotá kích hoạt. Các ví sẽ cần hỗ trợ loại giao dịch mới và các cơ chế di chuyển, và các ứng dụng dựa trên chữ ký tài khoản ban đầu có thể cần thay đổi. Đối với quá trình chuyển đổi mạng lưới rộng hơn, hãy xem [kế hoạch hậu lượng tử của Ethereum](https://pq.ethereum.org/plan/).

## Các thay đổi khác đã được lên lịch {#other-scheduled-changes}

- **Đăng ký khóa hậu lượng tử (EIP-8483)**: Cho phép các [trình xác thực](/glossary/#validator) có thông tin xác thực rút tiền ở lớp thực thi và các trình tạo block đăng ký tài liệu cho xác thực hậu lượng tử trước một bản nâng cấp đồng thuận trong tương lai. Việc đăng ký một khóa không thay đổi cách các trình xác thực hoặc trình tạo block ký hiện tại.
- **Không có trình xác thực 0x00 mới (EIP-8365)**: Ngăn chặn việc tạo các trình xác thực mới với [thông tin xác thực rút tiền](/staking/withdrawals/) `0x00` ban đầu. Theo đặc tả kỹ thuật hiện tại, ETH được nạp để tạo một trình xác thực như vậy sẽ không thể phục hồi được. Các trình xác thực `0x00` hiện tại có thể tiếp tục xác thực, nhận tiền nạp thêm và cập nhật thông tin xác thực của họ.
- **Dọn dẹp Chuỗi Beacon (EIP-8015)**: Loại bỏ các trường tiền gửi cũ và `eth1data` khỏi Chuỗi Beacon không còn cần thiết nữa kể từ khi các khoản tiền gửi được chuyển vào giao thức trong [Pectra](/roadmap/pectra/).
- **Ngừng hoạt động khóa ban đầu của tài khoản ([EIP-7851](https://eips.ethereum.org/EIPS/eip-7851))**: Cho phép một tài khoản sử dụng mã ví được ủy quyền tắt vĩnh viễn quyền gửi giao dịch của khóa ban đầu, trong khi vẫn có thể cập nhật sự ủy quyền đó.
- **Hạn chế khôi phục chữ ký cũ ([EIP-8151](https://eips.ethereum.org/EIPS/eip-8151))**: Thay đổi cách hàm khôi phục chữ ký của giao thức (`ecrecover`) xử lý các tài khoản đã di chuyển, để các khóa cũ của chúng không thể tiếp tục ủy quyền các hành động trong ứng dụng trừ khi mã của tài khoản chấp nhận chữ ký. Một số ứng dụng phụ thuộc vào hàm này có thể cần thay đổi.
- **Dành riêng một lệnh EVM ([EIP-8163](https://eips.ethereum.org/EIPS/eip-8163))**: Dành riêng một mã lệnh cho các tiện ích mở rộng được sử dụng bởi các mạng lưới EVM bên ngoài Mạng chính Ethereum. Nó không thêm hành vi mới nào vào Mạng chính.

[Cách chữ ký của trình xác thực bảo vệ mạng lưới](/roadmap/security/quantum-resistance/#protecting-the-network)

## Còn gì khác trong Hegotá {#scope}

Tại [cuộc gọi All Core Devs Execution vào ngày 17 tháng 12 năm 2026](https://forkcast.org/calls/acde/251/), các nhà phát triển cốt lõi đã lên lịch cho EIP-7851, EIP-8151 và EIP-8163 và từ chối hầu hết các ứng cử viên khác, bao gồm đề xuất ngưỡng quét của trình xác thực (EIP-8148) và hai thay đổi EVM từ đánh giá bảo mật Glamsterdam (EIP-8455 và EIP-8456). Các trình xác minh chữ ký bổ sung vẫn đang được thảo luận và không được bao gồm theo mặc định.

Mạng phát triển Hegotá đầu tiên thử nghiệm các giao dịch khung, đăng ký khóa hậu lượng tử, dọn dẹp chuỗi Beacon, thay đổi trình xác thực `0x00`, EIP-7851 và EIP-8151.

Theo dõi [Hegotá trên Forkcast](https://forkcast.org/upgrade/hegota/) để biết trạng thái bao gồm mới nhất và các cột mốc thử nghiệm. Các tính năng được lên lịch là kế hoạch hiện tại; chúng vẫn có thể thay đổi trong quá trình thử nghiệm trước sự kích hoạt.

## FOCIL {#focil}

Danh sách bao gồm bắt buộc theo lựa chọn phân nhánh (FOCIL, EIP-7805) trước đây đã được đề xuất làm tính năng tiêu điểm ở lớp đồng thuận của Hegotá để cải thiện [khả năng chống kiểm duyệt](/roadmap/security/#censorship-resistance). Các nhà phát triển cốt lõi [đã từ chối FOCIL cho Hegotá vào ngày 10 tháng 12 năm 2026](https://forkcast.org/calls/acdc/193/) sau khi những người ủng hộ nó rút lại sự hỗ trợ cho việc đưa nó vào bản nâng cấp này.

## Đọc thêm {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota/) — trạng thái trực tiếp của các đề xuất và các cột mốc thử nghiệm
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081) — phạm vi kỹ thuật của bản nâng cấp
- [Đặc tả kỹ thuật EIP-8141](https://eips.ethereum.org/EIPS/eip-8141) — giao dịch khung
- [Đặc tả kỹ thuật EIP-8483](https://eips.ethereum.org/EIPS/eip-8483) — đăng ký tài liệu hậu lượng tử
- [Quá trình chuyển đổi hậu lượng tử của Ethereum](https://pq.ethereum.org/transition/) — công việc được lên kế hoạch qua các bản nâng cấp trong tương lai
- [Lộ trình Ethereum](/roadmap/)

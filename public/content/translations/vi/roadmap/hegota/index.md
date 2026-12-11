---
title: "Hegotá"
metaTitle: "Heze-Bogotá (Hegotá)"
description: "Hegotá là bản nâng cấp Ethereum được lên kế hoạch sau Glamsterdam. Tìm hiểu về giao dịch khung, cho phép các tài khoản áp dụng các loại chữ ký mới và các thay đổi khác đã được lên lịch cho đến nay."
lang: vi
template: upgrade
---

Hegotá là bản nâng cấp mạng lưới [Ethereum](/) dự kiến sẽ diễn ra sau [Glamsterdam](/roadmap/glamsterdam/). Nó được đặt tên từ sự kết hợp của "Bogotá" (bản nâng cấp lớp thực thi, được đặt theo tên một địa điểm tổ chức Devcon trước đây) và "Heze" (bản nâng cấp lớp đồng thuận, được đặt theo tên một ngôi sao).

Hegotá đang trong giai đoạn lập kế hoạch ban đầu. Cho đến nay, có bốn thay đổi được lên lịch để đưa vào, dẫn đầu là các giao dịch khung, nhưng phạm vi đầy đủ và ngày kích hoạt vẫn chưa được quyết định.

Trong một [bản cập nhật ngày 8 tháng 12](https://blog.ethereum.org/2026/12/08/pqai-2), Tổ chức Ethereum cho biết họ ủng hộ việc nhắm mục tiêu vào quý đầu tiên của năm 2027 cho Hegotá trên Mạng chính, nhằm mang lại các biện pháp bảo vệ hậu lượng tử cho lớp thực thi của Ethereum. Một đề xuất riêng biệt về bảo vệ hậu lượng tử trên lớp đồng thuận trong cùng quý vẫn đang được phát triển. Đây là những mục tiêu, không phải là ngày kích hoạt đã được xác nhận.

## Giao dịch khung {#frame-transactions}

<EipTag upgrade="hegota" id={8141} />

Giao dịch khung (EIP-8141) cho phép một [tài khoản](/glossary/#account) tự quyết định điều gì được coi là một giao dịch hợp lệ, thay vì giao thức khăng khăng yêu cầu một cơ chế chữ ký cố định.

Ngày nay, mọi giao dịch đều được ủy quyền theo cùng một cách: một chữ ký, từ một khóa. [Tài khoản hợp đồng thông minh](/roadmap/account-abstraction/) giải quyết vấn đề đó bằng cách định tuyến các giao dịch thông qua cơ sở hạ tầng bổ sung, điều này gây tốn Gas và thêm các thành phần phức tạp có thể gặp lỗi.

Một giao dịch khung chuyển việc kiểm tra vào chính tài khoản đó. Tài khoản chạy logic xác minh của riêng nó, vì vậy các khả năng hiện đang cần cơ sở hạ tầng bổ sung đó — khôi phục xã hội, giới hạn chi tiêu, yêu cầu nhiều phê duyệt, cho phép người khác trả Gas — trở thành những thứ mà giao thức hỗ trợ trực tiếp.

Bởi vì tài khoản chọn các quy tắc của riêng mình, nó cũng có thể chọn một cơ chế chữ ký mà máy tính lượng tử không thể phá vỡ. Điều đó làm cho đây trở thành một bước tiến tới [khả năng kháng lượng tử](/roadmap/security/#quantum-resistance) cũng như các ví tốt hơn.

## Các thay đổi khác đã được lên lịch {#other-scheduled-changes}

- **Đăng ký khóa hậu lượng tử (EIP-8483)**: Cho phép các [trình xác thực](/glossary/#validator) và trình tạo block đăng ký một khóa công khai kháng lượng tử trước khi chuyển đổi sang các chữ ký hậu lượng tử trong tương lai. Việc đăng ký một khóa tự nó không kích hoạt bất cứ điều gì.
- **Không có trình xác thực 0x00 mới (EIP-8365)**: Ngăn chặn việc tạo các trình xác thực mới với `0x00` [thông tin xác thực rút tiền](/staking/withdrawals/) ban đầu. Sau bản nâng cấp, một khoản tiền gửi nhằm tạo ra một trình xác thực sẽ không tạo ra trình xác thực nào, và các nhà phát triển cốt lõi [đã đồng ý rằng số ETH đó sẽ bị đốt](https://forkcast.org/calls/acdc/193/). Các trình xác thực `0x00` hiện tại vẫn tiếp tục hoạt động và vẫn có thể cập nhật thông tin xác thực của họ.
- **Dọn dẹp Chuỗi Beacon (EIP-8015)**: Loại bỏ các trường tiền gửi cũ và `eth1data` khỏi Chuỗi Beacon không còn cần thiết nữa kể từ khi các khoản tiền gửi được chuyển vào Giao thức trong [Pectra](/roadmap/pectra/).

## Còn gì khác trong Hegotá {#scope}

Phạm vi đầy đủ vẫn chưa được quyết định. Các nhà phát triển cốt lõi [nhắm đến việc hoàn thiện nó vào tháng 12 năm 2026](https://forkcast.org/calls/acde/250/). Xem các tài nguyên bên dưới để biết trạng thái của từng đề xuất.

Các đề xuất hiện đang được xem xét để đưa vào bao gồm EIP-3298, EIP-4758, EIP-5920, EIP-7668, EIP-7709, EIP-7906, EIP-7979, EIP-8077, EIP-8116, EIP-8131, EIP-8148, EIP-8151, EIP-8163, EIP-8250, EIP-8253, EIP-8272, EIP-8279, EIP-8298 và EIP-8360. Việc được xem xét có nghĩa là các nhóm client đang đánh giá một đề xuất, không có nghĩa là nó sẽ được phát hành trong Hegotá.

## Tính năng chính: FOCIL {#focil}

Danh sách đưa vào bắt buộc theo lựa chọn phân nhánh (FOCIL, hoặc EIP-7805) đã được đề xuất làm tính năng nổi bật trên lớp đồng thuận của Hegotá. Các nhà phát triển cốt lõi [đã từ chối FOCIL cho Hegotá vào ngày 10 tháng 12 năm 2026](https://forkcast.org/calls/acdc/193/) sau khi những người ủng hộ nó rút lại sự hỗ trợ, vì vậy nó không còn là một phần của bản nâng cấp này nữa.

FOCIL liên quan đến [khả năng chống kiểm duyệt](/roadmap/security/#censorship-resistance): đảm bảo rằng một giao dịch hợp lệ được đưa vào một khối ngay cả khi những người tạo khối muốn loại bỏ nó. Nó sẽ phân tán quyết định đó cho nhiều trình xác thực. Một ủy ban sẽ đề xuất một danh sách các giao dịch cần được đưa vào, và các quy tắc của Giao thức sẽ bắt buộc trình tạo block phải tôn trọng các danh sách đó.

## Đọc thêm {#further-reading}

- [Forkcast: Hegotá](https://forkcast.org/upgrade/hegota) — trạng thái cập nhật liên tục của mọi đề xuất
- [Hegotá Meta EIP (EIP-8081)](https://eips.ethereum.org/EIPS/eip-8081)
- [Đặc tả kỹ thuật EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)
- [Đặc tả kỹ thuật EIP-8483](https://eips.ethereum.org/EIPS/eip-8483)
- [Đặc tả kỹ thuật EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)
- [Lộ trình Ethereum](/roadmap/)

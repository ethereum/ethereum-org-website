---
title: Tách biệt người đề xuất và người xây dựng
description: "Tìm hiểu cách thức và lý do tại sao các trình xác thực Ethereum tách biệt việc tạo khối khỏi việc đề xuất khối, và cách PBS được tích hợp (ePBS) đưa điều này vào giao thức."
lang: vi
template: roadmap
---

Trong [Ethereum](/), một trình xác thực được chọn để đề xuất một khối trong mỗi khe. Một người đề xuất có thể tạo khối cục bộ hoặc lấy một khối từ một trình xây dựng chuyên biệt. Sự phân chia này được gọi là **tách biệt người đề xuất và người xây dựng (PBS)**. Trên Mạng chính hiện nay, các trình xác thực có thể sử dụng [MEV-Boost](https://github.com/flashbots/mev-boost) để nhận các giá thầu thông qua các rơ-le bên ngoài giao thức Ethereum.

Việc đưa PBS vào giao thức (ePBS) rất quan trọng vì một số lý do. Thứ nhất, nó có thể hoạt động cùng với các danh sách bao gồm để chống lại việc kiểm duyệt giao dịch ở cấp độ giao thức. Thứ hai, nó ngăn chặn các trình xác thực nghiệp dư bị vượt mặt bởi các tổ chức có khả năng tối ưu hóa lợi nhuận từ việc tạo khối của họ tốt hơn. Thứ ba, nó giúp mở rộng quy mô Ethereum bằng cách kích hoạt các bản nâng cấp danksharding.

## PBS và khả năng chống kiểm duyệt {#pbs-and-censorship-resistance}

Việc tách biệt việc tạo khối khỏi việc đề xuất khối tự nó không ngăn chặn được sự kiểm duyệt. Các danh sách bao gồm là một cách để làm cho các trình xây dựng khó bỏ qua các giao dịch hợp lệ hơn.

Theo các danh sách bao gồm được thực thi bằng lựa chọn phân nhánh ([FOCIL](/roadmap/hegota/#focil), [EIP-7805](https://eips.ethereum.org/EIPS/eip-7805)), một ủy ban các trình xác thực công bố danh sách các giao dịch từ các bể giao dịch cục bộ của họ. Các trình xác thực chứng thực sẽ kiểm tra xem khối có bao gồm các giao dịch đủ điều kiện từ các danh sách mà họ nhận được kịp thời hay không. FOCIL đã được đề xuất cho bản nâng cấp Hegotá, nhưng các nhà phát triển cốt lõi đã từ chối nó cho Hegotá vào tháng 12 năm 2026.

[Các mempool được mã hóa](https://www.youtube.com/watch?v=fHDjgFcha0M&list=PLpktWkixc1gUqkyc1-iE6TT0RWQTBJELe&index=3) cũng có thể khiến các trình xây dựng và người đề xuất không thể biết họ đang đưa những giao dịch nào vào một khối cho đến khi khối đó đã được phát sóng.

<ExpandableCard title="PBS giải quyết những loại kiểm duyệt nào?" eventCategory="/roadmap/pbs" eventName="clicked what kinds of censorship does PBS solve?">

Các tổ chức quyền lực có thể gây áp lực buộc các trình xác thực phải kiểm duyệt các giao dịch đến hoặc đi từ các địa chỉ nhất định. Các trình xác thực tuân thủ áp lực này bằng cách phát hiện các địa chỉ bị đưa vào danh sách đen trong bể giao dịch của họ và loại bỏ chúng khỏi các khối mà họ đề xuất. Sau PBS, điều này sẽ không còn khả thi nữa vì người đề xuất khối sẽ không biết họ đang phát sóng những giao dịch nào trong các khối của mình. Việc tuân thủ các quy tắc kiểm duyệt có thể quan trọng đối với một số cá nhân hoặc ứng dụng nhất định, ví dụ như khi nó được luật hóa trong khu vực của họ. Trong những trường hợp này, việc tuân thủ diễn ra ở cấp độ ứng dụng, trong khi giao thức vẫn không cần cấp phép và không bị kiểm duyệt.

</ExpandableCard>

## PBS và MEV {#pbs-and-mev}

**Giá trị có thể trích xuất tối đa (MEV)** đề cập đến việc các trình xác thực tối đa hóa lợi nhuận của họ bằng cách sắp xếp các giao dịch một cách có lợi. Các ví dụ phổ biến bao gồm kinh doanh chênh lệch giá trên các sàn giao dịch phi tập trung (ví dụ: chạy trước một lệnh bán hoặc mua lớn) hoặc xác định các cơ hội để thanh lý các vị thế tài chính phi tập trung (DeFi). Việc tối đa hóa MEV yêu cầu kiến thức kỹ thuật tinh vi và phần mềm tùy chỉnh được gắn vào các trình xác thực thông thường, khiến cho các nhà điều hành tổ chức có nhiều khả năng vượt trội hơn các cá nhân và trình xác thực nghiệp dư trong việc trích xuất MEV. Điều này có nghĩa là lợi nhuận đặt cọc có khả năng cao hơn với các nhà điều hành tập trung, tạo ra một lực lượng tập trung hóa làm nản lòng việc đặt cọc tại nhà.

PBS giải quyết vấn đề này bằng cách cấu hình lại tính kinh tế của MEV. Thay vì người đề xuất khối tự thực hiện việc tìm kiếm MEV của riêng họ, họ chỉ cần chọn một khối từ nhiều khối được cung cấp cho họ bởi các trình tạo block. Các trình tạo block có thể đã thực hiện trích xuất MEV tinh vi, nhưng phần thưởng cho việc đó lại thuộc về người đề xuất khối. Điều này có nghĩa là ngay cả khi một nhóm nhỏ các trình tạo block chuyên biệt thống trị việc trích xuất MEV, phần thưởng cho việc đó có thể thuộc về bất kỳ trình xác thực nào trên mạng lưới, bao gồm cả những người đặt cọc cá nhân tại nhà.

<ExpandableCard title="Tại sao việc tập trung hóa quá trình xây dựng khối lại ổn?" eventCategory="/roadmap/pbs" eventName="clicked why is it OK to centralize block building?">

Các cá nhân có thể được khuyến khích đặt cọc với các pool thay vì tự mình đặt cọc do phần thưởng được nâng cao từ các chiến lược MEV tinh vi. Việc tách biệt việc tạo khối khỏi đề xuất khối có nghĩa là MEV được trích xuất sẽ được phân phối cho nhiều trình xác thực hơn thay vì tập trung vào người tìm kiếm MEV hiệu quả nhất. Đồng thời, việc cho phép các trình tạo block chuyên biệt tồn tại sẽ gỡ bỏ gánh nặng tạo khối khỏi các cá nhân, và cũng ngăn chặn các cá nhân đánh cắp MEV cho riêng họ, trong khi tối đa hóa số lượng các trình xác thực cá nhân, độc lập có thể kiểm tra xem các khối có trung thực hay không. Khái niệm quan trọng là "sự bất đối xứng giữa trình chứng minh và trình xác minh" (prover-verifier asymmetry), đề cập đến ý tưởng rằng việc sản xuất khối tập trung là ổn miễn là có một mạng lưới các trình xác thực mạnh mẽ và phi tập trung tối đa có khả năng chứng minh các khối là trung thực. Sự phi tập trung là một phương tiện, không phải là mục tiêu cuối cùng - điều chúng ta muốn là các khối trung thực.
</ExpandableCard>

## PBS và Danksharding {#pbs-and-danksharding}

danksharding là cách Ethereum sẽ mở rộng quy mô lên >100.000 giao dịch mỗi giây và giảm thiểu phí cho người dùng Rollup. Nó dựa vào PBS vì nó làm tăng khối lượng công việc cho các trình tạo block, những người sẽ phải xử lý lượng khối dữ liệu lớn hơn nhiều trong mỗi khe. Điều này có thể sẽ yêu cầu các trình xây dựng chuyên biệt có thể dành phần cứng khá đáng kể cho nhiệm vụ này. Tuy nhiên, trong tình hình hiện tại, việc tạo khối có thể ngày càng trở nên tập trung xung quanh các nhà điều hành tinh vi và mạnh mẽ hơn do việc trích xuất MEV. Tách biệt người đề xuất và người xây dựng (PBS) là một cách để chấp nhận thực tế này và ngăn chặn nó tạo ra lực lượng tập trung hóa đối với việc xác thực khối (phần quan trọng) hoặc việc phân phối các phần thưởng đặt cọc. Một lợi ích phụ tuyệt vời là các trình tạo block chuyên biệt cũng sẵn sàng và có khả năng đảm nhận thêm công việc dữ liệu mà danksharding yêu cầu.

## Tiến độ hiện tại {#current-progress}

Tách biệt người đề xuất và người xây dựng được tích hợp (ePBS, [EIP-7732](https://eips.ethereum.org/EIPS/eip-7732)) đưa sự phân chia này vào giao thức. Đây là một tính năng nổi bật của [bản nâng cấp Glamsterdam](/roadmap/glamsterdam/#epbs). Xem [trang Glamsterdam](/roadmap/glamsterdam/) để biết lịch trình mạng thử nghiệm và Mạng chính hiện tại.

## Đọc thêm {#further-reading}

- [Tình trạng nghiên cứu: khả năng chống kiểm duyệt dưới PBS](https://notes.ethereum.org/@vbuterin/pbs_censorship_resistance)
- [Các thiết kế thị trường phí thân thiện với PBS](https://ethresear.ch/t/proposer-block-builder-separation-friendly-fee-market-designs/9725)
- [PBS và khả năng chống kiểm duyệt](https://notes.ethereum.org/@fradamt/H1TsYRfJc#Secondary-auctions)
- [Danh sách đưa vào (Inclusion lists)](https://notes.ethereum.org/@fradamt/forward-inclusion-lists)
- [EIP-7732: Tách biệt người đề xuất và người xây dựng (PBS) được tích hợp](https://eips.ethereum.org/EIPS/eip-7732)
- [EIP-7805: Danh sách bao gồm được thực thi bằng lựa chọn phân nhánh (FOCIL)](https://eips.ethereum.org/EIPS/eip-7805)

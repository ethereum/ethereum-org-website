---
title: "Mở rộng quy mô Ethereum"
description: "Các bản cuộn gộp các giao dịch lại với nhau ngoài chuỗi, giúp giảm chi phí cho người dùng. Các khối dữ liệu, được thêm vào cùng với Proto-Danksharding và được mở rộng với PeerDAS, làm cho dữ liệu mà các Rollup đăng lên Ethereum rẻ hơn rất nhiều."
lang: vi
image: /images/roadmap/roadmap-transactions.png
alt: "Lộ trình Ethereum"
template: roadmap
---

Ethereum được mở rộng quy mô bằng cách sử dụng [các lớp 2](/layer-2/learn/#how-does-layer-2-work) (còn được gọi là các Rollup), chúng gom các giao dịch lại với nhau và gửi kết quả đến Ethereum. Các Rollup đã làm cho các giao dịch rẻ hơn so với trên Mạng chính Ethereum và có thể tối ưu hóa chúng hơn nữa để giảm chi phí cho người dùng cuối. Các Rollup cũng dựa vào một số thành phần tập trung mà các nhà phát triển có thể loại bỏ khi các Rollup trưởng thành.

## Làm cho dữ liệu rẻ hơn {#making-data-cheaper}

Các bản cuộn thu thập số lượng lớn các giao dịch, thực thi chúng và gửi kết quả đến Ethereum. Điều này tạo ra rất nhiều dữ liệu cần được cung cấp công khai để bất kỳ ai cũng có thể tự mình thực thi các giao dịch và xác minh rằng người vận hành Rollup đã trung thực. Nếu ai đó phát hiện ra sự khác biệt, họ có thể đưa ra một thử thách.

### Proto-Danksharding {#proto-danksharding}

Dữ liệu Rollup trước đây đã được lưu trữ vĩnh viễn trên Ethereum, điều này rất tốn kém. Hơn 90% chi phí giao dịch mà người dùng phải trả trên các bản cuộn là do việc lưu trữ dữ liệu này. Để giảm chi phí giao dịch, chúng ta có thể chuyển dữ liệu vào một kho lưu trữ 'khối dữ liệu' tạm thời mới. Các khối dữ liệu rẻ hơn vì chúng không tồn tại vĩnh viễn; chúng sẽ bị xóa khỏi Ethereum khi không còn cần thiết nữa. Việc lưu trữ dữ liệu Rollup dài hạn trở thành trách nhiệm của những người cần nó, chẳng hạn như những người vận hành Rollup, các sàn giao dịch, các dịch vụ lập chỉ mục, v.v. Việc thêm các giao dịch khối dữ liệu vào Ethereum là một phần của bản nâng cấp được gọi là "Proto-Danksharding".

Với Proto-Danksharding, có thể thêm nhiều khối dữ liệu vào các khối Ethereum. Điều này cho phép tăng đáng kể (>100 lần) thông lượng của Ethereum và giảm chi phí giao dịch.

### Danksharding {#danksharding}

Giai đoạn thứ hai của việc mở rộng dữ liệu khối dữ liệu rất phức tạp vì nó đòi hỏi các phương pháp mới để kiểm tra xem dữ liệu Rollup có sẵn trên mạng lưới hay không và dựa vào việc các [trình xác thực](/glossary/#validator) tách biệt trách nhiệm xây dựng [khối](/glossary/#block) và đề xuất khối của họ. Nó cũng đòi hỏi một cách để chứng minh bằng mật mã rằng các trình xác thực đã xác minh các tập hợp con nhỏ của dữ liệu khối dữ liệu.

Bước thứ hai này được gọi là ["danksharding"](/roadmap/danksharding/). Hình thức đầu tiên của [lấy mẫu tính khả dụng của dữ liệu (DAS)](/developers/docs/data-availability), cho phép mạng lưới xác nhận rằng dữ liệu có sẵn bằng cách lấy mẫu ngẫu nhiên vài kilobyte mỗi lần, đã đi vào hoạt động dưới dạng [PeerDAS](/roadmap/fusaka/peerdas/) vào tháng 12 năm 2025. [Tách biệt người đề xuất và người xây dựng được tích hợp sẵn](/roadmap/pbs/) được lên kế hoạch cho Glamsterdam. Nó mang vào Giao thức một sự tách biệt vốn đã tồn tại bên ngoài nó thông qua MEV-Boost.

<ButtonLink variant="outline-color" href="/roadmap/danksharding/">Tìm hiểu thêm về danksharding</ButtonLink>

## Phi tập trung hóa các bản cuộn {#decentralizing-rollups}

[Các bản cuộn](/layer-2) đã và đang mở rộng quy mô Ethereum. Một [hệ sinh thái phong phú gồm các dự án Rollup](https://ethbeat.org/layer2s/tvs) đang cho phép người dùng giao dịch nhanh chóng và rẻ mẻ, với một loạt các đảm bảo về bảo mật. Tuy nhiên, các bản cuộn đã được khởi chạy bằng cách sử dụng các bộ sắp xếp tập trung (các máy tính thực hiện tất cả quá trình xử lý và tổng hợp giao dịch trước khi gửi chúng đến Ethereum). Điều này dễ bị kiểm duyệt, bởi vì những người vận hành bộ sắp xếp có thể bị trừng phạt, mua chuộc hoặc bị xâm phạm theo cách khác. Đồng thời, [các bản cuộn khác nhau](https://ethbeat.org/layer2s/summary) ở cách chúng xác thực dữ liệu đến. Cách tốt nhất là để các "người chứng minh" (provers) gửi [bằng chứng gian lận](/glossary/#fraud-proof) hoặc bằng chứng tính hợp lệ, nhưng không phải tất cả các bản cuộn đều đã đạt được điều đó. Ngay cả những bản cuộn sử dụng bằng chứng tính hợp lệ/gian lận cũng chỉ sử dụng một nhóm nhỏ các người chứng minh đã biết. Do đó, bước quan trọng tiếp theo trong việc mở rộng quy mô Ethereum là phân phối trách nhiệm chạy các bộ sắp xếp và người chứng minh cho nhiều người hơn.

<ButtonLink variant="outline-color" href="/developers/docs/scaling/">Tìm hiểu thêm về các bản cuộn</ButtonLink>

## Mở rộng quy mô Mạng chính Ethereum bằng zkEVM {#zkevm}

Các bản cuộn không phải là con đường duy nhất để mở rộng quy mô. Ngày nay, mọi [trình xác thực](/glossary/#validator) đều thực thi lại mọi giao dịch trong mỗi khối, điều này giới hạn khối lượng mà Mạng chính Ethereum có thể xử lý mà không làm tăng yêu cầu phần cứng. Với một zkEVM, một trình chứng minh duy nhất sẽ thực thi khối và tạo ra một [bằng chứng không kiến thức](/zero-knowledge-proofs/) rằng việc thực thi là chính xác, và thay vào đó, các trình xác thực sẽ kiểm tra bằng chứng đó. Việc kiểm tra một bằng chứng rẻ hơn nhiều so với việc thực thi lại, vì vậy Mạng chính có thể xử lý nhiều giao dịch hơn mà không buộc các trình xác thực phải sử dụng phần cứng đắt tiền.

<ButtonLink variant="outline" href="/roadmap/zkevm/">Tìm hiểu thêm về zkEVM</ButtonLink>

## Tiến độ hiện tại {#current-progress}

Proto-Danksharding đã được triển khai thành công như một phần của bản nâng cấp mạng lưới Cancun-Deneb ("Dencun") vào tháng 3 năm 2024. Kể từ khi được triển khai, các bản cuộn đã bắt đầu sử dụng lưu trữ khối dữ liệu, dẫn đến giảm chi phí giao dịch cho người dùng và hàng triệu giao dịch được xử lý trong các khối dữ liệu.

PeerDAS, hình thức đầu tiên của DAS (Lấy mẫu tính khả dụng của dữ liệu), đã đi vào hoạt động cùng với bản nâng cấp Fusaka vào ngày 3 tháng 12 năm 2025. Hai đợt Phân nhánh chỉ thay đổi tham số khối dữ liệu (BPO) sau đó đã nâng dung lượng khối dữ liệu: BPO1 vào ngày 9 tháng 12 năm 2025 (mục tiêu 10, tối đa 15) và BPO2 vào ngày 7 tháng 1 năm 2026 (mục tiêu 14, tối đa 21). Công việc về danksharding đầy đủ vẫn tiếp tục, và PBS (Tách biệt người đề xuất và người xây dựng) được tích hợp sẵn được lên kế hoạch cho [bản nâng cấp Glamsterdam](/roadmap/glamsterdam/#epbs). Việc phi tập trung hóa cơ sở hạ tầng Rollup là một quá trình dần dần - có nhiều bản cuộn khác nhau đang xây dựng các hệ thống hơi khác nhau và sẽ phi tập trung hóa hoàn toàn ở các tốc độ khác nhau.

[Tìm hiểu thêm về bản nâng cấp mạng lưới Dencun và tác động của nó](/roadmap/dencun/)

<QuizWidget quizKey="scaling" />

---
title: "Một Ethereum bảo mật hơn"
description: "Lộ trình của Ethereum củng cố việc sản xuất khối và khả năng chống kiểm duyệt ngay hôm nay, đồng thời chuẩn bị cho giao thức đối phó với máy tính lượng tử, những tiến bộ trong AI và hàng thập kỷ hoạt động đáng tin cậy."
lang: vi
image: /images/roadmap/roadmap-security.png
alt: "Ethereum roadmap"
template: roadmap
summaryPoints:
  - Các bản nâng cấp củng cố trong thời gian tới như tách biệt người đề xuất và người xây dựng (PBS) được tích hợp sẵn và danh sách bao gồm đang được tích cực phát triển
  - Các nhà nghiên cứu đang chuẩn bị mật mã học và phần mềm của Ethereum cho máy tính lượng tử và những tiến bộ trong AI
  - Việc đơn giản hóa giao thức giúp loại bỏ sự phức tạp và thu hẹp bề mặt tấn công của Ethereum
---

Ethereum vốn đã là một nền tảng [hợp đồng thông minh](/glossary/#smart-contract) phi tập trung và rất bảo mật. Lộ trình nhằm mục đích duy trì điều đó trong nhiều thập kỷ bằng cách **củng cố mạng lưới ngay hôm nay đồng thời chuẩn bị cho những mối đe dọa có thể chỉ xuất hiện trong nhiều năm tới**. Các bản nâng cấp trong thời gian tới được theo dõi tại [forkcast.org](https://forkcast.org) và bản dự thảo lộ trình dài hạn hơn được xuất bản tại [strawmap.org](https://strawmap.org).

<ExpandableCard title="Ethereum hiện nay có an toàn không?" eventCategory="/roadmap/security" eventName="clicked is ethereum secure today?">

Đúng vậy. Ethereum đã chạy liên tục kể từ năm 2015 mà không có thời gian chết. Những cải tiến trên trang này làm cho một mạng lưới vốn đã bảo mật trở nên khó bị tấn công, kiểm duyệt hoặc phá vỡ hơn.

</ExpandableCard>

## Xây dựng khối không cần tin cậy {#trustless-block-building}

Hầu hết các khối Ethereum ngày nay được lắp ráp thông qua sự phân công lao động: các trình tạo block chuyên biệt xây dựng khối có giá trị nhất mà họ có thể, và [trình xác thực](/glossary/#validator) đến lượt sẽ đề xuất ưu đãi tốt nhất. Điều này giúp việc xây dựng khối chuyên nghiệp không tập trung [đặt cọc](/glossary/#staking) vào các nhà điều hành lớn nhất, nhưng kể từ năm 2022, nó đã dựa vào phần mềm ngoài giao thức mà mạng lưới không thể xác minh.

**Việc tách biệt người đề xuất và người xây dựng được tích hợp sẵn (ePBS, hoặc EIP-7732)** đưa sự phân chia này vào giao thức, loại bỏ nhu cầu tin cậy các rơ-le (relay), những người trung gian bên thứ ba hiện đang chuyển các khối giữa người xây dựng và trình xác thực. ePBS là một phần của bản nâng cấp [Glamsterdam](/roadmap/glamsterdam/), đã hoạt động trên mạng thử nghiệm Sepolia kể từ ngày 6 tháng Mười năm 2026 và trên [mạng thử nghiệm Hoodi](https://blog.ethereum.org/2026/12/01/glamsterdam-hoodi-reschedule) kể từ ngày 15 tháng Mười hai năm 2026. [Sự kích hoạt Mạng chính được lên lịch vào ngày 26 tháng Một năm 2027](https://forkcast.org/upgrade/glamsterdam).

<ButtonLink variant="outline" href="/roadmap/pbs/">Tìm hiểu thêm về tách biệt người đề xuất và người xây dựng</ButtonLink>

## Khả năng chống kiểm duyệt {#censorship-resistance}

Một mạng lưới chống kiểm duyệt có nghĩa là không ai có thể ngăn cản một giao dịch hợp lệ tiếp cận chuỗi. **Danh sách bao gồm được thực thi theo lựa chọn phân nhánh (FOCIL, hoặc EIP-7805)** mang lại cho nhiều trình xác thực tiếng nói về những gì một khối phải bao gồm: họ xuất bản danh sách các giao dịch đang chờ xử lý mà trình tạo block được yêu cầu phải đưa vào. Không một tác nhân đơn lẻ nào có thể âm thầm loại bỏ giao dịch của bạn.

FOCIL đã được đề xuất cho [Hegotá](/roadmap/hegota/#focil), bản nâng cấp kết hợp ban đầu được lên kế hoạch sau Glamsterdam, nhưng các nhà phát triển cốt lõi đã [từ chối nó cho Hegotá vào ngày 10 tháng 12 năm 2026](https://forkcast.org/calls/acdc/193/). Nghiên cứu về các mempool được mã hóa, giúp ẩn nội dung của các giao dịch đang chờ cho đến khi chúng được đưa vào một khối một cách an toàn, vẫn đang tiếp tục.

## Tính chung cuộc nhanh hơn {#faster-finality}

Đối với người dùng, [tính chung cuộc](/glossary/#finality) là thời điểm một giao dịch trở nên vĩnh viễn, khi việc đảo ngược nó sẽ yêu cầu kẻ tấn công phải kiểm soát một lượng lớn ETH đã đặt cọc. Ngày nay, tính chung cuộc mất khoảng 15 phút và **các nhà nghiên cứu muốn thu hẹp thời gian đó một cách đáng kể**. Nghiên cứu đã khám phá một số thiết kế, bao gồm tính chung cuộc một khe, tính chung cuộc ba khe và Minimmit, một giao thức trong đó một khối có thể đạt trạng thái đã chung cuộc sau một vòng bỏ phiếu duy nhất. Vào tháng 9 năm 2026, nhóm Giao thức EF đã chỉ định ["đồng thuận tách rời"](https://blog.ethereum.org/2026/09/07/protocol-priorities#fast-finality), tách biệt tính chung cuộc khỏi việc sản xuất khối, làm hướng thiết kế cho tính chung cuộc nhanh hơn. Kể từ đó, bảo mật hậu lượng tử đã được ưu tiên: vào tháng 12 năm 2026, các nhà phát triển cốt lõi đã [loại trừ đồng thuận tách rời trong thời gian tới](https://forkcast.org/calls/acdc/193/) và [chọn một thay đổi hậu lượng tử tạm thời đối với cách các trình xác thực bỏ phiếu](https://forkcast.org/calls/acdc/194/) làm tính năng chính của bản nâng cấp Izar sắp tới. Tính chung cuộc tính bằng giây vẫn là mục tiêu dài hạn trên [strawmap](https://strawmap.org/) và chưa có bản nâng cấp nào để tăng tốc tính chung cuộc được lên lịch.

Như một biện pháp phòng ngừa chống lại các chữ ký trình xác thực bị giả mạo, các hình phạt tự động (phạt cắt giảm) đối với các trình xác thực ký các phiếu bầu xung đột được lên lịch tạm dừng trên Mạng chính từ ngày 7 tháng 1 năm 2027 cho đến khi [bản nâng cấp Izar](/roadmap/security/quantum-resistance/#timeline) chuyển các trình xác thực sang các chữ ký an toàn lượng tử ([EIP-8560](https://eips.ethereum.org/EIPS/eip-8560)). Lượng ETH đã đặt cọc cần thiết để đạt trạng thái đã chung cuộc cho các khối xung đột không thay đổi. Các trình xác thực vẫn có thể mất khoản đặt cọc vì đề xuất hai khối khác nhau cho cùng một khe và cộng đồng vẫn có thể trừng phạt kẻ tấn công thông qua một bản nâng cấp phối hợp nếu họ đồng ý. [Các trình xác thực cần cập nhật máy khách của họ](/staking/#validator-notice) trước ngày 7 tháng 1 năm 2027.

<ButtonLink variant="outline" href="/roadmap/single-slot-finality/">Tìm hiểu thêm về nghiên cứu tính chung cuộc nhanh hơn</ButtonLink>

## Trình xác thực có khả năng phục hồi {#resilient-validators}

Một trình xác thực thường là một máy tính giữ một khóa ký. **Công nghệ trình xác thực phân tán (DVT)** thay thế máy tính đơn lẻ đó bằng một ủy ban các máy tính chia sẻ khóa và cùng nhau ký, do đó một máy tính bị hỏng hoặc một khóa bị đánh cắp sẽ không làm trình xác thực ngừng hoạt động. DVT đang hoạt động trong thực tế và được các nhà điều hành việc đặt cọc sử dụng ở quy mô lớn. Vào tháng 1 năm 2026, Vitalik Buterin đã đề xuất một biến thể cấp giao thức được đơn giản hóa gọi là DVT-lite; đây là một đề xuất ban đầu và chưa có lịch trình phân nhánh.

Mạng lưới cũng tự bảo vệ thông qua [sự đa dạng máy khách](/developers/docs/nodes-and-clients/client-diversity/): Ethereum chạy trên một số triển khai phần mềm được xây dựng độc lập, vì vậy một lỗi trong một máy khách vẫn giúp phần còn lại của mạng lưới hoạt động bình thường.

Hai ý tưởng nghiên cứu trước đây, view-merge và [bầu chọn người dẫn đầu bí mật](/roadmap/secret-leader-election/), không còn là các mục đang hoạt động trên lộ trình.

<ButtonLink variant="outline" href="/staking/dvt/">Tìm hiểu thêm về công nghệ trình xác thực phân tán</ButtonLink>

## Khả năng kháng lượng tử {#quantum-resistance}

Ethereum sử dụng [mật mã học](/glossary/#cryptography) để giữ cho mạng lưới an toàn và bảo vệ tiền của người dùng. Cuối cùng, một số phương pháp mật mã này sẽ **dễ bị tổn thương trước các máy tính lượng tử**, vốn có thể giải quyết các vấn đề toán học cụ thể nhanh hơn theo cấp số nhân so với các máy tính cổ điển.

**Ngày nay không có máy tính lượng tử nào có thể phá vỡ mật mã học của Ethereum.** Phần cứng cần thiết vẫn chưa tồn tại ở quy mô lớn. Nhưng nghiên cứu gần đây cho thấy khoảng cách này đang thu hẹp nhanh hơn dự kiến trước đây. Vào tháng 3 năm 2026, Google Quantum AI đã công bố một bài báo ước tính rằng việc phá vỡ mật mã học đường cong elliptic 256-bit (loại mà Ethereum sử dụng cho chữ ký tài khoản) có thể cần khoảng 1.200 qubit logic, ít hơn khoảng 20 lần so với các ước tính trước đó.

Các quá trình chuyển đổi mật mã mất nhiều năm để lập kế hoạch và thực hiện một cách an toàn, vì vậy việc chuẩn bị đang diễn ra ngay bây giờ, rất lâu trước khi phần cứng tồn tại. Bốn lĩnh vực đã được xác định là cần nâng cấp hậu lượng tử: chữ ký đồng thuận của trình xác thực (BLS), các lược đồ cam kết được sử dụng cho tính khả dụng của dữ liệu (KZG), chữ ký tài khoản (ECDSA) và các hệ thống Bằng chứng không kiến thức (ZK-proof) được sử dụng bởi các [bản cuộn](/glossary/#rollups).

Tổ chức Ethereum đã thành lập một **nhóm Bảo mật Hậu lượng tử** chuyên trách vào tháng 1 năm 2026 và công việc của nhóm được theo dõi công khai tại [pq.ethereum.org](https://pq.ethereum.org). Công việc đang hoạt động bao gồm các chữ ký của trình xác thực dựa trên mã băm (leanXMSS) kết hợp với một zkVM tối giản (leanVM) giúp tổng hợp các chữ ký an toàn lượng tử lớn hơn một cách hiệu quả, và tính đến tháng 12 năm 2026, có một số mạng thử nghiệm hậu lượng tử.

[Giao dịch Khung (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) được [lên lịch cho bản nâng cấp Bogotá theo kế hoạch](/roadmap/hegota/#frame-transactions). Chúng sẽ cho phép các tài khoản chọn cách xác minh giao dịch thông qua [trừu tượng hóa tài khoản](/roadmap/account-abstraction/) gốc, mang lại cho các ví một lộ trình để áp dụng các chữ ký an toàn lượng tử. Đó là một bước tiến, không phải là một cuộc di chuyển trên toàn mạng lưới.

Các trình xác thực được lên kế hoạch đi trước. Với Heze và một bản đồng hành ở lớp thực thi, họ có thể đăng ký các khóa mới. Trong Izar, họ sẽ chuyển sang các chữ ký kháng lượng tử. Cả hai bản nâng cấp đều chưa có ngày được xác nhận. Các thay đổi tùy chọn cho các tài khoản sẽ theo sau trong Bogotá, mà các nhà phát triển cốt lõi đang hướng tới vào cuối quý đầu tiên hoặc đầu quý thứ hai của năm 2027. Đó cũng không phải là một ngày được xác nhận. [Xem toàn bộ dòng thời gian hậu lượng tử](/roadmap/security/quantum-resistance/#timeline).

Ethlabs đã đặt ra [mục tiêu là nửa đầu năm 2027](https://pq.ethereum.org/plan/) cho quá trình chuyển đổi rộng rãi hơn. Đây không phải là thời hạn cho người dùng ví, và các ví, ứng dụng cùng các mạng lưới [lớp 2](/layer-2/) sẽ áp dụng các phương pháp mới theo tốc độ của riêng họ.

<ExpandableCard title="Máy tính lượng tử hiện nay có thể đánh cắp ETH của tôi không?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">

Không. Hiện nay không có máy tính lượng tử nào có thể phá vỡ mật mã học của Ethereum. Không ai biết khi nào một cỗ máy có khả năng như vậy sẽ tồn tại, vì vậy Ethereum đang chuẩn bị từ rất sớm. Hiện tại, hầu hết những người nắm giữ ETH không cần phải làm gì cả vì điện toán lượng tử. Các cách thức mới để bảo mật tài khoản đã được lên kế hoạch, nhưng sự hỗ trợ sẽ khác nhau tùy theo ví, vì vậy hãy theo dõi các thông báo chính thức từ ví của bạn. Nếu bạn nắm giữ một lượng lớn ETH hoặc giữ khóa cho người khác, hãy [kiểm tra hướng dẫn hậu lượng tử mới nhất để biết những việc cần làm ngay bây giờ](https://pq.ethereum.org/for-you/).

</ExpandableCard>

<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">Tìm hiểu thêm về khả năng kháng lượng tử</ButtonLink>

## Khả năng phục hồi trước AI {#ai-resilience}

Các mô hình AI hiện nay tìm thấy lỗi trong phần mềm sản xuất nhanh hơn khả năng con người có thể xem xét chúng, và chúng đang bắt đầu cải thiện các thuật toán đã có từ hàng thập kỷ trước. Điều đó gây áp lực lên cả phần mềm của Ethereum và toán học đằng sau mật mã học của nó. Không giống như một cuộc tấn công lượng tử, một thuật toán tốt hơn sẽ không cần các loại phần cứng mới.

**Hiện nay không có kỹ thuật AI nào được biết đến công khai có thể phá vỡ các chữ ký của Ethereum.** Nhưng Tổ chức Ethereum hiện coi AI là mối đe dọa cấp bách hơn trong hai mối đe dọa này, và vào tháng 12 năm 2026, họ đã đưa bảo mật hậu lượng tử và AI trở thành ưu tiên hàng đầu cho toàn bộ nhân viên của mình. Phản ứng là sự củng cố: chuyển sang mật mã học dựa trên mã băm, thận trọng, xác minh hình thức các thành phần cốt lõi, và nhiều nhóm máy khách độc lập, để một lỗi trong một máy khách không làm sập mạng lưới.

<ButtonLink variant="outline" href="/roadmap/security/ai-resilience/">Tìm hiểu thêm về khả năng phục hồi trước AI</ButtonLink>

## Giao thức đơn giản và hiệu quả hơn {#simpler-and-more-efficient-protocol}

Sự phức tạp tạo cơ hội cho các lỗi và lỗ hổng. Một phần của lộ trình tập trung vào việc **đơn giản hóa Ethereum và loại bỏ nợ kỹ thuật** để giao thức dễ bảo trì, kiểm toán và suy luận hơn. Một giao thức đơn giản hơn cũng khiến những kẻ tấn công có ít bề mặt để thăm dò hơn.

Đã hoàn thành cho đến nay:

- **[Pectra (Tháng 5 năm 2025)](/roadmap/pectra/)**: Đã giới thiệu EIP-7702, cho phép các tài khoản thuộc sở hữu bên ngoài ủy quyền cho mã hợp đồng thông minh, một bước đệm hướng tới trừu tượng hóa tài khoản hoàn toàn.
- **[Fusaka (Tháng 12 năm 2025)](/roadmap/fusaka/)**: Đã triển khai PeerDAS (EIP-7594), giúp phân phối khối lượng công việc về tính khả dụng của dữ liệu trên toàn mạng lưới. Đồng thời tăng các tham số khối dữ liệu, mở rộng thông lượng dữ liệu cho các bản cuộn.
- **[Dencun (Tháng 3 năm 2024)](/roadmap/dencun/)**: Đã giới thiệu các giao dịch khối dữ liệu (EIP-4844) để có dữ liệu Rollup rẻ hơn và hạn chế `SELFDESTRUCT` (EIP-6780) nhằm loại bỏ một nguồn gây phức tạp tồn tại từ lâu.
- **[Shapella (Tháng 4 năm 2023)](/staking/withdrawals/)**: Đã cho phép các trình xác thực rút ETH đã đặt cọc (EIP-4895), loại bỏ một hạn chế ban đầu của việc đặt cọc [Bằng chứng cổ phần (PoS)](/glossary/#pos).
- **London (Tháng 8 năm 2021)**: Đã đại tu việc định giá Gas với EIP-1559, giới thiệu phí cơ sở và cơ chế đốt để có chi phí giao dịch dễ dự đoán hơn.

Đang tiến hành:

- **[Glamsterdam](/roadmap/glamsterdam/) (đang hoạt động trên Sepolia và Hoodi)**: Bản nâng cấp bao gồm ePBS (EIP-7732), danh sách truy cập cấp độ khối (EIP-7928) và các thay đổi đối với việc định giá Gas. Sự kích hoạt Mạng chính được lên lịch vào ngày 26 tháng 1 năm 2027.
- **[Heze, Izar và Bogotá](/roadmap/hegota/#stages) (đang lập kế hoạch)**: Heze và một bản đồng hành ở lớp thực thi mang đến việc đăng ký khóa hậu lượng tử (EIP-8483). Izar chuyển các trình xác thực sang các chữ ký hậu lượng tử. Các giao dịch khung (EIP-8141) sẽ theo sau trong Bogotá. Công việc này ban đầu được lên kế hoạch như một bản nâng cấp duy nhất có tên là Hegotá. FOCIL (EIP-7805) đã bị từ chối cho Hegotá vào tháng 12 năm 2026.
- **Đang diễn ra**: Những nỗ lực nhằm đơn giản hóa [EVM](/developers/docs/evm/), hài hòa các triển khai máy khách và loại bỏ dần các tính năng không dùng nữa vẫn tiếp tục trên các nhóm máy khách. Công việc về [tính phi trạng thái](/roadmap/statelessness/) (cho phép những người tham gia xác minh chuỗi mà không cần lưu trữ tất cả dữ liệu của nó) đang được thiết kế lại xoay quanh các cây mã băm nhị phân an toàn lượng tử, điều này sẽ thay thế thiết kế [cây Verkle](/roadmap/verkle-trees/) trước đó. Cách tiếp cận cuối cùng vẫn chưa được xác nhận.

## Tiến độ hiện tại {#current-progress}

Tính đến tháng 12 năm 2026:

- **Xây dựng khối và khả năng chống kiểm duyệt**: ePBS và danh sách truy cập cấp độ khối đang hoạt động trên các mạng thử nghiệm Sepolia và Hoodi như một phần của Glamsterdam. FOCIL đã bị từ chối cho Hegotá vào tháng 12 năm 2026.
- **Tính chung cuộc**: Tính chung cuộc nhanh hơn hiện xếp sau công việc hậu lượng tử. Các nhà phát triển cốt lõi đã loại trừ đồng thuận tách rời trong thời gian tới vào tháng 12 năm 2026 và chưa có bản nâng cấp nào để tăng tốc tính chung cuộc được lên lịch.
- **Khả năng kháng lượng tử**: Công việc về các chữ ký của trình xác thực hậu lượng tử và các bằng chứng đồng thuận vẫn tiếp tục. Xem [thời điểm dự kiến các thay đổi hậu lượng tử sẽ đến](/roadmap/security/quantum-resistance/#timeline).
- **Đơn giản hóa**: Pectra và Fusaka đã được phát hành; Glamsterdam và Heze sẽ mang đến đợt dọn dẹp tiếp theo.

Chưa có phần nào của công việc này hoàn tất và tất cả các mốc thời gian đều là ước tính có thể thay đổi.

## Đọc thêm {#further-reading}

- [Cách điện toán lượng tử và AI có thể thay đổi bảo mật kỹ thuật số](/pqai/)
- [Forkcast: Trình theo dõi nâng cấp mạng lưới Ethereum](https://forkcast.org)
- [Strawmap: bản dự thảo lộ trình lớp 1 (L1) của Ethereum](https://strawmap.org) - _EF Architecture_
- [Ethereum Hậu lượng tử](https://pq.ethereum.org) - _Tổ chức Ethereum_
- [Trình theo dõi lộ trình Lean Ethereum](https://leanroadmap.org) - _ReamLabs_
- [Bằng chứng cổ phần (PoS) và tính chung cuộc](/developers/docs/consensus-mechanisms/pos/#finality)
- [EVM](/developers/docs/evm/)

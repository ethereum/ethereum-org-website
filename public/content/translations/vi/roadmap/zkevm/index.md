---
title: "zkEVM cho việc xác thực khối L1"
description: "Tìm hiểu cách bằng chứng không kiến thức có thể xác minh việc thực thi khối Ethereum, cho phép thông lượng cao hơn và yêu cầu đối với trình xác thực thấp hơn."
lang: vi
template: roadmap
---

zkEVM là một công nghệ sử dụng [bằng chứng không kiến thức](/zero-knowledge-proofs/) để xác minh việc thực thi khối Ethereum. Thay vì yêu cầu mọi [trình xác thực](/glossary/#validator) phải thực thi lại tất cả các giao dịch trong một khối, một tác nhân chuyên biệt duy nhất (gọi là "trình chứng minh") sẽ thực thi khối và tạo ra một bằng chứng mật mã học rằng việc thực thi là chính xác. Bất kỳ nút nào sau đó cũng có thể xác minh bằng chứng này—một quá trình rẻ hơn nhiều lần so với việc thực thi lại tất cả các giao dịch.

<Alert variant="info">
<AlertEmoji text="💡" />
<AlertContent>
<AlertTitle>Đừng nhầm lẫn với các bản cuộn zkEVM</AlertTitle>
<AlertDescription>
Trang này thảo luận về việc sử dụng zkEVM để xác minh việc thực thi khối L1 của Ethereum. Đối với các bản cuộn zkEVM sử dụng bằng chứng ZK để mở rộng quy mô Ethereum như các giải pháp lớp 2 (L2), hãy xem [bản cuộn không tri thức](/developers/docs/scaling/zk-rollups/).
</AlertDescription>
</AlertContent>
</Alert>

## Vấn đề thực thi lại {#reexecution-problem}

Ngày nay, Ethereum sử dụng mô hình xác minh "N-trên-N": mọi trình xác thực phải độc lập thực thi lại mọi giao dịch trong mỗi khối để xác minh rằng các thay đổi trạng thái được đề xuất là chính xác. Mặc dù cách tiếp cận này là hoàn toàn không cần tin cậy, nó tạo ra một nút thắt cổ chai cơ bản.

Vấn đề là thông lượng của Ethereum bị giới hạn bởi những gì mà một trình xác thực trung bình có thể xử lý. Việc tăng [giới hạn gas](/glossary/#gas-limit) sẽ cho phép nhiều giao dịch hơn trên mỗi khối, nhưng nó cũng sẽ làm tăng yêu cầu phần cứng đối với các trình xác thực. Điều này đe dọa sự phi tập trung—nếu việc chạy một trình xác thực đòi hỏi phần cứng đắt tiền, sẽ có ít người hơn có thể tham gia vào việc bảo mật mạng lưới.

zkEVM cung cấp một lối thoát khỏi sự đánh đổi này. Bằng cách chuyển từ "mọi người đều thực thi lại" sang "một người chứng minh, mọi người xác minh", Ethereum có thể tăng giới hạn gas một cách an toàn mà không làm tăng yêu cầu phần cứng của trình xác thực.

## Cách thức hoạt động của việc xác minh zkEVM L1 {#how-it-works}

Việc xác minh zkEVM biến đổi quá trình xác thực khối thành mô hình "1-trên-N":

1. **Thực thi**: Một trình chứng minh thực thi tất cả các giao dịch trong một khối, theo dõi mọi thay đổi trạng thái
2. **Chứng minh**: Trình chứng minh tạo ra một bằng chứng mật mã học (một [SNARK hoặc STARK](/zero-knowledge-proofs/#types-of-zero-knowledge-proofs)) chứng thực cho tính chính xác của việc thực thi
3. **Xác minh**: Các trình xác thực cuối cùng sẽ xác minh bằng chứng thay vì thực thi lại các giao dịch—điều này rẻ hơn đáng kể so với việc thực thi lại toàn bộ

Đảm bảo bảo mật vẫn giữ nguyên: nếu việc thực thi không chính xác, sẽ không có bằng chứng hợp lệ nào có thể được tạo ra. Thay vì mọi nút phải thực hiện tính toán tốn kém, chỉ có trình chứng minh sẽ làm điều đó—và việc xác minh đủ rẻ để nó sẽ không hạn chế giới hạn gas.

### zkEVM Loại 1 {#type-1-zkevm}

Các zkEVM được phân loại thành các loại dựa trên khả năng tương thích của chúng với Ethereum:

- **Loại 1**: Hoàn toàn tương đương với Ethereum. Không có sửa đổi nào đối với EVM, vì vậy bất kỳ khối Ethereum nào cũng có thể được chứng minh chính xác như nguyên bản
- **Loại 2-4**: Thực hiện nhiều sự đánh đổi khác nhau, sửa đổi hành vi của EVM để làm cho việc chứng minh dễ dàng hơn

Đối với việc xác minh L1, Loại 1 là thiết yếu. zkEVM phải có khả năng chứng minh bất kỳ khối Ethereum hợp lệ nào, bao gồm cả các trường hợp ngoại lệ và các khối lịch sử. Bất kỳ sự sai lệch nào so với hành vi chính xác của Ethereum đều sẽ tạo ra các vấn đề về đồng thuận.

Nghiên cứu zkEVM của Tổ chức Ethereum tập trung vào các triển khai Loại 1 hoàn toàn tương thích với việc thực thi Ethereum hiện tại.

## Lợi ích đối với Ethereum {#benefits}

### Thông lượng cao hơn {#higher-throughput}

Khi việc xác minh trở nên rẻ, giới hạn gas có thể tăng lên một cách an toàn. Điều này mở rộng dung lượng mạng lưới và giúp ổn định phí trong các giai đoạn nhu cầu cao. Giới hạn gas hiện tại bị hạn chế một phần bởi phần cứng của trình xác thực—zkEVM loại bỏ hạn chế này.

### Sự phi tập trung mạnh mẽ hơn {#stronger-decentralization}

Với việc xác minh zkEVM, các trình xác thực chỉ cần xác minh các bằng chứng thay vì thực thi các giao dịch. Điều này làm giảm đáng kể các yêu cầu phần cứng để chạy một trình xác thực, cho phép nhiều người hơn tham gia vào việc bảo mật mạng lưới. Sự đa dạng lớn hơn của trình xác thực củng cố khả năng chống kiểm duyệt và khả năng phục hồi của Ethereum.

Lưu ý rằng bản thân việc chứng minh đòi hỏi tài nguyên tính toán đáng kể, lớn hơn so với phần cứng của trình xác thực hiện tại. Tuy nhiên, không giống như việc xác thực, việc chứng minh không cần phải phi tập trung theo cùng một cách: chỉ cần một bằng chứng chính xác cho mỗi khối và bất kỳ ai cũng có thể xác minh nó một cách nhanh chóng. Nghiên cứu về thị trường trình chứng minh, tổng hợp bằng chứng và tăng tốc phần cứng nhằm đảm bảo rằng việc chứng minh vẫn mang tính cạnh tranh và dễ tiếp cận thay vì tập trung vào một vài nhà điều hành lớn.

### Tính chung cuộc có thể dự đoán được {#predictable-finality}

Việc xác minh bằng chứng hoạt động trong thời gian không đổi bất kể độ phức tạp của khối. Điều này làm cho thời gian chứng thực dễ dự đoán hơn và giảm thiểu các chứng thực bị bỏ lỡ có thể xảy ra khi các trình xác thực gặp khó khăn trong việc xử lý các khối phức tạp kịp thời.

## Những thách thức của việc chứng minh theo thời gian thực {#realtime-proving}

Thách thức chính đối với việc xác minh zkEVM L1 là tốc độ. Các khối Ethereum được tạo ra mỗi 12 giây, có nghĩa là các bằng chứng cần được tạo ra trong một khung thời gian tương tự để hữu ích cho sự đồng thuận.

Việc chứng minh đã trở nên nhanh hơn nhiều: một số trình chứng minh zkVM được theo dõi trên [Ethproofs](https://ethproofs.org/) đã chứng minh được các khối Mạng chính trong vòng chưa đầy 10 giây. Tuy nhiên, thời gian chứng minh không giống với việc sẵn sàng cho đồng thuận. Để các bằng chứng có ý nghĩa đối với đồng thuận, chúng cũng phải được tạo ra một cách đáng tin cậy cho mọi khối, được chia sẻ trên toàn mạng lưới và được xác minh kịp thời. Nghiên cứu hiện tập trung vào việc thu hẹp khoảng cách đó và làm cho việc chứng minh theo thời gian thực có chi phí phải chăng để chạy, thông qua:

- **Song song hóa**: Phân phối công việc chứng minh trên nhiều máy tính
- **Phần cứng chuyên dụng**: Thiết kế các mạch và phần cứng được tối ưu hóa cho việc chứng minh ZK
- **Cải tiến thuật toán**: Các hệ thống bằng chứng và thiết kế mạch hiệu quả hơn
- **Chứng minh tăng dần**: Tạo ra các bằng chứng khi các giao dịch thực thi, thay vì sau đó

## Nghiên cứu và triển khai hiện tại {#current-research}

[Nhóm zkEVM](https://zkevm.ethereum.foundation/) của Tổ chức Ethereum dẫn dắt công việc này. Các hướng nghiên cứu chính bao gồm:

- **Chứng minh theo thời gian thực**: Tạo ra các bằng chứng khối đầy đủ trong các khe 12 giây
- **Tích hợp máy khách**: Tiêu chuẩn hóa các giao diện giữa các máy khách thực thi và các trình chứng minh
- **Khuyến khích kinh tế**: Thiết kế các thị trường trình chứng minh và cấu trúc phí bền vững

### Bằng chứng thực thi tùy chọn {#optional-execution-proofs}

Nhóm zkEVM đã đề xuất [EIP-8025](https://eips.ethereum.org/EIPS/eip-8025) (Bằng chứng thực thi tùy chọn) như một bước đầu tiên hướng tới việc thay thế việc thực thi lại bằng các bằng chứng. Các trình chứng minh chọn tham gia sẽ tạo ra các bằng chứng về việc thực thi của mỗi khối và chia sẻ chúng trên mạng lưới. Các nút chọn tham gia xác minh chúng có thể kiểm tra một bằng chứng mà không cần trạng thái lớp thực thi, nhưng trong giai đoạn tùy chọn này, chúng [vẫn thực thi lại mọi khối](https://eips.ethereum.org/EIPS/eip-8025#consensus-layer). Một bằng chứng đã được xác minh chỉ là một tín hiệu bổ sung: nó không quyết định lựa chọn phân nhánh và các trình xác thực không được trì hoãn việc xác thực khối hoặc chứng thực trong khi chờ đợi một bằng chứng. EIP-8025 không thay đổi các quy tắc hợp lệ của đồng thuận. Việc để các bằng chứng thay thế việc thực thi lại sẽ là một bước sau này cần một đề xuất riêng biệt.

EIP-8025 đã được đề xuất cho bản nâng cấp Hegotá nhưng đã bị từ chối đưa vào, như được ghi lại trong EIP lập kế hoạch Hegotá ([EIP-8081](https://eips.ethereum.org/EIPS/eip-8081)). Nó vẫn là một bản nháp và không phải là một phần của bất kỳ bản nâng cấp nào đã được lên lịch.

### Tình trạng triển khai {#implementations}

[Trình theo dõi zkVM của Tổ chức Ethereum](https://zkevm.ethereum.foundation/track) liệt kê các zkVM đáp ứng các tiêu chí sẵn sàng của nó, bao gồm việc là mã nguồn mở và là một máy RISC-V 64-bit vượt qua các bài kiểm tra tuân thủ ISA của nó. Tính đến tháng 12 năm 2026, nó liệt kê:

| Triển khai | Kiến trúc |
|----------------|--------------|
| [LambdaVM](https://github.com/yetanotherco/lambda_vm) | RV64IM_Zicclsm |
| [OpenVM](https://github.com/openvm-org/openvm) | RV64IM_Zicclsm |
| [ZisK](https://github.com/0xPolygonHermez/zisk) | RV64IMFDAC_Zicclsm |

Những triển khai này sử dụng các máy ảo dựa trên RISC-V để thực thi mã byte EVM, sau đó tạo ra các bằng chứng ZK về việc thực thi chính xác. Kết quả thử nghiệm cập nhật có trên trình theo dõi và hiệu suất chứng minh cho các zkVM này và các zkVM khác được theo dõi trên [Ethproofs](https://ethproofs.org/).

## Cách zkEVM kết hợp với các bản nâng cấp khác {#related-upgrades}

Việc xác minh zkEVM L1 kết nối với một số hạng mục khác trong lộ trình Ethereum:

- **Cây trạng thái mới**: Một cây nhị phân được phân vùng ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), được đề xuất thay thế cho thiết kế [cây Verkle](/roadmap/verkle-trees/) trước đó, sẽ cho phép các witness nhỏ hơn cho việc xác minh phi trạng thái và được thiết kế để dễ chứng minh hơn
- **[Tính phi trạng thái](/roadmap/statelessness/)**: zkEVM là một yếu tố hỗ trợ chính—với các bằng chứng ZK về việc thực thi, các nút không cần toàn bộ trạng thái để xác minh các khối
- **[PBS](/roadmap/pbs/)**: PBS được tích hợp sẵn ([ePBS](/roadmap/glamsterdam/#epbs)), bao gồm trong bản nâng cấp Glamsterdam, cấu trúc lại khe để các trình chứng minh có thêm thời gian giữa lúc một khối trở nên khả dụng và thời hạn chứng thực. Những người xây dựng khối cũng có thể tích hợp việc tạo bằng chứng, hoặc một thị trường trình chứng minh riêng biệt có thể xuất hiện
- **[Tính chung cuộc nhanh hơn](/roadmap/single-slot-finality/)**: Việc tạo bằng chứng nhanh hơn có thể hỗ trợ tính chung cuộc nhanh hơn với các đảm bảo về mật mã học

<Alert variant="warning">
<AlertEmoji text="🧪" />
<AlertContent>
<AlertDescription>
Việc xác minh zkEVM L1 đang được tích cực nghiên cứu và chưa được tích hợp vào các máy khách Ethereum trong môi trường sản xuất. Bằng chứng thực thi tùy chọn (EIP-8025) đã được đề xuất như một bước đầu tiên, nhưng chúng chưa được lên lịch cho một bản nâng cấp mạng lưới.
</AlertDescription>
</AlertContent>
</Alert>

## Đọc thêm {#further-reading}

- [zkEVM Foundation](https://zkevm.ethereum.foundation) - Trung tâm nghiên cứu zkEVM chính thức của Tổ chức Ethereum
- [Ethproofs](https://ethproofs.org/) - Theo dõi cuộc đua chứng minh Ethereum theo thời gian thực
- [EIP-8025: Bằng chứng thực thi tùy chọn](https://eips.ethereum.org/EIPS/eip-8025) - Đặc tả kỹ thuật
- [EIP-8025: mang bằng chứng thực thi tùy chọn đến Hegotá](https://zkevm.ethereum.foundation/blog/eip-8025-optional-execution-proofs-hegota) - Nhóm zkEVM của EF
- [zkevm.fyi](https://zkevm.fyi) - Sách kỹ thuật về zkEVM cho L1
- [PSE zkEVM Specs](https://github.com/privacy-scaling-explorations/zkevm-specs) - Thông số kỹ thuật
- [The Verge](https://vitalik.eth.limo/general/2024/10/23/futures4.html) - Tổng quan của Vitalik về các cải tiến xác minh
- [EF zkEVM Blog](https://zkevm.ethereum.foundation/blog) - Phân tích hiệu suất từ nhóm EF

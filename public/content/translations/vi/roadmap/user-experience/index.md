---
title: "Cải thiện trải nghiệm người dùng"
description: "Việc sử dụng Ethereum vẫn còn quá phức tạp đối với hầu hết mọi người. Để khuyến khích sự chấp nhận rộng rãi, Ethereum phải giảm đáng kể rào cản gia nhập - người dùng phải nhận được những lợi ích của việc truy cập phi tập trung, không cần cấp phép và chống kiểm duyệt vào Ethereum nhưng nó phải trơn tru như việc sử dụng một ứng dụng Web2 truyền thống."
lang: vi
image: /images/roadmap/roadmap-ux.png
alt: "Lộ trình Ethereum"
template: roadmap
---

**Việc sử dụng Ethereum cần được đơn giản hóa**; từ việc quản lý [khóa](/glossary/#key) và [ví](/glossary/#wallet) cho đến việc khởi tạo giao dịch. Để tạo điều kiện cho sự chấp nhận rộng rãi, Ethereum phải tăng đáng kể tính dễ sử dụng, cho phép người dùng trải nghiệm quyền truy cập không cần cấp phép và chống kiểm duyệt vào Ethereum với trải nghiệm trơn tru như khi sử dụng các ứng dụng [Web2](/glossary/#web2).

## Vượt ra ngoài các cụm từ hạt giống {#no-more-seed-phrases}

Các tài khoản Ethereum được bảo vệ bởi một cặp khóa dùng để xác định tài khoản (khóa công khai) và ký các tin nhắn (khóa riêng tư). Khóa riêng tư giống như một mật khẩu chính; nó cho phép truy cập hoàn toàn vào một tài khoản Ethereum. Đây là một cách thức hoạt động khác biệt đối với những người đã quen thuộc hơn với các ngân hàng và ứng dụng Web2, vốn quản lý tài khoản thay cho người dùng. Để Ethereum đạt được sự chấp nhận rộng rãi mà không phải phụ thuộc vào các bên thứ ba tập trung, cần phải có một cách thức đơn giản, trơn tru để người dùng tự lưu ký tài sản của họ và giữ quyền kiểm soát dữ liệu của mình mà không cần phải hiểu về mật mã học khóa công khai-khóa riêng tư và quản lý khóa.

Giải pháp cho vấn đề này là sử dụng các ví [hợp đồng thông minh](/glossary/#smart-contract) để tương tác với Ethereum. Các ví hợp đồng thông minh tạo ra những cách thức để bảo vệ tài khoản nếu khóa bị mất hoặc bị đánh cắp, mang lại cơ hội phát hiện và phòng thủ gian lận tốt hơn, đồng thời cho phép các ví có thêm chức năng mới. Mặc dù các ví hợp đồng thông minh đã tồn tại ngày nay, nhưng chúng rất khó để xây dựng vì giao thức Ethereum cần hỗ trợ chúng tốt hơn. Sự hỗ trợ bổ sung này được gọi là trừu tượng hóa tài khoản.

<ButtonLink variant="outline-color" href="/roadmap/account-abstraction/">Tìm hiểu thêm về trừu tượng hóa tài khoản</ButtonLink>

Việc thay đổi cách một ví ký các giao dịch cũng đặt ra một câu hỏi về thiết kế. Làm thế nào một người có thể kiểm tra xem những khóa nào vẫn kiểm soát tài khoản của họ sau một bản nâng cấp? Điều đó quan trọng khi các ví thêm hỗ trợ cho [chữ ký kháng lượng tử](/roadmap/security/quantum-resistance/#protecting-accounts).

## Nút cho mọi người {#nodes-for-everyone}

Người dùng chạy các [nút](/glossary/#node) không cần phải tin tưởng các bên thứ ba để cung cấp dữ liệu cho họ, và họ có thể tương tác nhanh chóng, riêng tư và không cần cấp phép với [chuỗi khối](/glossary/#blockchain) Ethereum. Tuy nhiên, việc chạy một nút hiện tại yêu cầu kiến thức kỹ thuật và dung lượng ổ đĩa đáng kể, nghĩa là nhiều người thay vào đó phải tin tưởng các bên trung gian.

Có một số bản nâng cấp sẽ giúp việc chạy các nút trở nên dễ dàng hơn nhiều và ít tốn tài nguyên hơn nhiều. Trạng thái của Ethereum dự kiến sẽ chuyển sang một cấu trúc cây mới, hiện được đề xuất dưới dạng cây nhị phân phân vùng trong [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297), tạo ra các bằng chứng nhỏ hơn nhiều. Ngoài ra, với [tính phi trạng thái](/roadmap/statelessness) hoặc [hết hạn dữ liệu](/roadmap/statelessness/#data-expiry), các nút Ethereum sẽ không cần lưu trữ bản sao của toàn bộ dữ liệu trạng thái Ethereum, giảm đáng kể yêu cầu về dung lượng ổ cứng. Các [nút nhẹ](/developers/docs/nodes-and-clients/light-clients/) sẽ cung cấp nhiều lợi ích của việc chạy một nút đầy đủ nhưng có thể chạy dễ dàng trên điện thoại di động hoặc bên trong các ứng dụng trình duyệt đơn giản.

<ButtonLink variant="outline" href="/roadmap/statelessness/">Tìm hiểu thêm về tính phi trạng thái</ButtonLink>

Với những bản nâng cấp này, rào cản để chạy một nút được giảm xuống gần như bằng không. Người dùng sẽ được hưởng lợi từ quyền truy cập an toàn, không cần cấp phép vào Ethereum mà không phải hy sinh dung lượng ổ đĩa hoặc CPU đáng kể trên máy tính hoặc điện thoại di động của họ, và sẽ không phải phụ thuộc vào các bên thứ ba để truy cập dữ liệu hoặc mạng lưới khi họ sử dụng các ứng dụng.

## Tiến độ hiện tại {#current-progress}

Các ví hợp đồng thông minh đã có sẵn, nhưng cần thêm nhiều bản nâng cấp để làm cho chúng phi tập trung và không cần cấp phép nhất có thể. EIP-4337 là một đề xuất hoàn thiện không yêu cầu bất kỳ thay đổi nào đối với giao thức của Ethereum. Hợp đồng thông minh chính được yêu cầu cho EIP-4337 đã được **triển khai vào tháng 3 năm 2023**. [EIP-7702](/roadmap/pectra/7702/), cho phép các EOA hiện tại sử dụng mã hợp đồng thông minh, đã đi vào hoạt động cùng với bản nâng cấp Pectra vào ngày 7 tháng 5 năm 2025. [Giao dịch khung](/roadmap/hegota/#frame-transactions) ([EIP-8141](https://eips.ethereum.org/EIPS/eip-8141)), cho phép một tài khoản tự quyết định điều gì được tính là một giao dịch hợp lệ, hiện được lên lịch cho bản nâng cấp Bogotá dự kiến.

**Tính phi trạng thái hoàn toàn vẫn đang trong giai đoạn nghiên cứu** và có thể mất vài năm nữa mới được triển khai. Có một số cột mốc trên con đường hướng tới tính phi trạng thái hoàn toàn, bao gồm cả việc hết hạn dữ liệu, có thể được triển khai sớm hơn. Các mục khác trong lộ trình, chẳng hạn như một cây trạng thái mới (hiện được đề xuất dưới dạng cây nhị phân phân vùng trong [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)) và [Tách biệt người đề xuất và người xây dựng](/roadmap/pbs/) cần phải được hoàn thành trước.

[Cây Verkle](/roadmap/verkle-trees/) đã được khám phá cho vai trò này, nhưng đề xuất cây Verkle ([EIP-6800](https://eips.ethereum.org/EIPS/eip-6800)) hiện đang bị đình trệ. EIP-8297 vẫn là một bản nháp và chưa được lên lịch cho một bản nâng cấp mạng lưới.

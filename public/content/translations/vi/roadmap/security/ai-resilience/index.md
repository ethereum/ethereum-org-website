---
title: "Chuẩn bị cho Ethereum trước AI tiên tiến"
description: "Cách những tiến bộ trong AI thay đổi tính bảo mật của Ethereum, những gì có và không có rủi ro, và cách giao thức đang được củng cố để ứng phó."
lang: vi
image: /images/roadmap/roadmap-security.png
alt: "Lộ trình Ethereum"
template: roadmap
summaryPoints:
  - Các công cụ AI hiện nay tìm ra lỗi phần mềm nhanh hơn tốc độ con người có thể đánh giá, và chúng giúp ích cho cả kẻ tấn công lẫn người phòng thủ
  - Phản ứng của Ethereum là củng cố, thông qua mật mã học bảo thủ, xác minh hình thức và nhiều nhóm độc lập
  - AI và điện toán lượng tử không yêu cầu hầu hết những người nắm giữ ETH phải làm bất cứ điều gì hôm nay
---

Chỉ trong vài năm, các mô hình AI đã đi từ chỗ hầu như không thể hoàn thành một dòng mã đến việc tìm ra các lỗ hổng thực sự trong một số phần mềm được đánh giá kỹ lưỡng nhất trên thế giới. Đối với một mạng lưới được xây dựng để bảo vệ giá trị trong nhiều thập kỷ, điều đó làm thay đổi bức tranh bảo mật. Trang này giải thích những gì AI thay đổi đối với Ethereum, những gì không, và cách giao thức đang được củng cố để ứng phó.

Tổ chức Ethereum đang chuẩn bị cho AI tiên tiến và [mối đe dọa từ máy tính lượng tử](/roadmap/security/quantum-resistance/) cùng lúc, bởi vì phần lớn các công việc đều giải quyết cả hai vấn đề này. Mục tiêu là một Ethereum "hậu lượng tử" và "hậu AI": được xây dựng để duy trì tính bảo mật trong một thế giới có cả hai.

<ExpandableCard title="Hiện nay Ethereum có gặp rủi ro từ AI không?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked is ethereum at risk from AI today?">

Không có kỹ thuật AI nào được biết đến công khai có thể phá vỡ các chữ ký bảo vệ tài khoản Ethereum, và hầu hết những người nắm giữ ETH không cần phải làm gì vì AI. Rủi ro gần hơn nằm ở phần mềm: AI đang làm cho các lỗi trong mã dễ tìm thấy hơn, đó là lý do tại sao các nhóm xây dựng máy khách và ứng dụng của Ethereum hiện đang củng cố mã của họ. Các nhà nghiên cứu cũng kỳ vọng AI sẽ đẩy nhanh quá trình nghiên cứu có thể làm suy yếu toán học đằng sau các chữ ký ngày nay. Các trình xác thực được lên kế hoạch chuyển sang các chữ ký an toàn lượng tử trước. Cho đến lúc đó, các hình phạt tự động đối với các phiếu bầu xung đột của trình xác thực sẽ bị tạm dừng từ ngày 7 tháng 1 năm 2027, bởi vì một chữ ký nhóm bị giả mạo có thể được sử dụng để phạt nhiều trình xác thực cùng một lúc.&#x2060;<sup>[[12]](#further-reading)</sup>

</ExpandableCard>

## Những gì AI thay đổi {#what-ai-changes}

AI ảnh hưởng đến tính bảo mật của Ethereum theo hai cách khác nhau: nó tăng tốc độ tìm kiếm lỗi trong phần mềm và nó có thể đẩy nhanh quá trình nghiên cứu về toán học đằng sau [mật mã học](/glossary/#cryptography).

### Tìm lỗi trong phần mềm {#finding-bugs}

Các mô hình AI đã và đang tìm ra lỗi trong phần mềm sản xuất nhanh hơn tốc độ con người có thể đánh giá. Tổ chức Ethereum lưu ý rằng điều này bao gồm hàng ngàn lỗi trong nhân Linux, một trong những cơ sở mã được xem xét kỹ lưỡng nhất trên thế giới.&#x2060;<sup>[[1]](#further-reading)</sup>

Mọi thứ được xây dựng trên Ethereum đều là phần mềm: các máy khách chạy mạng lưới, các [hợp đồng thông minh](/glossary/#smart-contract) mà các ứng dụng được xây dựng từ đó, và các ví mà mọi người sử dụng. Cùng những công cụ giúp kẻ tấn công tìm ra lỗ hổng cũng giúp ích cho người phòng thủ. Điều quan trọng là ai đến đó trước và lỗ hổng được khắc phục nhanh như thế nào.

### Làm suy yếu toán học đằng sau mật mã học {#weakening-the-math}

Mật mã học dựa trên các bài toán được cho là rất khó giải. Ví dụ, các chữ ký của Ethereum dựa trên các bài toán liên quan đến đường cong elliptic. Các mô hình AI đang bắt đầu cải thiện các thuật toán đã tồn tại trong nhiều thập kỷ, và các nhà nghiên cứu của Tổ chức Ethereum không cho rằng toán học đằng sau mật mã học sẽ là một ngoại lệ.&#x2060;<sup>[[1]](#further-reading)</sup>

Điều đó không có nghĩa là AI sẽ phá vỡ mật mã học của Ethereum. Như các nhà nghiên cứu của Tổ chức Ethereum đã nói:

> Điều này không ngụ ý ngay lập tức rằng AI có thể hoặc sẽ phá vỡ các giả định về độ khó mà mật mã học của chúng ta dựa vào.

Nhưng nó làm tăng thêm sự không chắc chắn về việc các giả định ngày nay sẽ tồn tại được bao lâu. Không giống như một cuộc tấn công lượng tử, một thuật toán tốt hơn sẽ không cần các loại phần cứng mới: nó có thể chạy trên các máy tính phi lượng tử hiện nay ngay khi ai đó tìm ra nó.

Các giả định mật mã học cũng có thể suy yếu đột ngột. Vào tháng 12 năm 2026, các nhà nghiên cứu của Tổ chức Ethereum đã cảnh báo rằng BN254, một đường cong elliptic được sử dụng bởi một số ứng dụng quyền riêng tư và hệ thống bằng chứng không kiến thức, "hiện nên được coi là không an toàn, kể cả đối với các kẻ tấn công cổ điển, phi lượng tử."&#x2060;<sup>[[2]](#further-reading)</sup> Cảnh báo không cho biết điểm yếu được tìm thấy như thế nào. Nó xuất hiện vài ngày sau khi các cơ quan an ninh Hoa Kỳ cho biết các công ty AI đã tiết lộ những khám phá ảnh hưởng đến một số mật mã học đang được sử dụng, đồng thời đánh giá không có mối đe dọa tức thời, trên diện rộng nào.&#x2060;<sup>[[3]](#further-reading)</sup> Cảnh báo này không ảnh hưởng đến tính bảo mật của sự đồng thuận của Ethereum hoặc của các tài khoản thông thường, và ETH cùng các token trong các ví thông thường không cần phải thực hiện hành động nào. Những người sử dụng các ứng dụng dựa trên BN254 nên làm theo hướng dẫn của các ứng dụng đó.

## Cách Ethereum đang ứng phó {#how-ethereum-is-responding}

Câu trả lời của Ethereum đối với AI không phải là một tính năng duy nhất. Đó là một cam kết về việc **củng cố**: làm cho mọi lớp trở nên khó bị phá vỡ hơn, ngay cả đối với một kẻ tấn công có các công cụ tốt hơn nhiều.

### Mật mã học bảo thủ {#conservative-cryptography}

Tổ chức Ethereum đang ủng hộ việc chuyển sang **mật mã học dựa trên mã băm**, dựa trên một số toán học bảo thủ và được nghiên cứu kỹ lưỡng nhất hiện có. Ethereum vốn đã phụ thuộc vào tính bảo mật của các hàm băm. Các lược đồ chữ ký mới vẫn cần được xem xét cẩn thận về cách chúng sử dụng các hàm đó và cách chúng được triển khai. Các nhà nghiên cứu của Tổ chức Ethereum đề xuất họ hàm băm Keccak cho tất cả công việc này, bao gồm Keccak-256, hàm băm mà Ethereum đã sử dụng kể từ khi ra mắt, bởi vì Keccak đã chịu đựng được nhiều năm nỗ lực phá vỡ và vẫn có biên độ an toàn lớn.&#x2060;<sup>[[4]](#further-reading)</sup>

Động thái tương tự cũng bảo vệ chống lại máy tính lượng tử, đó là lý do tại sao hai mối đe dọa này chia sẻ chung một kế hoạch. Các chữ ký của trình xác thực, tài khoản người dùng và dữ liệu mà các [bản cuộn](/glossary/#rollups) xuất bản đều sẽ chuyển đổi, mặc dù cơ chế chữ ký nào mà các tài khoản sẽ sử dụng vẫn đang được quyết định. [Cách Ethereum đang chuẩn bị cho máy tính lượng tử](/roadmap/security/quantum-resistance/#the-plan) giải thích chi tiết hơn về từng phần.

### Xác minh hình thức {#formal-verification}

Việc kiểm thử có thể cho thấy mã hoạt động trong các trường hợp mà ai đó đã nghĩ đến để kiểm thử. **Xác minh hình thức** tiến xa hơn: nó sử dụng bằng chứng toán học để cho thấy mã hoạt động chính xác như đặc tả của nó, điều này có thể loại trừ toàn bộ các loại lỗi mà đặc tả và bằng chứng bao hàm. Điều đó quan trọng hơn khi những kẻ tấn công có thể tìm kiếm lỗi ở tốc độ của máy móc.

Các nhà nghiên cứu của Ethereum muốn các thành phần cốt lõi được xác minh hình thức. EthLib là một ví dụ: một thư viện các khối xây dựng của Ethereum, từ các hàm băm và chữ ký đến các quy tắc đồng thuận, với các bằng chứng được máy kiểm tra.&#x2060;<sup>[[5]](#further-reading)</sup> Tổ chức Ethereum cũng hỗ trợ xác minh hình thức cho các zkEVM, các hệ thống chứng minh các giao dịch Ethereum đã được thực thi chính xác, cùng với các hệ thống bằng chứng mà chúng dựa vào.&#x2060;<sup>[[6]](#further-reading)</sup>

### Bảo mật trước tính năng {#security-before-features}

Tổ chức Ethereum đã tăng gấp đôi quy mô của nhóm bảo mật giao thức và đã rút một trong những đề xuất của riêng mình khỏi [bản nâng cấp Hegotá](/roadmap/hegota/) được lên kế hoạch ban đầu để giải phóng thời gian kỹ thuật cho việc củng cố.&#x2060;<sup>[[1]](#further-reading)</sup> Vào tháng 12 năm 2026, họ đã đưa bảo mật hậu lượng tử và AI trở thành ưu tiên hàng đầu cho mọi nhân viên của mình, "thậm chí phải đánh đổi bằng tiến độ trên các lộ trình khác."&#x2060;<sup>[[7]](#further-reading)</sup>

Một giao thức đơn giản hơn cũng khiến những kẻ tấn công có ít cơ hội để khai thác hơn. [Đơn giản hóa Ethereum](/roadmap/security/#simpler-and-more-efficient-protocol) và loại bỏ nợ kỹ thuật là một phần của cùng nỗ lực này.

### Nhiều nhóm độc lập {#independent-teams}

Ethereum chạy trên [một số máy khách được xây dựng độc lập](/developers/docs/nodes-and-clients/client-diversity/), điều này giúp hạn chế thiệt hại mà một lỗi trong bất kỳ máy khách nào có thể gây ra. [Chương trình tiền thưởng tìm lỗi](/bug-bounty/) trao thưởng cho bất kỳ ai tìm thấy sự cố và báo cáo nó một cách có trách nhiệm, và các công cụ AI có thể giúp mỗi nhóm này tìm và khắc phục sự cố nhanh hơn.

## Điều này có ý nghĩa gì đối với bạn {#what-this-means-for-you}

- **Nếu bạn nắm giữ ETH:** hầu hết những người nắm giữ không cần phải làm gì hôm nay vì những mối đe dọa này. Nếu một bản nâng cấp sau này cung cấp cho bạn những cách mới để bảo mật tài khoản của mình, sự hỗ trợ sẽ khác nhau tùy theo ví, vì vậy hãy theo dõi các thông báo chính thức từ ví của bạn. **Không có bản nâng cấp nào yêu cầu bạn gửi ETH của mình cho bất kỳ ai hoặc chia sẻ cụm từ khôi phục của bạn.** Hãy lường trước việc những kẻ lừa đảo sẽ sử dụng các tiêu đề về AI và mật mã học bị phá vỡ để tạo ra sự hoảng loạn.
- **Nếu bạn chạy một trình xác thực:** hãy cập nhật phần mềm máy khách của bạn và [kiểm tra thông báo hiện tại dành cho các trình xác thực](/staking/#validator-notice).
- **AI cũng đã làm thay đổi các trò lừa đảo.** Các video deepfake, giọng nói được nhân bản và các chatbot AI trỏ đến các trang web giả mạo đều đang được sử dụng hiện nay. [Tìm hiểu cách phát hiện các trò lừa đảo tiền mã hóa](/security/scams/).
- **Nếu bạn để các tác nhân AI sử dụng ví của mình:** hãy cấp cho chúng một tài khoản riêng biệt chỉ với số tiền chúng cần và thiết lập giới hạn chi tiêu. [Tìm hiểu cách quản lý các phê duyệt và ủy quyền](/security/ethereum/#manage-approvals-permits-and-delegations).
- **Nếu bạn xây dựng trên Ethereum:** hãy giả định rằng những kẻ tấn công có các công cụ AI có thể đọc mã của bạn nhanh hơn bất kỳ con người nào. Sử dụng các cuộc kiểm toán, các phương pháp hình thức và tiền thưởng tìm lỗi, đồng thời sử dụng chính các công cụ AI đó để tìm kiếm sự cố trước khi những kẻ tấn công làm điều đó. Nếu ứng dụng, rollup hoặc cầu nối của bạn dựa vào các bằng chứng BN254, hãy kiểm tra lại các hệ thống phòng thủ của nó ngay bây giờ.

## Dòng thời gian {#timeline}

Khả năng chống chịu AI chia sẻ dòng thời gian của nó với [việc chuyển sang mật mã học an toàn lượng tử](/roadmap/security/quantum-resistance/#timeline). Đây là các mục tiêu cho mạng lưới, không phải là cam kết hay thời hạn cho người dùng ví, và chúng có thể thay đổi.

- **Heze, sau đó là Izar (chưa ấn định ngày):** Heze và một bản đồng hành trên lớp thực thi cho phép các trình xác thực đăng ký các khóa kháng lượng tử. Izar được lên kế hoạch để chuyển các trình xác thực sang các khóa này&#x2060;<sup>[[11]](#further-reading)</sup>
- **Bogotá (mục tiêu dự kiến: cuối quý đầu tiên hoặc đầu quý hai năm 2027):** bản nâng cấp này được lên kế hoạch để cho phép các tài khoản chọn tham gia vào các chữ ký kháng lượng tử. Các nhà phát triển cốt lõi đã giữ mục tiêu này vào ngày 29 tháng 12 năm 2026, nhưng đây không phải là ngày được xác nhận&#x2060;<sup>[[11]](#further-reading)</sup>
- **Nửa đầu năm 2027 (mục tiêu của Ethlabs):** mục tiêu mà Ethlabs đặt ra vào ngày 8 tháng 12 năm 2026 cho một lớp cơ sở Ethereum hậu lượng tử, có khả năng chống chịu AI. Điều này không có nghĩa là mọi ví, ứng dụng và mạng lưới lớp 2 sẽ chuyển đổi vào thời điểm đó&#x2060;<sup>[[8]](#further-reading)</sup>

<LinkWithArrow href="https://pq.ethereum.org/plan/">Xem thông tin mới nhất về kế hoạch hậu lượng tử của Ethereum</LinkWithArrow>

## Câu hỏi thường gặp {#faq}

<ExpandableCard title="AI có thể phá vỡ mật mã học của Ethereum không?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked can AI break ethereum's cryptography?">

Cho đến nay vẫn chưa có ai chứng minh được điều đó. Không có kỹ thuật AI nào được biết đến công khai có thể phá vỡ các chữ ký bảo vệ tài khoản và trình xác thực Ethereum, và nhiều nhà nghiên cứu cho rằng một sự phá vỡ đột ngột là khó xảy ra. Dù sao thì họ cũng đang chuẩn bị, bởi vì một thuật toán tốt hơn có thể xuất hiện bất cứ lúc nào. Việc chuyển sang mật mã học bảo thủ, dựa trên mã băm sẽ làm giảm rủi ro đó.

</ExpandableCard>

<ExpandableCard title="Tại sao AI và điện toán lượng tử được coi là cùng một vấn đề?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked why are AI and quantum treated as one problem?">

Cả hai đều có thể làm suy yếu toán học mà các chữ ký ngày nay dựa vào, và việc thay thế mật mã học đường cong elliptic bằng mật mã học dựa trên mã băm sẽ giải quyết vấn đề đó cho cả hai. Việc coi chúng như một chương trình duy nhất giúp tránh được hai quá trình di chuyển riêng biệt. Khía cạnh phần mềm của mối đe dọa AI cần câu trả lời riêng: củng cố và xác minh hình thức. Một số nhà nghiên cứu coi hai mục tiêu này là riêng biệt thay vì bổ sung cho nhau, và chỉ ra rằng việc viết lại phần mềm máy khách cho mật mã học mới sẽ thêm mã mới cần được bảo mật.&#x2060;<sup>[[9]](#further-reading)</sup>

</ExpandableCard>

<ExpandableCard title="'Hậu AI' có nghĩa là Ethereum an toàn trước bất kỳ AI nào trong tương lai không?" eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">

Không. "Hậu AI" là một mục tiêu, không phải là một sự đảm bảo. Các nhà nghiên cứu của Ethlabs đứng sau kế hoạch năm 2027 mô tả nó là mật mã học dựa trên càng ít giả định càng tốt, và phần mềm máy khách được củng cố chống lại các mô hình AI tìm kiếm lỗi trên quy mô lớn.&#x2060;<sup>[[10]](#further-reading)</sup> Không có hệ thống nào có thể được chứng nhận là an toàn trước mọi khả năng trong tương lai. Mục đích là làm cho Ethereum trở nên khó bị phá vỡ nhất có thể và tiếp tục cải thiện nó.

</ExpandableCard>

## Đọc thêm {#further-reading}

1. [PQAI #0: Chuẩn bị cho Ethereum trong một thế giới hậu lượng tử, hậu AI](https://blog.ethereum.org/2026/11/23/pqai-0) - _Tổ chức Ethereum_
2. [Cảnh báo bảo mật về đường cong BN254](https://blog.ethereum.org/2026/12/06/bn254-security-warning) - _Tổ chức Ethereum_
3. [Tuyên bố chung về những tiến bộ gần đây trong khả năng mật mã học và an ninh mạng](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) - _CISA, NSA và ONCD_
4. [PQAI #1: Một mã băm để thống trị tất cả: Keccak-256 cho kỷ nguyên hậu lượng tử, hậu AI của Ethereum](https://blog.ethereum.org/2026/11/24/pqai-1) - _Tổ chức Ethereum_
5. [EthLib: các nguyên thủy Ethereum được xác minh hình thức](https://github.com/ethereum/EthLib) - _GitHub_
6. [Dự án zkEVM đã được xác minh](https://verified-zkevm.org/) - _Tổ chức Ethereum_
7. [PQAI #2: Chế độ chiến tranh mật mã học](https://blog.ethereum.org/2026/12/08/pqai-2) - _Tổ chức Ethereum_
8. [Kế hoạch hậu lượng tử của Ethereum](https://pq.ethereum.org/plan/) - _Tổ chức Ethereum_
9. [Những suy nghĩ ban đầu về pqai27](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_
10. [Góc nhìn của Ethlabs về dòng thời gian hậu lượng tử và hậu AI](https://ethereum-magicians.org/t/an-ethlabs-view-on-post-quantum-and-post-ai-timelines-pqai27/30351) - _Ethlabs_
11. [Cuộc gọi All Core Devs Execution #252, ngày 29 tháng 12 năm 2026](https://forkcast.org/calls/acde/252/) - _Forkcast_
12. [Bản nâng cấp lớp đồng thuận cho ngày 7 tháng 1 năm 2027: tạm dừng các hình phạt cắt giảm tự động đối với người chứng thực](https://blog.ethereum.org/2026/12/29/cl-upgrade-jan727) - _Tổ chức Ethereum_

- [Chuẩn bị cho Ethereum trước máy tính lượng tử](/roadmap/security/quantum-resistance/)
- [Tại sao bảo mật lại quan trọng](/security/)

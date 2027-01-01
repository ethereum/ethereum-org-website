---
title: "Điện toán lượng tử và AI có thể thay đổi bảo mật kỹ thuật số như thế nào"
metaTitle: "Điện toán lượng tử và AI, được giải thích qua một khoản thanh toán"
description: "Theo dõi một khoản thanh toán từ ví của bạn đến mạng lưới Ethereum để xem điện toán lượng tử và AI đặt ra những thách thức khác nhau như thế nào đối với bảo mật kỹ thuật số."
lang: vi
---

Hãy tưởng tượng bạn gửi cho một người bạn 0.1 ETH. Đằng sau khoản thanh toán đơn giản đó, ví của bạn chứng minh bạn đã ủy quyền cho nó và Ethereum kiểm tra xem nó có tuân thủ các quy tắc hay không.

Điện toán lượng tử và trí tuệ nhân tạo (AI) có thể làm suy yếu một số giả định bảo mật đằng sau cả hai bước này. Những câu hỏi tương tự cũng quan trọng đối với các ngân hàng, trình duyệt và các dịch vụ kỹ thuật số khác.

## Ai đã ủy quyền khoản thanh toán? {#authorization}

[Ví](/wallets/) của bạn sử dụng một khóa riêng tư để tạo chữ ký số cho giao dịch. Nếu thay đổi số tiền hoặc người nhận, chữ ký sẽ không còn khớp nữa. Các máy tính khác có thể kiểm tra nó mà không cần biết khóa riêng tư của bạn.

Đối với hầu hết các tài khoản Ethereum, điều này dựa trên một phép tính dễ thực hiện theo một chiều và cực kỳ khó đảo ngược. Một máy tính lượng tử đủ mạnh có thể khôi phục khóa riêng tư từ một khóa công khai và sử dụng nó để giả mạo chữ ký. Khóa công khai của một tài khoản sẽ hiển thị khi nó gửi một giao dịch.

Hiện nay chưa có máy tính lượng tử nào được công bố công khai có thể làm điều này với các tài khoản Ethereum. Tổ chức Ethereum cũng dự đoán AI sẽ cải thiện các phương pháp được sử dụng để tấn công mật mã học, nhưng hiện tại chưa có kỹ thuật AI nào được biết đến có thể phá vỡ các chữ ký của Ethereum. Việc phát triển và thử nghiệm các phương pháp ký mới cần có thời gian, đó là lý do tại sao công việc này đã được bắt đầu.

## Phần mềm có tuân thủ các quy tắc không? {#software}

Giả sử một ứng dụng chia hóa đơn bữa tối. Bạn chấp thuận một khoản thanh toán và một [hợp đồng thông minh](/smart-contracts/) sẽ chia số tiền đó cho ba người bạn. Điều gì sẽ xảy ra nếu một lỗi làm tròn khiến một số tiền bị kẹt lại trong hợp đồng?

Các công cụ AI có thể giúp mọi người tìm kiếm những lỗi như thế này trên hàng nghìn dòng mã. Một nhóm phát triển ứng dụng có thể kiểm tra các trường hợp bất thường trước khi phát hành phần mềm. Một kẻ tấn công có thể sử dụng các công cụ tương tự để phát hiện ra lỗi tương tự trong một ứng dụng mà mọi người đang sử dụng.

Một chữ ký hợp lệ cho mạng lưới biết bạn đã chấp thuận giao dịch. Nó không thể cho bạn biết liệu mã có thực hiện những gì bạn mong đợi hay không.

## Tại sao điều này cần sự phối hợp? {#coordination}

Khi ví của bạn bắt đầu tạo ra một loại chữ ký mới, các máy tính kiểm tra nó cũng cần phải hiểu được nó. Việc chỉ thêm một chữ ký mới là không đủ: khóa ban đầu của tài khoản phải được vô hiệu hóa để nó không thể tiếp tục chấp thuận một khoản thanh toán.

Đây là lý do tại sao một thay đổi đối với Ethereum, một bản cập nhật ví và một thay đổi đối với tài khoản của chính bạn có thể xảy ra ở các thời điểm khác nhau.

## Tìm hiểu thêm {#learn-more}

<Grid balanced={2}>

<Card size="lg" title="Điện toán lượng tử" description="Liệu ai đó có thể giả mạo bằng chứng rằng bạn đã chấp thuận một khoản thanh toán?" ctaLabel="Đọc về khả năng kháng lượng tử" href="/roadmap/security/quantum-resistance/" />

<Card size="lg" title="Trí tuệ nhân tạo" description="Liệu ai đó có thể tìm ra lỗi trong phần mềm xử lý thanh toán của bạn?" ctaLabel="Đọc về khả năng chống chịu AI" href="/roadmap/security/ai-resilience/" />

</Grid>

Cả hai đều là một phần của [lộ trình bảo mật Ethereum](/roadmap/security/).

## Tôi có thể theo dõi công việc này ở đâu? {#follow}

Hầu hết những người nắm giữ hiện nay không có lý do gì để di chuyển ETH vì điện toán lượng tử. Không bao giờ chia sẻ cụm từ khôi phục của bạn với bất kỳ ai đề nghị nâng cấp và [tìm hiểu cách phát hiện lừa đảo](/security/scams/).

<Card size="lg" title="Theo dõi công việc bảo mật AI và hậu lượng tử của Ethereum" description="Tìm hướng dẫn mới nhất cho vai trò của bạn, kế hoạch triển khai, nghiên cứu và câu trả lời cho các câu hỏi thường gặp trên pq.ethereum.org." ctaLabel="Tìm hướng dẫn cho tình huống của bạn" href="https://pq.ethereum.org/for-you/" />

- [Kế hoạch triển khai](https://pq.ethereum.org/plan/)
- [Các cập nhật mới nhất](https://pq.ethereum.org/updates/)
- [Hỏi và đáp](https://pq.ethereum.org/faq/)

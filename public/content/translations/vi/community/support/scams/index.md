---
title: "Tôi đã bị lừa đảo hoặc mất tiền"
metaTitle: "Trợ giúp & báo cáo lừa đảo"
description: "Phải làm gì nếu bạn bị lừa đảo, cách bảo vệ tài sản còn lại của bạn và nơi báo cáo gian lận."
lang: vi
---

Các vụ lừa đảo tiền mã hóa nhắm vào những người ở mọi cấp độ kinh nghiệm, bao gồm cả các chuyên gia trong lĩnh vực tài chính và công nghệ. Bạn không đơn độc và việc tìm đến đây là bước đi đầu tiên đúng đắn.

<Alert variant="error">
<AlertEmoji text=":rotating_light:"/>
<AlertContent>
<AlertDescription>

**Không ai có thể đảo ngược các giao dịch chuỗi khối.** Nếu ai đó liên hệ với bạn và tuyên bố rằng họ có thể thu hồi tiền của bạn với một khoản phí, thì đó gần như chắc chắn là một vụ lừa đảo thứ hai. Xem phần [lừa đảo thu hồi tài sản](#recovery-scams) bên dưới.

</AlertDescription>
</AlertContent>
</Alert>

## Chuyện gì đã xảy ra? {#what-happened}

- [Tôi đã gửi tiền mã hóa cho kẻ lừa đảo, hoặc đã ký một thứ gì đó mà lẽ ra tôi không nên ký](#secure-assets)
- [Tài khoản sàn giao dịch của tôi đã bị hack, hoặc tôi không thể rút tiền của mình](#exchanges)
- [Tôi đã mua một token vô giá trị hoặc không thể bán được](#worthless-tokens)
- [Tôi đã mua ETH hoặc token trên mạng thử nghiệm](#testnet-tokens)
- [Có người đang đề nghị thu hồi tiền giúp tôi](#recovery-scams)

## Bảo vệ tài sản còn lại của bạn {#secure-assets}

Nếu bạn đã tương tác với một kẻ lừa đảo hoặc nghi ngờ ví của mình bị xâm phạm, hãy thực hiện ngay các bước sau. Nếu tài khoản của bạn trống rỗng, đừng gửi ETH vào đó để trả phí: một tài khoản bị xâm phạm có thể được thiết lập để lấy đi bất cứ thứ gì vừa chuyển đến ngay lập tức.

1. **Chuyển số tiền còn lại** sang một ví mới với **cụm từ khôi phục mới**, được tạo trên một thiết bị mà bạn tin tưởng. Một tài khoản mới bên trong cùng một ví là không an toàn
2. **Thu hồi các chấp thuận token.** Những kẻ lừa đảo thường lừa bạn chấp thuận việc chi tiêu token không giới hạn. Việc thu hồi các quyền này sẽ ngăn chặn việc ví của bạn tiếp tục bị rút cạn. Nếu cụm từ khôi phục hoặc khóa riêng tư của bạn bị lộ, hãy bỏ qua bước này: kẻ lừa đảo có thể chuyển token của bạn trực tiếp, vì vậy hãy coi như tài khoản đó đã mất
3. **Thay đổi mật khẩu** trên bất kỳ tài khoản sàn giao dịch nào có thể được liên kết
4. **Bật xác thực hai yếu tố (2FA)** trên tất cả các tài khoản liên quan đến tiền mã hóa
5. **Kiểm tra xem tài khoản của bạn có được liên kết với mã của người khác hay không.** Những kẻ lừa đảo có thể lừa bạn thông qua việc ký một "sự ủy quyền tài khoản" cho phép chúng kiểm soát tài khoản của bạn. [Kiểm tra và gỡ bỏ nó](/guides/how-to-check-and-remove-eip-7702-delegation/) nếu bạn không tự thiết lập. Giống như việc thu hồi, điều này chỉ hữu ích nếu cụm từ khôi phục của bạn vẫn an toàn

Nếu tiền đang bị rút cạn ngay lúc này, [SEAL 911](https://securityalliance.org/our-work/seal-911) sẽ kết nối bạn với các nhà nghiên cứu bảo mật tình nguyện, những người phản ứng với các vụ hack đang diễn ra. Chỉ liên hệ với họ thông qua trang web chính thức của họ, vì những kẻ lừa đảo cũng đóng giả làm người hỗ trợ thu hồi.

### Cách thu hồi quyền phê duyệt token {#revoke-approvals}

Khi bạn tương tác với một ứng dụng phi tập trung (dapp) hoặc hợp đồng thông minh, bạn có thể đã cấp cho nó quyền chi tiêu token của mình. Nếu một kẻ lừa đảo lừa bạn phê duyệt một hợp đồng độc hại, chúng có thể tiếp tục rút cạn token của bạn ngay cả sau vụ lừa đảo ban đầu.

Sử dụng các công cụ này để kiểm tra và thu hồi quyền phê duyệt:

- [Revoke.cash](https://revoke.cash/): kết nối ví của bạn để xem tất cả các quyền phê duyệt đang hoạt động và thu hồi chúng
- [Revokescout](https://eth.blockscout.com/essential-dapps/revoke): kiểm tra và thu hồi quyền phê duyệt thông qua Blockscout
- [Trình kiểm tra phê duyệt token của Etherscan](https://etherscan.io/tokenapprovalchecker): kiểm tra và thu hồi quyền phê duyệt thông qua Etherscan

<DocLink href="/guides/how-to-revoke-token-access/">
  Hướng dẫn từng bước: Cách thu hồi quyền truy cập token
</DocLink>

## Nếu bạn sử dụng một sàn giao dịch tập trung {#exchanges}

Các sàn giao dịch như Coinbase, Kraken hoặc Binance nắm giữ tiền mã hóa thay cho bạn. Không giống như một ví mà bạn kiểm soát, đôi khi họ có thể đóng băng hoặc thu hồi số tiền vẫn còn bên trong nền tảng của họ, vì vậy hãy liên hệ với họ thật nhanh.

- **Nếu tài khoản sàn giao dịch của bạn bị hack,** hãy liên hệ ngay với nhóm hỗ trợ của sàn giao dịch, nhưng chỉ thông qua trang web hoặc ứng dụng chính thức của họ. Các tài khoản hỗ trợ giả mạo trên mạng xã hội và trong các quảng cáo tìm kiếm nhắm mục tiêu chính xác vào những người trong tình huống này. Sau đó, hãy thay đổi mật khẩu của bạn, thiết lập lại xác thực hai yếu tố và kiểm tra các địa chỉ rút tiền, khóa API hoặc thiết bị mà bạn không nhận ra
- **Nếu bạn đã gửi tiền mã hóa từ một sàn giao dịch cho kẻ lừa đảo,** sàn giao dịch không thể đảo ngược việc rút tiền. Dù sao thì hãy báo cáo việc này cho sàn giao dịch và cơ quan thực thi pháp luật. Nếu số tiền đó được chuyển đến một sàn giao dịch khác, sàn giao dịch đó có thể đóng băng chúng
- **Nếu một "nền tảng" không cho phép bạn rút tiền** trừ khi bạn trả một khoản phí, thuế hoặc tiền gửi trước, thì đó là một vụ lừa đảo. Hãy ngừng gửi tiền. Các sàn giao dịch thực sự sẽ khấu trừ phí từ số dư của bạn; họ không bao giờ yêu cầu bạn gửi thêm tiền trước
- **Nếu một sàn giao dịch đóng cửa hoặc đóng băng việc rút tiền,** việc lấy lại tiền thường phải thông qua một quy trình pháp lý chính thức, chẳng hạn như yêu cầu bồi thường phá sản. Những kẻ lừa đảo gửi các email "yêu cầu nhận tiền của bạn" giả mạo hiển thị tên của sàn giao dịch nhưng đến từ một địa chỉ khác, vì vậy hãy kiểm tra địa chỉ email đầy đủ của người gửi, không chỉ tên và chỉ nhấp vào các liên kết từ trang web chính thức của sàn giao dịch hoặc quản trị viên do tòa án chỉ định

## Nếu bạn đã mua một token vô giá trị {#worthless-tokens}

Bất kỳ ai cũng có thể tạo ra một token, đặt cho nó bất kỳ tên nào và làm cho nó trông có vẻ giá trị, bao gồm cả việc sao chép một token thật. Nếu bạn đã mua một token bị rớt giá xuống 0, không thể bán được hoặc hóa ra là đồ giả:

- **Đừng gửi thêm tiền** hoặc chấp thuận bất cứ điều gì để "mở khóa" hoặc bán nó. Các token được xây dựng sao cho chỉ người tạo mới có thể bán là một cái bẫy phổ biến
- **Bỏ qua các token mà bạn không mong đợi.** Nếu có một token xuất hiện trong ví của bạn, đừng truy cập vào các liên kết trong tên của nó hoặc cố gắng bán nó
- **Kiểm tra địa chỉ hợp đồng** so với địa chỉ được liệt kê trên trang web chính thức của dự án trước khi bạn mua bất cứ thứ gì một lần nữa
- **Báo cáo địa chỉ hợp đồng của token** trên Chainabuse hoặc Etherscan để cảnh báo những người khác

Những tổn thất từ việc một token mất giá trị thường không thể thu hồi được và những người tạo ẩn danh từ bỏ dự án cùng với tiền của các nhà đầu tư (một vụ "rug pull") hiếm khi bị bắt.

<DocLink href="/guides/how-to-id-scam-tokens/">
  Cách nhận biết các token lừa đảo
</DocLink>

## Nếu bạn đã mua ETH hoặc token trên mạng thử nghiệm {#testnet-tokens}

Các mạng thử nghiệm là mạng lưới thực hành dành cho các nhà phát triển. ETH và token của họ, chẳng hạn như Sepolia ETH, được dùng miễn phí và **không có giá trị thực**. Nếu ai đó bán cho bạn các token trên mạng thử nghiệm như thể chúng là thật, hoặc hứa sẽ chuyển đổi chúng thành ETH thật, thì đó là một vụ lừa đảo.

Nếu ví của bạn hiển thị một số dư mà bạn không mong đợi, hãy kiểm tra xem nó đang ở trên mạng lưới nào. Các nhà phát triển cần ETH trên mạng thử nghiệm có thể nhận nó miễn phí từ [các vòi (faucet)](/developers/docs/networks/#sepolia).

## Báo cáo các địa chỉ và trang web lừa đảo {#report}

Việc báo cáo giúp cảnh báo những người dùng khác và có thể hỗ trợ các cuộc điều tra của cơ quan thực thi pháp luật. Ghi lại mọi thứ: mã băm giao dịch, địa chỉ ví, ảnh chụp màn hình và bất kỳ thông tin liên lạc nào với kẻ lừa đảo.

### Báo cáo một địa chỉ lừa đảo {#report-address}

- [Chainabuse](https://www.chainabuse.com/): cơ sở dữ liệu báo cáo gian lận và lừa đảo do cộng đồng thúc đẩy. Gửi báo cáo và tìm kiếm các địa chỉ lừa đảo đã biết
- [Báo cáo Etherscan](https://info.etherscan.com/report-address/): gắn cờ một địa chỉ trên trình khám phá khối Ethereum được sử dụng nhiều nhất
- [CryptoScamDB](https://cryptoscamdb.org/): cơ sở dữ liệu mã nguồn mở theo dõi các vụ lừa đảo tiền mã hóa

### Báo cáo một trang web hoặc tài khoản mạng xã hội lừa đảo {#report-website}

- [PhishTank](https://phishtank.org/): gửi và xác minh các URL lừa đảo (phishing)
- [Duyệt web an toàn của Google](https://safebrowsing.google.com/safebrowsing/report_phish/): báo cáo các trang web lừa đảo cho Google để chúng bị chặn trên Chrome và các trình duyệt khác
- [Netcraft](https://report.netcraft.com/report): báo cáo các trang web độc hại và gian lận
- Báo cáo trực tiếp trên nền tảng mạng xã hội nơi xảy ra vụ lừa đảo (Twitter/X, Discord, Telegram đều có tính năng báo cáo)

### Báo cáo cho cơ quan thực thi pháp luật {#report-law-enforcement}

- **Hoa Kỳ:** [Trung tâm Khiếu nại Tội phạm Internet của FBI (IC3)](https://www.ic3.gov/)
- **Vương quốc Anh:** [Báo cáo gian lận](https://www.reportfraud.police.uk/) (Anh, xứ Wales và Bắc Ireland; ở Scotland, hãy gọi cho Cảnh sát Scotland theo số 101)
- **Liên minh Châu Âu:** [Europol](https://www.europol.europa.eu/report-a-crime)
- **Các quốc gia khác:** nộp báo cáo cho cảnh sát địa phương của bạn. Gian lận tiền mã hóa là một tội ác ở hầu hết các khu vực pháp lý

## Phân tích những gì đã xảy ra {#analyze}

Việc hiểu rõ tiền của bạn đã đi đâu có thể giúp ích cho các báo cáo và có thể hỗ trợ các nỗ lực thu hồi nếu số tiền đó được chuyển đến một sàn giao dịch tập trung.

- [Blockscout](https://eth.blockscout.com/): trình khám phá khối mã nguồn mở để tra cứu bất kỳ mã băm giao dịch hoặc địa chỉ ví nào nhằm xem tiền đã được gửi đi đâu
- [Etherscan](https://etherscan.io/): tra cứu bất kỳ mã băm giao dịch hoặc địa chỉ ví nào để xem tiền đã được gửi đi đâu
- [Tra cứu Chainabuse](https://www.chainabuse.com/): kiểm tra xem một địa chỉ đã bị các nạn nhân khác báo cáo hay chưa
- [MetaSleuth](https://metasleuth.io/) của BlockSec: công cụ theo dõi giao dịch trực quan giúp lập bản đồ dòng tiền

**Nếu tiền đã được gửi đến một sàn giao dịch tập trung** (như Coinbase, Binance, Kraken), hãy liên hệ ngay với nhóm hỗ trợ của họ cùng với thông tin chi tiết về giao dịch. Các sàn giao dịch đôi khi có thể đóng băng các tài khoản bị gắn cờ gian lận.

## Sự thật phũ phàng {#hard-truth}

Bởi vì Ethereum là phi tập trung, không có cơ quan trung ương nào có thể đảo ngược các giao dịch hoặc thu hồi số tiền bị đánh cắp. Một khi giao dịch được xác nhận trên chuỗi khối, nó là quyết định cuối cùng.

Việc báo cáo vẫn có giá trị. Các báo cáo giúp cơ quan thực thi pháp luật theo dõi các đường dây gian lận có tổ chức và việc gắn cờ các địa chỉ trên Chainabuse và Etherscan sẽ cảnh báo cho những nạn nhân tiềm năng trong tương lai.

## Coi chừng các vụ lừa đảo thu hồi tài sản {#recovery-scams}

Các vụ lừa đảo thu hồi tài sản đặc biệt nhắm vào những người đã bị mất tiền. Những kẻ lừa đảo theo dõi mạng xã hội để tìm những người đang nói về việc bị lừa đảo, sau đó tiếp cận và đóng giả làm "điều tra viên chuỗi khối" hoặc "chuyên gia thu hồi tiền mã hóa".

Chúng hứa hẹn sẽ theo dõi và thu hồi số tiền mã hóa bị đánh cắp của bạn với một khoản phí trả trước. Sau khi bạn trả tiền, chúng sẽ biến mất. Một số kẻ giả danh cảnh sát hoặc các cơ quan chính phủ, hoặc gửi cho bạn các trang web báo cáo tội phạm giả mạo, vì vậy hãy tự mình nhập địa chỉ của một trang web báo cáo chính thức vào trình duyệt của bạn.

**Không có dịch vụ hợp pháp nào có thể đảo ngược các giao dịch chuỗi khối.** Bất kỳ ai hứa hẹn điều này đều đang nói dối. Đây là một trong những vụ lừa đảo tiếp nối phổ biến nhất.

## Học cách nhận biết các trò lừa đảo khác {#scam-types}

Những kẻ lừa đảo sử dụng lại cùng một vài mánh khóe, từ các chương trình tặng quà giả mạo và những kẻ mạo danh cho đến các bẫy chữ ký. Việc tìm hiểu chúng là cách tốt nhất để tránh bị nhắm mục tiêu một lần nữa: xem [cách nhận biết các trò lừa đảo tiền mã hóa](/security/scams/).

---
title: The Merge
description: "Tìm hiểu về The Merge, khi Mạng chính Ethereum chuyển từ bằng chứng công việc sang bằng chứng cổ phần vào tháng 9 năm 2022, cắt giảm khoảng 99,95% mức sử dụng năng lượng."
lang: vi
template: upgrade
image: /images/upgrades/merge.png
alt:
summaryPoints:
  - "Mạng chính Ethereum sử dụng bằng chứng cổ phần (PoS), nhưng không phải lúc nào cũng như vậy."
  - "Bản nâng cấp từ cơ chế bằng chứng công việc (PoW) ban đầu sang bằng chứng cổ phần (PoS) được gọi là The Merge."
  - "The Merge đề cập đến việc Mạng chính Ethereum ban đầu hợp nhất với một Chuỗi khối bằng chứng cổ phần riêng biệt được gọi là Chuỗi Beacon, hiện tồn tại dưới dạng một Chuỗi duy nhất."
  - "The Merge đã giảm mức tiêu thụ năng lượng của Ethereum xuống khoảng 99,95%."
---

<UpgradeStatus isShipped dateKey="page-upgrades:page-upgrades-beacon-date">
  The Merge đã được thực thi vào ngày 15 tháng 9 năm 2022. Điều này đã hoàn tất quá trình chuyển đổi của Ethereum sang đồng thuận bằng chứng cổ phần (PoS), chính thức loại bỏ bằng chứng công việc (PoW) và giảm mức tiêu thụ năng lượng xuống khoảng 99,95%.
</UpgradeStatus>

## The Merge là gì? {#what-is-the-merge}

The Merge là sự kết hợp giữa lớp thực thi ban đầu của Ethereum (Mạng chính đã tồn tại kể từ [khối nguyên thủy](/ethereum-forks/#frontier)) với lớp đồng thuận bằng chứng cổ phần (PoS) mới của nó, Chuỗi Beacon. Nó đã loại bỏ nhu cầu khai thác tiêu tốn nhiều năng lượng và thay vào đó cho phép mạng lưới được bảo mật bằng cách sử dụng ETH đã đặt cọc. Đây là một bước tiến thực sự thú vị trong việc hiện thực hóa tầm nhìn của [Ethereum](/)—khả năng mở rộng, bảo mật và tính bền vững cao hơn.

<MergeInfographic />

Ban đầu, [Chuỗi Beacon](/roadmap/beacon-chain/) được phát hành tách biệt với [Mạng chính](/glossary/#mainnet). Mạng chính Ethereum - với tất cả các Tài khoản, số dư, hợp đồng thông minh và trạng thái Chuỗi khối - tiếp tục được bảo mật bằng [bằng chứng công việc (PoW)](/developers/docs/consensus-mechanisms/pow/), ngay cả khi Chuỗi Beacon chạy song song bằng cách sử dụng [bằng chứng cổ phần (PoS)](/developers/docs/consensus-mechanisms/pos/). The Merge là thời điểm hai hệ thống này cuối cùng kết hợp với nhau và bằng chứng công việc (PoW) đã được thay thế vĩnh viễn bằng bằng chứng cổ phần (PoS).

Hãy tưởng tượng Ethereum là một con tàu vũ trụ đã được phóng trước khi nó hoàn toàn sẵn sàng cho một chuyến du hành giữa các vì sao. Với Chuỗi Beacon, cộng đồng đã chế tạo một động cơ mới và một lớp vỏ cứng cáp hơn. Sau quá trình thử nghiệm kỹ lưỡng, đã đến lúc hoán đổi nóng động cơ mới cho động cơ cũ ngay giữa chuyến bay. Điều này đã hợp nhất động cơ mới, hiệu quả hơn vào con tàu hiện tại, cho phép nó di chuyển thêm nhiều năm ánh sáng và chinh phục vũ trụ.

## Hợp nhất với Mạng chính {#merging-with-mainnet}

Bằng chứng công việc (PoW) đã bảo mật Mạng chính Ethereum từ khối nguyên thủy cho đến The Merge. Điều này cho phép Chuỗi khối Ethereum mà tất cả chúng ta đều quen thuộc ra đời vào tháng 7 năm 2015 với tất cả các tính năng quen thuộc của nó—giao dịch, hợp đồng thông minh, Tài khoản, v.v.

Trong suốt lịch sử của Ethereum, các nhà phát triển đã chuẩn bị cho quá trình chuyển đổi cuối cùng từ bằng chứng công việc (PoW) sang bằng chứng cổ phần (PoS). Vào ngày 1 tháng 12 năm 2020, Chuỗi Beacon đã được tạo ra như một Chuỗi khối riêng biệt với Mạng chính, chạy song song.

Chuỗi Beacon ban đầu không xử lý các giao dịch trên Mạng chính. Thay vào đó, nó đạt được sự đồng thuận về trạng thái của chính nó bằng cách thống nhất về các trình xác thực đang hoạt động và số dư Tài khoản của họ. Sau quá trình thử nghiệm rộng rãi, đã đến lúc Chuỗi Beacon đạt được sự đồng thuận về dữ liệu trong thế giới thực. Sau The Merge, Chuỗi Beacon đã trở thành công cụ đồng thuận cho tất cả dữ liệu mạng lưới, bao gồm các giao dịch ở lớp thực thi và số dư Tài khoản.

The Merge đại diện cho sự chuyển đổi chính thức sang việc sử dụng Chuỗi Beacon làm công cụ sản xuất khối. Việc khai thác không còn là phương tiện để tạo ra các khối hợp lệ nữa. Thay vào đó, các trình xác thực bằng chứng cổ phần (PoS) đã đảm nhận vai trò này và hiện chịu trách nhiệm xử lý tính hợp lệ của tất cả các giao dịch và đề xuất các khối.

Không có lịch sử nào bị mất trong The Merge. Khi Mạng chính hợp nhất với Chuỗi Beacon, nó cũng hợp nhất toàn bộ lịch sử giao dịch của Ethereum.

<Alert variant="update">
<AlertContent>
<AlertDescription>
Sự chuyển đổi sang bằng chứng cổ phần (PoS) này đã thay đổi cách ether được phát hành. Tìm hiểu thêm về [việc phát hành ether trước và sau The Merge](/roadmap/merge/issuance/).
</AlertDescription>
</AlertContent>
</Alert>

### Người dùng và người nắm giữ {#users-holders}

**The Merge không thay đổi bất cứ điều gì đối với người nắm giữ/người dùng.**

_Điều này cần được nhắc lại_: Là người dùng hoặc người nắm giữ ETH hoặc bất kỳ tài sản kỹ thuật số nào khác trên Ethereum, cũng như những người đặt cọc không vận hành nút, **bạn không cần phải làm bất cứ điều gì với tiền hoặc Ví của mình để chuẩn bị cho The Merge.** ETH chỉ là ETH. Không có cái gọi là "ETH cũ"/"ETH mới" hay "Eth1"/"Eth2" và các Ví hoạt động hoàn toàn giống nhau sau The Merge như trước đây—những người nói với bạn điều ngược lại rất có thể là những kẻ lừa đảo.

Mặc dù đã loại bỏ bằng chứng công việc (PoW), toàn bộ lịch sử của Ethereum kể từ khối nguyên thủy vẫn còn nguyên vẹn và không bị thay đổi bởi quá trình chuyển đổi sang bằng chứng cổ phần (PoS). Bất kỳ khoản tiền nào được giữ trong Ví của bạn trước The Merge vẫn có thể truy cập được sau The Merge. **Bạn không cần thực hiện bất kỳ hành động nào để nâng cấp.**

[Tìm hiểu thêm về bảo mật Ethereum](/security/scams/#fake-upgrades-and-migrations)

### Người vận hành nút và nhà phát triển dapp {#node-operators-dapp-developers}

<ExpandableCard
title="Người vận hành và nhà cung cấp nút đặt cọc"
contentPreview="Nếu bạn là người đặt cọc đang chạy thiết lập nút của riêng mình hoặc là nhà cung cấp cơ sở hạ tầng nút, có một vài điều bạn cần lưu ý sau The Merge."
id="staking-node-operators">

Các hành động chính cần thực hiện bao gồm:

1. Chạy _cả_ ứng dụng khách đồng thuận và máy khách thực thi; các điểm cuối của bên thứ ba để lấy dữ liệu thực thi không còn hoạt động kể từ The Merge.
2. Xác thực cả máy khách thực thi và ứng dụng khách đồng thuận bằng một bí mật JWT dùng chung để chúng có thể giao tiếp an toàn.
3. Thiết lập một Địa chỉ `fee recipient` để nhận tiền boa phí giao dịch/MEV mà bạn kiếm được.

Việc không hoàn thành hai mục đầu tiên ở trên sẽ dẫn đến việc nút của bạn bị coi là "ngoại tuyến" cho đến khi cả hai lớp được đồng bộ hóa và xác thực.

Việc không thiết lập `fee recipient` vẫn sẽ cho phép trình xác thực của bạn hoạt động như bình thường, nhưng bạn sẽ bỏ lỡ các khoản tiền boa phí chưa bị đốt và bất kỳ MEV nào mà bạn có thể kiếm được trong các khối mà trình xác thực của bạn đề xuất.
</ExpandableCard>

<ExpandableCard
title="Người vận hành nút không xác thực và nhà cung cấp cơ sở hạ tầng"
contentPreview="Nếu bạn đang vận hành một nút Ethereum không xác thực, thay đổi quan trọng nhất đi kèm với The Merge là yêu cầu chạy các ứng dụng khách cho CẢ lớp thực thi VÀ lớp đồng thuận."
id="node-operators">

Cho đến The Merge, một máy khách thực thi (chẳng hạn như Go Ethereum (Geth), Erigon, Besu hoặc Nethermind) là đủ để nhận, xác thực đúng cách và truyền bá các khối đang được mạng lưới lan truyền. _Sau The Merge_, tính hợp lệ của các giao dịch có trong một tải trọng thực thi hiện cũng phụ thuộc vào tính hợp lệ của "khối đồng thuận" chứa nó.

Do đó, một nút Ethereum đầy đủ hiện yêu cầu cả máy khách thực thi và ứng dụng khách đồng thuận. Hai máy khách này hoạt động cùng nhau bằng cách sử dụng một Engine API mới. Engine API yêu cầu xác thực bằng bí mật JWT, được cung cấp cho cả hai máy khách để cho phép giao tiếp an toàn.

Các hành động chính cần thực hiện bao gồm:

- Cài đặt một ứng dụng khách đồng thuận bên cạnh một máy khách thực thi
- Xác thực máy khách thực thi và ứng dụng khách đồng thuận bằng một bí mật JWT dùng chung để chúng có thể giao tiếp an toàn với nhau.

Việc không hoàn thành các mục trên sẽ dẫn đến việc nút của bạn có vẻ như "ngoại tuyến" cho đến khi cả hai lớp được đồng bộ hóa và xác thực.

</ExpandableCard>

<ExpandableCard
title="Nhà phát triển dapp và hợp đồng thông minh"
contentPreview="The Merge được thiết kế để có tác động tối thiểu đến các nhà phát triển hợp đồng thông minh và dapp."
id="developers">

The Merge đi kèm với những thay đổi về đồng thuận, bao gồm cả những thay đổi liên quan đến:

<ul>
  <li>cấu trúc khối</li>
  <li>thời gian khe/khối</li>
  <li>thay đổi mã lệnh</li>
  <li>các nguồn tính ngẫu nhiên trên chuỗi</li>
  <li>khái niệm về <em>safe head</em> và <em>các khối đã chung cuộc</em></li>
</ul>

Để biết thêm thông tin, hãy xem bài đăng trên blog này của Tim Beiko về <a href="https://blog.ethereum.org/2021/11/29/how-the-merge-impacts-app-layer">Cách The Merge tác động đến Lớp ứng dụng của Ethereum</a>.

</ExpandableCard>

## The Merge và mức tiêu thụ năng lượng {#merge-and-energy}

The Merge đánh dấu sự kết thúc của bằng chứng công việc (PoW) đối với Ethereum và bắt đầu kỷ nguyên của một Ethereum bền vững hơn, thân thiện với môi trường hơn. Mức tiêu thụ năng lượng của Ethereum đã giảm ước tính khoảng 99,95%, biến Ethereum thành một Chuỗi khối xanh. Tìm hiểu thêm về [mức tiêu thụ năng lượng của Ethereum](/energy-consumption/).

## The Merge và việc mở rộng quy mô {#merge-and-scaling}

The Merge cũng tạo tiền đề cho các bản nâng cấp khả năng mở rộng tiếp theo mà không thể thực hiện được theo bằng chứng công việc (PoW), đưa Ethereum tiến gần hơn một bước tới việc đạt được quy mô, bảo mật và tính bền vững toàn diện mà [lộ trình của nó](/roadmap/) đang hướng tới.

## Những quan niệm sai lầm về The Merge {#misconceptions}

<ExpandableCard
title="Quan niệm sai lầm: &quot;Chạy một nút yêu cầu đặt cọc 32 ETH.&quot;"
contentPreview="Sai. Bất kỳ ai cũng có thể tự do đồng bộ hóa bản sao Ethereum tự xác minh của riêng họ (tức là chạy một nút). Không yêu cầu ETH—không phải trước The Merge, không phải sau The Merge, không bao giờ.">

Có hai loại nút Ethereum: nút có thể đề xuất khối và nút không thể.

Các nút đề xuất khối chỉ chiếm một số lượng nhỏ trong tổng số các nút trên Ethereum. Danh mục này bao gồm các nút khai thác theo bằng chứng công việc (PoW) và các nút trình xác thực theo bằng chứng cổ phần (PoS). Danh mục này yêu cầu cam kết các nguồn lực kinh tế (chẳng hạn như sức mạnh mã băm của GPU trong bằng chứng công việc hoặc ETH đã đặt cọc trong bằng chứng cổ phần) để đổi lấy khả năng thỉnh thoảng đề xuất khối tiếp theo và kiếm được phần thưởng giao thức.

Các nút khác trên mạng lưới (tức là phần lớn) không bị yêu cầu cam kết bất kỳ nguồn lực kinh tế nào ngoài một máy tính cấp tiêu dùng có 4 TB dung lượng lưu trữ khả dụng và kết nối internet. Các nút này không đề xuất khối, nhưng chúng vẫn đóng vai trò quan trọng trong việc bảo mật mạng lưới bằng cách buộc tất cả những người đề xuất khối phải chịu trách nhiệm thông qua việc lắng nghe các khối mới và xác minh tính hợp lệ của chúng khi đến theo các quy tắc đồng thuận của mạng lưới. Nếu khối hợp lệ, nút sẽ tiếp tục truyền bá nó qua mạng lưới. Nếu khối không hợp lệ vì bất kỳ lý do gì, phần mềm nút sẽ coi nó là không hợp lệ và ngừng truyền bá nó.

Bất kỳ ai cũng có thể chạy một nút không sản xuất khối theo một trong hai cơ chế đồng thuận (bằng chứng công việc hoặc bằng chứng cổ phần); điều này được <em>khuyến khích mạnh mẽ</em> đối với tất cả người dùng nếu họ có đủ phương tiện. Việc chạy một nút có giá trị to lớn đối với Ethereum và mang lại những lợi ích bổ sung cho bất kỳ cá nhân nào chạy nó, chẳng hạn như cải thiện bảo mật, quyền riêng tư và khả năng chống kiểm duyệt.

Khả năng bất kỳ ai cũng có thể chạy nút của riêng họ là <em>hoàn toàn cần thiết</em> để duy trì sự phi tập trung của mạng lưới Ethereum.

[Tìm hiểu thêm về việc chạy nút của riêng bạn](/run-a-node/)

</ExpandableCard>

<ExpandableCard
title="Quan niệm sai lầm: &quot;The Merge đã không thể giảm phí Gas.&quot;"
contentPreview="Sai. The Merge là sự thay đổi về cơ chế đồng thuận, không phải là sự mở rộng dung lượng mạng lưới và chưa bao giờ nhằm mục đích giảm phí Gas.">

Phí Gas là sản phẩm của nhu cầu mạng lưới so với dung lượng của mạng lưới. The Merge đã loại bỏ việc sử dụng bằng chứng công việc, chuyển sang bằng chứng cổ phần để đồng thuận, nhưng không thay đổi đáng kể bất kỳ thông số nào ảnh hưởng trực tiếp đến dung lượng hoặc thông lượng của mạng lưới.

Với <a href="https://ethereum-magicians.org/t/a-rollup-centric-ethereum-roadmap/4698">lộ trình lấy Rollup làm trung tâm</a>, các nỗ lực đang được tập trung vào việc mở rộng quy mô hoạt động của người dùng ở [lớp 2](/layer-2/), đồng thời cho phép Mạng chính lớp 1 hoạt động như một lớp quyết toán phi tập trung an toàn được tối ưu hóa cho việc lưu trữ dữ liệu Rollup để giúp các giao dịch Rollup rẻ hơn theo cấp số nhân. Việc chuyển đổi sang bằng chứng cổ phần là một tiền đề quan trọng để hiện thực hóa điều này. [Tìm hiểu thêm về Gas và phí.](/developers/docs/gas/)

</ExpandableCard>

<ExpandableCard
title="Quan niệm sai lầm: &quot;Các giao dịch đã được tăng tốc đáng kể nhờ The Merge.&quot;"
contentPreview="Sai. Mặc dù có một số thay đổi nhỏ, tốc độ giao dịch trên lớp 1 hiện tại hầu như vẫn giống như trước The Merge.">
"Tốc độ" của một giao dịch có thể được đo lường theo một vài cách, bao gồm thời gian để được đưa vào một khối và thời gian để đạt tính chung cuộc. Cả hai điều này đều thay đổi một chút, nhưng không theo cách mà người dùng sẽ nhận thấy.

Về mặt lịch sử, trên bằng chứng công việc, mục tiêu là có một khối mới sau mỗi ~13,3 giây. Theo bằng chứng cổ phần, các khe xảy ra chính xác sau mỗi 12 giây, mỗi khe là một cơ hội để trình xác thực xuất bản một khối. Hầu hết các khe đều có khối, nhưng không nhất thiết là tất cả (tức là một trình xác thực đang ngoại tuyến). Trong bằng chứng cổ phần, các khối được sản xuất thường xuyên hơn ~10% so với bằng chứng công việc. Đây là một thay đổi khá không đáng kể và người dùng khó có thể nhận thấy.

Bằng chứng cổ phần đã giới thiệu khái niệm tính chung cuộc của giao dịch mà trước đây không tồn tại. Trong bằng chứng công việc, khả năng đảo ngược một khối trở nên khó khăn hơn theo cấp số nhân với mỗi khối trôi qua được khai thác trên một giao dịch, nhưng nó không bao giờ hoàn toàn bằng không. Theo bằng chứng cổ phần, các khối được gộp thành các kỷ nguyên (khoảng thời gian 6,4 phút chứa 32 cơ hội cho các khối) mà các trình xác thực bỏ phiếu. Khi một kỷ nguyên kết thúc, các trình xác thực bỏ phiếu về việc có coi kỷ nguyên đó là 'đã được chứng minh hợp lệ' hay không. Nếu các trình xác thực đồng ý chứng minh hợp lệ kỷ nguyên, nó sẽ được chung cuộc trong kỷ nguyên tiếp theo. Việc hoàn tác các giao dịch đã chung cuộc là không khả thi về mặt kinh tế vì nó sẽ yêu cầu thu thập và đốt hơn một phần ba tổng số ETH đã đặt cọc.

</ExpandableCard>

<ExpandableCard
title="Quan niệm sai lầm: &quot;The Merge đã cho phép rút tiền đặt cọc.&quot;"
contentPreview="Sai, nhưng việc rút tiền đặt cọc kể từ đó đã được kích hoạt thông qua bản nâng cấp Thượng Hải/Capella.">

Ban đầu sau The Merge, những người đặt cọc chỉ có thể truy cập phí ưu tiên và MEV kiếm được nhờ các đề xuất khối. Những phần thưởng này được ghi có vào một tài khoản không đặt cọc do trình xác thực kiểm soát (được gọi là <em>người nhận phí</em>) và có sẵn ngay lập tức. Những phần thưởng này tách biệt với phần thưởng giao thức cho việc thực hiện các nhiệm vụ của trình xác thực.

Kể từ bản nâng cấp mạng lưới Thượng Hải/Capella, những người đặt cọc hiện có thể chỉ định một <em>địa chỉ rút tiền</em> để bắt đầu nhận các khoản thanh toán tự động cho bất kỳ số dư đặt cọc vượt mức nào (ETH trên 32 từ phần thưởng giao thức). Bản nâng cấp này cũng cho phép trình xác thực mở khóa và lấy lại toàn bộ số dư của mình khi thoát khỏi mạng lưới.

[Tìm hiểu thêm về việc rút tiền đặt cọc](/staking/withdrawals/)

</ExpandableCard>

<ExpandableCard
title="Quan niệm sai lầm: &quot;Bây giờ The Merge đã hoàn tất và việc rút tiền đã được kích hoạt, tất cả những người đặt cọc có thể thoát cùng một lúc.&quot;"
contentPreview="Sai. Việc thoát của trình xác thực bị giới hạn tỷ lệ vì lý do bảo mật.">
Kể từ khi bản nâng cấp Thượng Hải/Capella kích hoạt tính năng rút tiền, các trình xác thực có thông tin xác thực rút tiền `0x01` được khuyến khích rút số dư đặt cọc trên 32 ETH của họ, vì những khoản tiền này không làm tăng thêm lợi suất và nếu không thì sẽ bị khóa. Kể từ [bản nâng cấp Pectra](/roadmap/pectra/maxeb/), các trình xác thực có thông tin xác thực `0x02` thay vào đó có thể để số dư của họ cộng dồn lên đến 2048 ETH. Tùy thuộc vào APR (được xác định bởi tổng số ETH đã đặt cọc), họ có thể được khuyến khích thoát (các) trình xác thực của mình để lấy lại toàn bộ số dư hoặc có khả năng đặt cọc nhiều hơn nữa bằng cách sử dụng phần thưởng của họ để kiếm thêm lợi suất.

Một lưu ý quan trọng ở đây, việc thoát hoàn toàn của trình xác thực bị giới hạn tỷ lệ bởi Giao thức. Kể từ bản nâng cấp Pectra, giới hạn ("tỷ lệ thoát") được đặt bằng số ETH đã đặt cọc trên mỗi Kỷ nguyên (mỗi 6,4 phút) thay vì số lượng trình xác thực, do đó chỉ một phần nhỏ trong tổng số tiền đặt cọc có thể rời đi trong bất kỳ Kỷ nguyên nào. [Tìm hiểu thêm về cách hoạt động của tỷ lệ thoát](/roadmap/merge/issuance/#cl-issuance-post-merge).

Điều này ngăn chặn một cuộc di cư hàng loạt của các khoản tiền đã đặt cọc. Hơn nữa, nó ngăn chặn một kẻ tấn công tiềm năng có quyền truy cập vào một phần lớn tổng số ETH đã đặt cọc thực hiện một hành vi vi phạm có thể bị phạt cắt giảm và thoát/rút toàn bộ số dư của trình xác thực vi phạm trong cùng một kỷ nguyên trước khi giao thức có thể thực thi hình phạt cắt giảm.

APR cũng được cố ý làm cho linh hoạt, cho phép một thị trường những người đặt cọc cân bằng số tiền họ sẵn sàng được trả để giúp bảo mật mạng lưới. Nếu tỷ lệ quá thấp, thì các trình xác thực sẽ thoát ở một tỷ lệ bị giới hạn bởi giao thức. Dần dần điều này sẽ làm tăng APR cho tất cả những người ở lại, thu hút những người đặt cọc mới hoặc quay trở lại một lần nữa.
</ExpandableCard>

## Chuyện gì đã xảy ra với 'Eth2'? {#eth2}

Thuật ngữ 'Eth2' đã bị loại bỏ. Sau khi hợp nhất 'Eth1' và 'Eth2' thành một Chuỗi duy nhất, không còn cần thiết phải phân biệt giữa hai mạng lưới Ethereum nữa; chỉ có Ethereum.

Để hạn chế sự nhầm lẫn, cộng đồng đã cập nhật các thuật ngữ này:

- 'Eth1' hiện là 'lớp thực thi', xử lý các giao dịch và việc thực thi.
- 'Eth2' hiện là 'lớp đồng thuận', xử lý đồng thuận bằng chứng cổ phần (PoS).

Những cập nhật thuật ngữ này chỉ thay đổi quy ước đặt tên; điều này không làm thay đổi các mục tiêu hoặc lộ trình của Ethereum.

[Tìm hiểu thêm về việc đổi tên 'Eth2'](https://blog.ethereum.org/2022/01/24/the-great-eth2-renaming)

## Mối quan hệ giữa các bản nâng cấp {#relationship-between-upgrades}

Các bản nâng cấp của Ethereum đều có phần liên quan đến nhau. Vì vậy, hãy tóm tắt lại cách The Merge liên quan đến các bản nâng cấp khác.

### The Merge và Chuỗi Beacon {#merge-and-beacon-chain}

The Merge đại diện cho việc chính thức áp dụng Chuỗi Beacon làm lớp đồng thuận mới cho lớp thực thi Mạng chính ban đầu. Kể từ The Merge, các trình xác thực được chỉ định để bảo mật Mạng chính Ethereum và việc khai thác trên [bằng chứng công việc (PoW)](/developers/docs/consensus-mechanisms/pow/) không còn là phương tiện sản xuất khối hợp lệ nữa.

Thay vào đó, các khối được đề xuất bởi các nút xác thực đã đặt cọc ETH để đổi lấy quyền tham gia vào đồng thuận. Những bản nâng cấp này tạo tiền đề cho các bản nâng cấp khả năng mở rộng trong tương lai, bao gồm cả phân mảnh.

<ButtonLink href="/roadmap/beacon-chain/">
  Chuỗi Beacon
</ButtonLink>

### The Merge và bản nâng cấp Thượng Hải {#merge-and-shanghai}

Để đơn giản hóa và tối đa hóa sự tập trung vào quá trình chuyển đổi thành công sang bằng chứng cổ phần (PoS), bản nâng cấp The Merge không bao gồm một số tính năng được mong đợi nhất định như khả năng rút ETH đã đặt cọc. Chức năng này đã được kích hoạt riêng biệt với bản nâng cấp Thượng Hải/Capella.

Đối với những người tò mò, hãy tìm hiểu thêm về [Điều gì xảy ra sau The Merge](https://youtu.be/7ggwLccuN5s?t=101), do Vitalik trình bày tại sự kiện ETHGlobal vào tháng 4 năm 2021.

### The Merge và phân mảnh {#merge-and-data-sharding}

Ban đầu, kế hoạch là làm việc trên phân mảnh trước The Merge để giải quyết khả năng mở rộng. Tuy nhiên, với sự bùng nổ của [các giải pháp mở rộng quy mô lớp 2 (L2)](/layer-2/), ưu tiên đã chuyển sang việc hoán đổi bằng chứng công việc (PoW) sang bằng chứng cổ phần (PoS) trước.

Với sự gia tăng và thành công của các công nghệ lớp 2 để mở rộng quy mô thực thi giao dịch, các kế hoạch phân mảnh đã chuyển sang tìm kiếm cách tối ưu nhất để phân bổ gánh nặng lưu trữ dữ liệu Rollup, đầu tiên là với các khối dữ liệu ([Proto-Danksharding](/roadmap/danksharding/)) và sau đó là với việc lấy mẫu tính khả dụng của dữ liệu ([PeerDAS](/roadmap/fusaka/peerdas/)), cho phép tăng trưởng theo cấp số nhân về dung lượng mạng lưới. Điều này sẽ không thể thực hiện được nếu không chuyển đổi sang bằng chứng cổ phần (PoS) trước.

<ButtonLink href="/roadmap/danksharding/">
  Phân mảnh
</ButtonLink>

## Đọc thêm {#further-reading}

<MergeArticleList />

<QuizWidget quizKey="merge" />

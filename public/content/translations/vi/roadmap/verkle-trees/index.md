---
title: "Cây Verkle"
description: "Mô tả tổng quan về cây Verkle và lý do tại sao các kế hoạch về cây trạng thái của Ethereum chuyển sang cây nhị phân"
lang: vi
template: roadmap
summaryPoints:
  - Khám phá cây Verkle là gì
  - Đọc lý do tại sao cây Verkle bị gác lại để nhường chỗ cho cây nhị phân
---

Cây Verkle (từ ghép của "Vector commitment" (cam kết vector) và "Merkle Trees" (cây Merkle)) là một cấu trúc dữ liệu có thể được sử dụng để nâng cấp các nút [Ethereum](/) để chúng có thể ngừng lưu trữ lượng lớn dữ liệu trạng thái mà không làm mất khả năng xác thực các khối.

Cây Verkle đã được đề xuất làm cây trạng thái tiếp theo của Ethereum trong [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), nhưng đề xuất đó hiện đang bị đình trệ và đã được gác lại để nhường chỗ cho cây nhị phân. Đề xuất hiện tại là một cây nhị phân được phân vùng ([EIP-8297](https://eips.ethereum.org/EIPS/eip-8297)), được xây dựng dựa trên một bản nháp cây nhị phân trước đó ([EIP-7864](https://eips.ethereum.org/EIPS/eip-7864)). Cây nhị phân theo đuổi cùng một mục tiêu là tạo ra các bằng chứng dữ liệu nhỏ cho các máy khách phi trạng thái. Trang này giải thích cách hoạt động của cây Verkle và lý do tại sao nghiên cứu lại chuyển sang cây nhị phân.

## Tính phi trạng thái {#statelessness}

Cây Verkle được thiết kế như một bước đệm trên con đường hướng tới các máy khách Ethereum phi trạng thái. Máy khách phi trạng thái là những máy khách không cần phải lưu trữ toàn bộ cơ sở dữ liệu trạng thái để xác thực các khối mới đến. Thay vì sử dụng bản sao cục bộ của riêng chúng về trạng thái của Ethereum để xác minh các khối, các máy khách phi trạng thái sử dụng một "bằng chứng dữ liệu" cho dữ liệu trạng thái đi kèm với khối. Bằng chứng dữ liệu là một tập hợp các phần riêng lẻ của dữ liệu trạng thái cần thiết để thực thi một tập hợp các giao dịch cụ thể và một bằng chứng mật mã học cho thấy bằng chứng dữ liệu đó thực sự là một phần của toàn bộ dữ liệu. Bằng chứng dữ liệu được sử dụng _thay cho_ cơ sở dữ liệu trạng thái. Để điều này hoạt động, các bằng chứng dữ liệu cần phải rất nhỏ, để chúng có thể được phát sóng an toàn trên mạng lưới kịp thời cho các trình xác thực xử lý chúng trong một khe 12 giây. Cấu trúc dữ liệu trạng thái hiện tại không phù hợp vì các bằng chứng dữ liệu quá lớn. Cây Verkle được thiết kế để giải quyết vấn đề này bằng cách cho phép các bằng chứng dữ liệu nhỏ, loại bỏ một trong những rào cản chính đối với các máy khách phi trạng thái.

<ExpandableCard title="Tại sao chúng ta muốn có các máy khách phi trạng thái?" eventCategory="/roadmap/verkle-trees" eventName="clicked why do we want stateless clients?">

Các máy khách Ethereum hiện đang sử dụng một cấu trúc dữ liệu được gọi là [cây tiền tố Merkle Patricia](/developers/docs/data-structures-and-encoding/patricia-merkle-trie/) để lưu trữ dữ liệu trạng thái của nó. Thông tin về các tài khoản riêng lẻ được lưu trữ trong các lá trên trie và mỗi nút nhánh, có thể có tối đa 16 nút con, được băm cùng với các mã băm của các nút con của nó, theo từng cấp độ, cho đến khi chỉ còn lại một mã băm duy nhất. Mã băm cuối cùng này được gọi là "gốc". Để xác minh các khối, các máy khách Ethereum thực thi tất cả các giao dịch trong một khối và cập nhật trie trạng thái cục bộ của chúng. Khối được coi là hợp lệ nếu gốc của cây cục bộ giống hệt với gốc do người đề xuất khối cung cấp, bởi vì bất kỳ sự khác biệt nào trong tính toán do người đề xuất khối và nút xác thực thực hiện sẽ khiến mã băm gốc hoàn toàn khác biệt. Vấn đề với điều này là việc xác minh chuỗi khối yêu cầu mỗi nút đầy đủ phải duy trì toàn bộ trạng thái của Ethereum, cùng với bản ghi các thay đổi gần đây để nó có thể xử lý các đợt tái tổ chức chuỗi. Điều này đòi hỏi các máy khách phải có quyền truy cập vào một lượng lớn không gian đĩa, đây là rào cản đối với việc chạy các nút đầy đủ trên phần cứng giá rẻ, công suất thấp. Một giải pháp cho vấn đề này là cập nhật trie trạng thái thành một cấu trúc hiệu quả hơn (chẳng hạn như cây Verkle hoặc cây nhị phân) có thể được tóm tắt bằng cách sử dụng một "bằng chứng dữ liệu" nhỏ cho dữ liệu có thể được chia sẻ thay vì toàn bộ dữ liệu trạng thái. Việc định dạng lại dữ liệu trạng thái thành một cấu trúc cây mới là bước đệm để chuyển sang các máy khách phi trạng thái.

</ExpandableCard>

## Bằng chứng dữ liệu là gì và tại sao chúng ta cần chúng? {#what-is-a-witness}

Xác minh một khối có nghĩa là thực thi lại các giao dịch có trong khối, áp dụng các thay đổi cho trie trạng thái của Ethereum và tính toán mã băm gốc mới. Một khối đã được xác minh là khối có mã băm gốc trạng thái được tính toán giống với mã băm được cung cấp cùng với khối (bởi vì điều này có nghĩa là người đề xuất khối thực sự đã thực hiện phép tính mà họ nói là họ đã làm). Trong các máy khách Ethereum ngày nay, việc cập nhật trạng thái yêu cầu quyền truy cập vào toàn bộ trie trạng thái, đây là một cấu trúc dữ liệu lớn phải được lưu trữ cục bộ. Một bằng chứng dữ liệu chỉ chứa các đoạn dữ liệu trạng thái cần thiết để thực thi các giao dịch trong khối. Sau đó, một trình xác thực chỉ có thể sử dụng các đoạn đó để xác minh rằng người đề xuất khối đã thực thi các giao dịch của khối và cập nhật trạng thái một cách chính xác. Tuy nhiên, điều này có nghĩa là bằng chứng dữ liệu cần được truyền giữa các nút ngang hàng trên mạng lưới Ethereum đủ nhanh để được mỗi nút nhận và xử lý an toàn trong một khe 12 giây. Nếu bằng chứng dữ liệu quá lớn, có thể mất quá nhiều thời gian để một số nút tải xuống và theo kịp chuỗi. Đây là một lực lượng tập trung hóa vì nó có nghĩa là chỉ các nút có kết nối internet nhanh mới có thể tham gia xác thực các khối. Với các bằng chứng dữ liệu đủ nhỏ, chẳng hạn như những bằng chứng mà cây Verkle được thiết kế để tạo ra, một máy khách phi trạng thái sẽ không cần phải giữ toàn bộ cơ sở dữ liệu trạng thái trên ổ cứng của nó. Nó có thể xác minh một khối bằng cách sử dụng khối, bằng chứng dữ liệu trạng thái đi kèm với nó và gốc trạng thái đã được xác minh trước đó. Thật không may, các bằng chứng dữ liệu có thể được tạo ra từ cây tiền tố Merkle Patricia hệ cơ số 16 ngày nay quá lớn để hỗ trợ các máy khách phi trạng thái.

## Tại sao cây Verkle cho phép các bằng chứng dữ liệu nhỏ hơn? {#why-do-verkle-trees-enable-smaller-witnesses}

Cấu trúc của cây tiền tố Merkle Patricia hệ cơ số 16 ngày nay làm cho kích thước bằng chứng dữ liệu rất lớn - quá lớn để phát sóng an toàn giữa các nút ngang hàng trong một khe 12 giây. Điều này là do bằng chứng dữ liệu là một đường dẫn kết nối dữ liệu, được giữ trong các lá, với mã băm gốc. Để xác minh dữ liệu, cần phải có không chỉ tất cả các mã băm trung gian kết nối mỗi lá với gốc, mà còn tất cả các nút "anh em". Mỗi nút trong bằng chứng có một nút anh em mà nó được băm cùng để tạo ra mã băm tiếp theo trên trie. Đây là một lượng dữ liệu rất lớn. Cây Verkle được thiết kế để giảm kích thước bằng chứng dữ liệu bằng cách rút ngắn khoảng cách giữa các lá của cây và gốc của nó và bằng cách loại bỏ nhu cầu cung cấp các nút anh em để xác minh mã băm gốc. Chúng đã làm điều này bằng cách thay thế các mã băm trong cây Merkle bằng [các cam kết vectơ](https://blog.ethereum.org/2021/12/02/verkle-tree-structure), giúp các nút rộng hơn nhiều trở nên hiệu quả. Thiết kế được đề xuất trong [EIP-6800](https://eips.ethereum.org/EIPS/eip-6800) đã sử dụng các cam kết Pedersen, dựa trên các đường cong elliptic và một [đa bằng chứng](https://dankradfeist.de/ethereum/2021/06/18/pcs-multiproofs.html) nhỏ gọn duy nhất có thể bao phủ nhiều giá trị được truy cập cùng một lúc.

Bằng chứng mở chỉ là một phần của bằng chứng dữ liệu. Một bằng chứng dữ liệu cũng chứa chính các giá trị được truy cập và các cam kết dọc theo đường dẫn của chúng đến gốc, vì vậy kích thước của nó vẫn tăng lên theo lượng trạng thái mà một khối truy cập. EIP-6800 ước tính khoảng 200 byte cho mỗi tài khoản được truy cập trong trường hợp trung bình, so với gần 3 kB đối với cây tiền tố Merkle Patricia hệ cơ số 16 ngày nay, điều này sẽ làm cho các bằng chứng dữ liệu của máy khách phi trạng thái nhỏ ở mức có thể chấp nhận được.

<ExpandableCard title="Chính xác thì cây Verkle có thể giảm kích thước bằng chứng dữ liệu bao nhiêu?" eventCategory="/roadmap/verkle-trees" eventName="clicked exactly how much can Verkle trees reduce witness size?">

Kích thước bằng chứng dữ liệu thay đổi tùy thuộc vào số lượng lá mà nó bao gồm. Giả sử bằng chứng dữ liệu bao phủ 1000 lá, một bằng chứng dữ liệu cho cây tiền tố Merkle Patricia hệ cơ số 16 ngày nay sẽ vào khoảng 3,5MB (giả sử có 7 cấp độ cho trie). Một bằng chứng dữ liệu cho cùng một dữ liệu trong cây Verkle (giả sử có 4 cấp độ cho cây) sẽ vào khoảng 150 kB - **nhỏ hơn khoảng 23 lần**. Sự sụt giảm kích thước bằng chứng dữ liệu này sẽ làm cho các bằng chứng dữ liệu của máy khách phi trạng thái nhỏ ở mức có thể chấp nhận được.

</ExpandableCard>

## Cấu trúc của một cây Verkle là gì? {#what-is-the-structure-of-a-verkle-tree}

Cây Verkle là các cặp `(key,value)` trong đó các khóa là các phần tử 32 byte bao gồm một _thân_ 31 byte và một _hậu tố_ một byte duy nhất. Các khóa này được tổ chức thành các nút _mở rộng_ và các nút _bên trong_. Các nút mở rộng đại diện cho một thân duy nhất cho 256 nút con với các hậu tố khác nhau. Các nút bên trong cũng có 256 nút con, nhưng chúng có thể là các nút mở rộng khác. Sự khác biệt chính giữa cây Verkle và cấu trúc cây tiền tố Merkle Patricia là cây Verkle phẳng hơn nhiều, nghĩa là có ít nút trung gian liên kết một lá với gốc hơn, và do đó cần ít dữ liệu hơn để tạo ra một bằng chứng.

<VerkleTreeDiagram />

[Đọc thêm về cấu trúc của cây Verkle](https://blog.ethereum.org/2021/12/02/verkle-tree-structure)

## Tiến độ hiện tại {#current-progress}

[EIP-6800](https://eips.ethereum.org/EIPS/eip-6800), đề xuất chuyển trạng thái của Ethereum vào một cây Verkle hợp nhất, hiện đang bị đình trệ. Đề xuất cây trạng thái hiện tại là một cây nhị phân được phân vùng, được chỉ định trong [EIP-8297](https://eips.ethereum.org/EIPS/eip-8297). Nó được xây dựng dựa trên [EIP-7864](https://eips.ethereum.org/EIPS/eip-7864), một bản nháp trước đó cho một cây nhị phân hợp nhất. Cả hai EIP đều là bản nháp.

Các đề xuất cây nhị phân đưa ra hai lý do chính để từ bỏ cây Verkle. Cây Verkle dựa trên mật mã học đường cong elliptic không an toàn trước các máy tính lượng tử, vì vậy cuối cùng chúng sẽ cần được thay thế, trong khi cây nhị phân chỉ dựa trên các hàm băm. Tiến bộ trong các hệ thống chứng minh cũng làm giảm nhu cầu về các bằng chứng nhỏ, tạo nhanh vốn là lợi thế chính của cây Verkle. Bởi vì mỗi nút trong cây nhị phân chỉ có hai nút con, các bằng chứng của nó cũng nhỏ hơn nhiều so với các bằng chứng từ cây tiền tố Merkle Patricia hệ cơ số 16 ngày nay.

Trong cây nhị phân được phân vùng, dữ liệu tài khoản, lưu trữ và mã hợp đồng đều nằm trong một cây nhị phân. Không gian khóa được chia thành các vùng cho tiêu đề tài khoản, mã hợp đồng và lưu trữ, và mã hợp đồng được chia thành các đoạn nhỏ được lưu trữ trong cây. Không giống như các thay đổi Gas bằng chứng dữ liệu thời kỳ Verkle được đề xuất trong [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), EIP-8297 không thay đổi lịch trình Gas.

Các nhóm máy khách đã theo dõi sự thay đổi này. Geth đã loại bỏ mã thời kỳ Verkle của mình, bao gồm cả cây nhị phân hợp nhất trước đó và các thay đổi Gas bằng chứng dữ liệu từ [EIP-4762](https://eips.ethereum.org/EIPS/eip-4762), và hiện có một triển khai thử nghiệm của cây nhị phân được phân vùng. Một triển khai thử nghiệm cho Erigon đang được phát triển.

Chuyển sang một cây mới có nghĩa là chuyển đổi tất cả trạng thái hiện có của Ethereum. [EIP-8347](https://eips.ethereum.org/EIPS/eip-8347) đề xuất một quá trình di chuyển ngoại tuyến: các máy khách chuyển đổi trạng thái tại một khối neo đã chung cuộc sang cây mới, sau đó bắt kịp bằng cách phát lại các thay đổi được ghi lại trong danh sách truy cập cấp độ khối ([EIP-7928](https://eips.ethereum.org/EIPS/eip-7928)). Một bản nâng cấp mạng lưới sau đó sẽ chuyển đổi gốc trạng thái từ trie hiện tại sang cây nhị phân.

Chưa có bản nâng cấp mạng lưới nào được lên lịch cho sự chuyển đổi này. Đề xuất cây trạng thái không được liệt kê trong [Hegotá meta EIP](https://eips.ethereum.org/EIPS/eip-8081).

## Đọc thêm {#further-reading}

- [EIP-8297: Cây nhị phân được phân vùng](https://eips.ethereum.org/EIPS/eip-8297)
- [EIP-8347: Di chuyển trạng thái ngoại tuyến sang PBT](https://eips.ethereum.org/EIPS/eip-8347)
- [EIP-7864: Trạng thái Ethereum sử dụng cây nhị phân hợp nhất](https://eips.ethereum.org/EIPS/eip-7864)
- [Cách Hegotá có thể ảnh hưởng đến lộ trình trạng thái](https://ethresear.ch/t/how-hegota-can-influence-the-state-roadmap/25895)
- [Tương lai của trạng thái Ethereum](https://blog.ethereum.org/2025/12/16/future-of-state)
- ["Hoàn thành vòng tròn: Chuyển đổi từ cây Verkle sang cây nhị phân trong Ethereum" của Guillaume Ballet tại EthCC[8]](https://ethcc.io/archives/completing-the-circle-transitioning-from-verkle-to-binary-trees-in-ethereum)

Verkle (lịch sử):

- [Cây Verkle cho tính phi trạng thái](https://verkle.info/)
- [Dankrad Feist giải thích về cây Verkle trên PEEPanEIP](https://www.youtube.com/watch?v=RGJOQHzg3UQ)
- [Cây Verkle cho phần còn lại của chúng ta](https://web.archive.org/web/20250124132255/https://research.2077.xyz/verkle-trees)
- [Giải phẫu một bằng chứng Verkle](https://ihagopian.com/posts/anatomy-of-a-verkle-proof)
- [Guillaume Ballet giải thích về cây Verkle tại ETHGlobal](https://www.youtube.com/watch?v=f7bEtX3Z57o)
- ["Cách cây Verkle làm cho Ethereum trở nên tinh gọn và mạnh mẽ" của Guillaume Ballet tại Devcon 6](https://www.youtube.com/watch?v=Q7rStTKwuYs)
- [Piper Merriam nói về các máy khách phi trạng thái từ ETHDenver 2020](https://www.youtube.com/watch?v=0yiZJNciIJ4)
- [Dankrad Fiest giải thích về cây Verkle và tính phi trạng thái trên podcast Zero Knowledge](https://zeroknowledge.fm/podcast/202/)
- [Vitalik Buterin nói về cây Verkle](https://vitalik.eth.limo/general/2021/06/18/verkle.html)
- [Dankrad Feist nói về cây Verkle](https://dankradfeist.de/ethereum/2021/06/18/verkle-trie-for-eth1.html)
- [Tài liệu EIP về cây Verkle](https://notes.ethereum.org/@vbuterin/verkle_tree_eip#Illustration)
- [EIP-6800: Trạng thái Ethereum sử dụng cây Verkle hợp nhất](https://eips.ethereum.org/EIPS/eip-6800)

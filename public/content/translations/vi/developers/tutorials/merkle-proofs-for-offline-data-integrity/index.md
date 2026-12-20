---
title: "Bằng chứng Merkle cho tính toàn vẹn dữ liệu ngoại tuyến"
description: "Đảm bảo tính toàn vẹn dữ liệu trên chuỗi cho dữ liệu chủ yếu được lưu trữ ngoài chuỗi"
author: Ori Pomerantz
tags: ["lưu trữ"]
skill: advanced
breadcrumb: "Bằng chứng Merkle"
lang: vi
published: 2021-12-30
---

## Giới thiệu {#introduction}

Lý tưởng nhất là chúng ta muốn lưu trữ mọi thứ trong bộ nhớ của Ethereum, nơi được lưu trữ trên hàng ngàn máy tính và có tính khả dụng cực kỳ cao (dữ liệu không thể bị kiểm duyệt) và tính toàn vẹn (dữ liệu không thể bị sửa đổi một cách trái phép), nhưng việc lưu trữ một từ 32 byte thường tốn 20.000 Gas. Với mức giá hơn 600 Gas mỗi byte, điều này quá đắt đỏ đối với nhiều mục đích sử dụng.

Để giải quyết vấn đề này, hệ sinh thái Ethereum đã phát triển [nhiều cách thay thế để lưu trữ dữ liệu theo cách phi tập trung](/developers/docs/storage/). Thông thường, chúng liên quan đến sự đánh đổi giữa tính khả dụng và giá cả. Tuy nhiên, tính toàn vẹn thường được đảm bảo.

Trong bài viết này, bạn sẽ tìm hiểu **cách** đảm bảo tính toàn vẹn của dữ liệu mà không cần lưu trữ dữ liệu trên Chuỗi khối, bằng cách sử dụng [bằng chứng Merkle](https://en.wikipedia.org/wiki/Merkle_tree).

## Nó hoạt động như thế nào? {#how-does-it-work}

Về lý thuyết, chúng ta có thể chỉ cần lưu trữ mã băm của dữ liệu trên chuỗi và gửi tất cả dữ liệu trong các giao dịch yêu cầu nó. Tuy nhiên, cách này vẫn quá đắt. Một byte dữ liệu cho một giao dịch tốn khoảng 16 Gas, hoặc khoảng 16.000 Gas mỗi kilobyte. Với khoảng 16 triệu Gas mỗi megabyte, mức này vẫn quá đắt đối với nhiều mục đích sử dụng, ngay cả khi chưa tính thêm chi phí cho quá trình băm dữ liệu.

Giải pháp là băm lặp đi lặp lại các tập hợp con khác nhau của dữ liệu, vì vậy đối với dữ liệu mà bạn không cần gửi, bạn chỉ cần gửi một mã băm. Bạn thực hiện điều này bằng cách sử dụng cây Merkle, một cấu trúc dữ liệu dạng cây trong đó mỗi nút là một mã băm của các nút bên dưới nó:

<MerkleProofDiagram />

Mã băm gốc là phần duy nhất cần được lưu trữ trên chuỗi. Để chứng minh một giá trị nhất định, bạn cung cấp tất cả các mã băm cần được kết hợp với nó để lấy được gốc. Ví dụ: để chứng minh `C`, bạn cung cấp `D`, `H(A-B)` và `H(E-H)`.

## Triển khai {#implementation}

[Mã mẫu được cung cấp tại đây](https://github.com/qbzzt/merkle-proofs-for-offline-data-integrity). Lưu ý rằng kho lưu trữ mẫu sử dụng một chuỗi công cụ cũ hơn (Hardhat 2, Waffle và ethers v5). Mã trong bài viết này đã được cập nhật cho [ethers v6](https://docs.ethers.org/v6/getting-started/), đây là phiên bản mà `npm install ethers` cài đặt hiện nay.

### Mã ngoài chuỗi {#offchain-code}

Trong bài viết này, chúng tôi sử dụng JavaScript cho các tính toán ngoài chuỗi. Hầu hết các ứng dụng phi tập trung đều có thành phần ngoài chuỗi của chúng bằng JavaScript.

#### Tạo gốc Merkle {#creating-the-merkle-root}

Đầu tiên, chúng ta cần cung cấp gốc Merkle cho Chuỗi.

```javascript
const ethers = require("ethers")
```

[Chúng ta sử dụng hàm băm từ gói ethers](https://docs.ethers.org/v6/api/crypto/#keccak256).

```javascript
// Dữ liệu thô mà chúng ta phải xác minh tính toàn vẹn. Hai byte đầu tiên l
// à định danh người dùng, và hai byte cuối cùng là số lượng token mà
// người dùng sở hữu hiện tại.
const dataArray = [
  0x0bad0010, 0x60a70020, 0xbeef0030, 0xdead0040, 0xca110050, 0x0e660060,
  0xface0070, 0xbad00080, 0x060d0091,
]
```

Việc mã hóa mỗi mục nhập thành một số nguyên 256 bit duy nhất dẫn đến mã khó đọc hơn so với việc sử dụng JSON chẳng hạn. Tuy nhiên, điều này có nghĩa là quá trình xử lý để truy xuất dữ liệu trong hợp đồng sẽ ít hơn đáng kể, do đó chi phí Gas thấp hơn nhiều. [Bạn có thể đọc JSON trên chuỗi](https://github.com/chrisdotn/jsmnSol), nhưng đó là một ý tưởng tồi nếu có thể tránh được.

```javascript
// Mảng các giá trị Mã băm, dưới dạng BigInts
const hashArray = dataArray
```

Trong trường hợp này, dữ liệu của chúng ta ban đầu là các giá trị 256 bit, vì vậy không cần xử lý gì thêm. Nếu chúng ta sử dụng một cấu trúc dữ liệu phức tạp hơn, chẳng hạn như chuỗi, chúng ta cần đảm bảo băm dữ liệu trước để có được một mảng các mã băm. Lưu ý rằng điều này cũng là do chúng ta không quan tâm liệu người dùng có biết thông tin của người dùng khác hay không. Nếu không, chúng ta sẽ phải băm để người dùng 1 không biết giá trị của người dùng 0, người dùng 2 không biết giá trị của người dùng 3, v.v.

```javascript
// Chuyển đổi giữa chuỗi mà Hàm băm mong đợi và
// BigInt mà chúng ta sử dụng ở mọi nơi khác.
const hash = (x) =>
  BigInt(ethers.keccak256("0x" + x.toString(16).padStart(64, 0)))
```

Hàm băm của ethers mong đợi nhận được một chuỗi JavaScript với một số thập lục phân, chẳng hạn như `0x60A7`, và phản hồi bằng một chuỗi khác có cùng cấu trúc. Tuy nhiên, đối với phần còn lại của mã, việc sử dụng `BigInt` sẽ dễ dàng hơn, vì vậy chúng ta chuyển đổi sang chuỗi thập lục phân và ngược lại.

```javascript
// Mã băm đối xứng của một cặp nên chúng ta sẽ không quan tâm nếu thứ tự bị đảo ngược.
const pairHash = (a, b) => hash(hash(a) ^ hash(b))
```

Hàm này có tính đối xứng (mã băm của a [xor](https://en.wikipedia.org/wiki/Exclusive_or) b). Điều này có nghĩa là khi chúng ta kiểm tra bằng chứng Merkle, chúng ta không cần lo lắng về việc đặt giá trị từ bằng chứng trước hay sau giá trị được tính toán. Việc kiểm tra bằng chứng Merkle được thực hiện trên chuỗi, vì vậy chúng ta càng cần làm ít việc ở đó càng tốt.

Cảnh báo:
Mật mã học khó hơn vẻ bề ngoài của nó.
Phiên bản ban đầu của bài viết này có hàm băm `hash(a^b)`.
Đó là một ý tưởng **tồi** vì nó có nghĩa là nếu bạn biết các giá trị hợp lệ của `a` và `b`, bạn có thể sử dụng `b' = a^b^a'` để chứng minh bất kỳ giá trị `a'` mong muốn nào.
Với hàm này, bạn sẽ phải tính toán `b'` sao cho `hash(a') ^ hash(b')` bằng một giá trị đã biết (nhánh tiếp theo trên đường đến gốc), điều này khó hơn rất nhiều.

```javascript
// Giá trị để biểu thị rằng một nhánh nhất định trống, không
// có giá trị
const empty = 0n
```

Khi số lượng giá trị không phải là lũy thừa nguyên của hai, chúng ta cần xử lý các nhánh trống. Cách chương trình này thực hiện là đặt số không làm trình giữ chỗ.

![Cây Merkle bị thiếu nhánh](merkle-empty-hash.png)

```javascript
// Tính toán lên một cấp của cây của một mảng Mã băm bằng cách lấy Mã băm của
// từng cặp theo trình tự
const oneLevelUp = (inputArray) => {
  var result = []
  var inp = [...inputArray] // Để tránh ghi đè đầu vào

  // Thêm một giá trị trống nếu cần (chúng ta cần tất cả các lá được
  // ghép cặp)

  if (inp.length % 2 === 1) inp.push(empty)

  for (var i = 0; i < inp.length; i += 2)
    result.push(pairHash(inp[i], inp[i + 1]))

  return result
} // oneLevelUp
```

Hàm này "leo" lên một cấp độ trong cây Merkle bằng cách băm các cặp giá trị ở lớp hiện tại. Lưu ý rằng đây không phải là cách triển khai hiệu quả nhất, chúng ta có thể tránh sao chép đầu vào và chỉ cần thêm `empty` khi thích hợp trong vòng lặp, nhưng mã này được tối ưu hóa để dễ đọc.

```javascript
const getMerkleRoot = (inputArray) => {
  var result

  result = [...inputArray]

  // Leo lên cây cho đến khi chỉ có một giá trị, đó là
  // gốc.
  //
  // Nếu một lớp có số lượng mục lẻ thì
  // mã trong oneLevelUp thêm một giá trị trống, vì vậy nếu chúng ta có, ví dụ,
  // 10 lá chúng ta sẽ có 5 nhánh ở lớp thứ hai, 3
  // nhánh ở lớp thứ ba, 2 ở lớp thứ tư và gốc là lớp thứ năm

  while (result.length > 1) result = oneLevelUp(result)

  return result[0]
}
```

Để lấy được gốc, hãy leo lên cho đến khi chỉ còn lại một giá trị.

#### Tạo bằng chứng Merkle {#creating-a-merkle-proof}

Bằng chứng Merkle là các giá trị để băm cùng với giá trị đang được chứng minh nhằm lấy lại gốc Merkle. Giá trị cần chứng minh thường có sẵn từ các dữ liệu khác, vì vậy tôi muốn cung cấp nó riêng biệt thay vì coi nó như một phần của mã.

```javascript
// Một bằng chứng Merkle bao gồm giá trị của danh sách các mục nhập để
// Mã băm cùng. Bởi vì chúng ta sử dụng một Hàm băm đối xứng, chúng ta không
// cần vị trí của mục để xác minh bằng chứng, chỉ cần để tạo ra nó
const getMerkleProof = (inputArray, n) => {
    var result = [], currentLayer = [...inputArray], currentN = n

    // Cho đến khi chúng ta đạt đến đỉnh
    while (currentLayer.length > 1) {
        // Không có lớp có độ dài lẻ
        if (currentLayer.length % 2)
            currentLayer.push(empty)

        result.push(currentN % 2
               // Nếu currentN là số lẻ, hãy thêm cùng với giá trị trước nó vào bằng chứng
            ? currentLayer[currentN-1]
               // Nếu nó là số chẵn, hãy thêm giá trị sau nó
            : currentLayer[currentN+1])

```

Chúng ta băm `(v[0],v[1])`, `(v[2],v[3])`, v.v. Vì vậy, đối với các giá trị chẵn, chúng ta cần giá trị tiếp theo, đối với các giá trị lẻ, chúng ta cần giá trị trước đó.

```javascript
        // Di chuyển lên lớp tiếp theo
        currentN = Math.floor(currentN/2)
        currentLayer = oneLevelUp(currentLayer)
    } // while currentLayer.length > 1

    return result
} // getMerkleProof
```

### Mã trên chuỗi {#onchain-code}

Cuối cùng, chúng ta có mã kiểm tra bằng chứng. Mã trên chuỗi được viết bằng [Solidity](https://docs.soliditylang.org/en/latest/). Việc tối ưu hóa ở đây quan trọng hơn nhiều vì Gas tương đối đắt.

```solidity
//SPDX-License-Identifier: Public Domain
pragma solidity ^0.8.0;
```

Tôi đã viết mã này bằng [môi trường phát triển Hardhat](https://hardhat.org/), cho phép chúng ta có [đầu ra bảng điều khiển từ Solidity](https://hardhat.org/docs/cookbook/debug-logs) trong khi phát triển. Bản thân hợp đồng không phụ thuộc vào Hardhat, vì vậy bạn có thể biên dịch nó bằng bất kỳ chuỗi công cụ Solidity nào.

```solidity
contract MerkleProof {
    uint merkleRoot;

    function getRoot() public view returns (uint) {
      return merkleRoot;
    }

    // Cực kỳ không an toàn, trong mã sản xuất quyền truy cập vào
    // hàm này PHẢI ĐƯỢC giới hạn nghiêm ngặt, có thể cho một
    // chủ sở hữu
    function setRoot(uint _merkleRoot) external {
      merkleRoot = _merkleRoot;
    }   // setRoot
```

Các hàm thiết lập (set) và lấy (get) cho gốc Merkle. Việc để mọi người cập nhật gốc Merkle là một _ý tưởng cực kỳ tồi_ trong một hệ thống sản xuất. Tôi làm điều đó ở đây vì mục đích đơn giản hóa cho mã mẫu. **Đừng làm điều đó trên một hệ thống mà tính toàn vẹn của dữ liệu thực sự quan trọng**.

```solidity
    function hash(uint _a) internal pure returns(uint) {
      return uint(keccak256(abi.encode(_a)));
    }

    function pairHash(uint _a, uint _b) internal pure returns(uint) {
      return hash(hash(_a) ^ hash(_b));
    }
```

Hàm này tạo ra một mã băm cặp. Nó chỉ là bản dịch Solidity của mã JavaScript cho `hash` và `pairHash`.

**Lưu ý:** Đây là một trường hợp khác của việc tối ưu hóa để dễ đọc. Dựa trên [định nghĩa hàm](https://docs.soliditylang.org/en/latest/units-and-global-variables.html#mathematical-and-cryptographic-functions), có thể lưu trữ dữ liệu dưới dạng giá trị [`bytes32`](https://docs.soliditylang.org/en/latest/types.html#fixed-size-byte-arrays) và tránh các chuyển đổi.

```solidity
    // Xác minh một bằng chứng Merkle
    function verifyProof(uint _value, uint[] calldata _proof)
        public view returns (bool) {
      uint temp = _value;
      uint i;

      for(i=0; i<_proof.length; i++) {
        temp = pairHash(temp, _proof[i]);
      }

      return temp == merkleRoot;
    }

}  // MarkleProof
```

Trong ký hiệu toán học, việc xác minh bằng chứng Merkle trông như thế này: `H(proof_n, H(proof_n-1, H(proof_n-2, ... H(proof_1, H(proof_0, value))...)))`. Mã này triển khai điều đó.

## Bằng chứng Merkle và bản cuộn không kết hợp tốt với nhau {#merkle-proofs-and-rollups}

Bằng chứng Merkle không hoạt động tốt với [bản cuộn](/developers/docs/scaling/#rollups). Lý do là các bản cuộn ghi tất cả dữ liệu giao dịch trên L1, nhưng xử lý trên L2. Mỗi lớp của bằng chứng Merkle thêm một mã băm 32 byte vào dữ liệu giao dịch. Nếu chúng ta có 1024 từ dữ liệu, một bằng chứng Merkle yêu cầu mười lớp, hoặc 320 byte. Các mã băm trông có vẻ ngẫu nhiên, vì vậy quá trình nén của Rollup hầu như không thu nhỏ chúng lại.

Kể từ khi [EIP-4844](https://eips.ethereum.org/EIPS/eip-4844) ([Proto-Danksharding](/roadmap/danksharding/)) đi vào hoạt động vào tháng 3 năm 2024, các bản cuộn đăng dữ liệu giao dịch của chúng lên L1 trong các khối dữ liệu, có thị trường phí riêng và rẻ hơn nhiều so với dữ liệu lệnh gọi. Mặc dù vậy, việc đăng dữ liệu lên L1 thường là phần chính trong chi phí của một giao dịch Rollup, trong khi việc xử lý và lưu trữ trên L2 lại rẻ. Điều này có nghĩa là trên một Rollup, việc chỉ ghi dữ liệu vào bộ nhớ L2 (giả sử ban đầu nó có thể được tính toán trên chuỗi, thay vì được cung cấp trong một giao dịch) thường rẻ hơn so với việc gửi một bằng chứng Merkle với mỗi giao dịch sử dụng nó. Sự đánh đổi chính xác phụ thuộc vào giá hiện tại của không gian khối dữ liệu và Gas L2, mà bạn có thể so sánh trên các trang web như [ETHBEAT](https://ethbeat.org/layer2s/costs).

## Kết luận {#conclusion}

Trong thực tế, bạn có thể không bao giờ tự mình triển khai cây Merkle. Có những Thư viện nổi tiếng và đã được kiểm toán mà bạn có thể sử dụng, chẳng hạn như hợp đồng [`MerkleProof`](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography#MerkleProof) của OpenZeppelin và Thư viện JavaScript đi kèm của nó [`@openzeppelin/merkle-tree`](https://github.com/OpenZeppelin/merkle-tree), và nói chung, tốt nhất là không nên tự mình triển khai các nguyên thủy mật mã học. Nhưng tôi hy vọng rằng bây giờ bạn đã hiểu rõ hơn về bằng chứng Merkle và có thể quyết định khi nào chúng đáng để sử dụng.

Lưu ý rằng mặc dù bằng chứng Merkle bảo tồn _tính toàn vẹn_, chúng không bảo tồn _tính khả dụng_. Việc biết rằng không ai khác có thể lấy tài sản của bạn chỉ là một niềm an ủi nhỏ nếu bộ lưu trữ dữ liệu quyết định không cho phép truy cập và bạn cũng không thể xây dựng một cây Merkle để truy cập chúng. Vì vậy, cây Merkle được sử dụng tốt nhất với một số loại lưu trữ phi tập trung, chẳng hạn như IPFS.

[Xem thêm các tác phẩm của tôi tại đây](https://cryptodocguy.pro/).
